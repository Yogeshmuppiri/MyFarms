const { models, supportsOrderHistoryTransactions, runOrderHistoryTransaction } = require("./db");

const archiveBatchSize = 250;
const utcDay = (date) => date.toISOString().slice(0, 10);
let activeCleanup;

async function archiveBatch(cutoff) {
  return runOrderHistoryTransaction(async () => {
    const orders = await models.Order.find({ createdAt: { $lt: cutoff } })
      .sort({ createdAt: 1, _id: 1 })
      .limit(archiveBatchSize)
      .select("createdAt status totalAmount")
      .lean();
    if (!orders.length) return 0;

    const summaries = new Map();
    for (const order of orders) {
      const day = utcDay(order.createdAt);
      const status = order.status || "";
      const key = JSON.stringify([day, status]);
      const summary = summaries.get(key) || { day, status, orderCount: 0, amountPaise: 0 };
      summary.orderCount += 1;
      summary.amountPaise += Math.round(Number(order.totalAmount || 0) * 100);
      summaries.set(key, summary);
    }

    const result = await models.Order.deleteMany({ _id: { $in: orders.map(({ _id }) => _id) } });
    if (result.deletedCount !== orders.length) throw new Error("Order archive batch changed during cleanup");
    await models.DailyOrderSummary.bulkWrite([...summaries.values()].map(({ day, status, orderCount, amountPaise }) => ({
      updateOne: {
        filter: { day, status },
        update: { $inc: { orderCount, amountPaise } },
        upsert: true
      }
    })));
    return orders.length;
  });
}

async function archiveExpiredOrders(cutoff) {
  // Standalone development databases retain source records until atomic archival is available.
  if (!supportsOrderHistoryTransactions()) return;
  if (!activeCleanup) {
    activeCleanup = (async () => {
      while (await models.Order.exists({ createdAt: { $lt: cutoff } })) {
        const count = await archiveBatch(cutoff).catch((err) => {
          // Another instance can upsert a previously unseen day and status first.
          if (err.code === 11000) return archiveBatch(cutoff);
          throw err;
        });
        if (count < archiveBatchSize) break;
      }
    })().finally(() => { activeCleanup = null; });
  }
  return activeCleanup;
}

async function getOrderHistoryMetrics({ from, to, status }) {
  if (status === "CANCELED") {
    return { totalOrders: 0, totalSales: 0, orderTrend: [], topProducts: [] };
  }
  const eligibleStatus = status || { $ne: "CANCELED" };
  const liveQuery = { status: eligibleStatus };
  const historyQuery = { status: eligibleStatus };
  if (from || to) {
    liveQuery.createdAt = {};
    historyQuery.day = {};
    if (from) {
      liveQuery.createdAt.$gte = from;
      historyQuery.day.$gte = utcDay(from);
    }
    if (to) {
      liveQuery.createdAt.$lte = to;
      historyQuery.day.$lte = utcDay(to);
    }
  }
  async function readMetrics() {
    const liveDays = await models.Order.aggregate([
      { $match: liveQuery },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          orderCount: { $sum: 1 },
          amountPaise: { $sum: { $round: [{ $multiply: [{ $ifNull: ["$totalAmount", 0] }, 100] }, 0] } }
        }
      }
    ]);
    const archivedDays = await models.DailyOrderSummary.aggregate([
      { $match: historyQuery },
      { $group: { _id: "$day", orderCount: { $sum: "$orderCount" }, amountPaise: { $sum: "$amountPaise" } } }
    ]);
    const trend = new Map();
    let totalOrders = 0;
    let totalPaise = 0;
    for (const { _id: day, orderCount, amountPaise } of [...liveDays, ...archivedDays]) {
      trend.set(day, (trend.get(day) || 0) + orderCount);
      totalOrders += orderCount;
      totalPaise += amountPaise;
    }
    const orderTrend = [...trend.entries()].sort().map(([date, orders]) => ({ date, orders }));

    const topProducts = await models.Order.aggregate([
      { $match: liveQuery },
      { $unwind: "$items" },
      { $group: { _id: "$items.productName", soldQty: { $sum: "$items.quantity" } } },
      { $sort: { soldQty: -1 } },
      { $limit: 5 }
    ]);
    return { totalOrders, totalSales: totalPaise / 100, orderTrend, topProducts };
  }

  // Read both collections from the same snapshot while another instance may archive orders.
  return supportsOrderHistoryTransactions() ? runOrderHistoryTransaction(readMetrics) : readMetrics();
}

module.exports = { archiveExpiredOrders, getOrderHistoryMetrics };
