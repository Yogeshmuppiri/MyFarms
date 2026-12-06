const params = new URLSearchParams(window.location.search);
const tokenInput = document.getElementById("token");
const form = document.getElementById("resetForm");
const msg = document.getElementById("msg");
if (params.has("token")) {
  tokenInput.value = params.get("token");
  history.replaceState(null, "", window.location.pathname);
}

form.onsubmit = async (e) => {
  e.preventDefault();
  msg.textContent = "Processing...";

  const res = await fetch("/api/auth/reset-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      token: document.getElementById("token").value,
      newPassword: document.getElementById("newPassword").value
    })
  });

  const data = await res.json().catch(() => ({}));
  msg.textContent = res.ok ? "Password reset successful. Go back and login." : data.error || "Failed";
};
