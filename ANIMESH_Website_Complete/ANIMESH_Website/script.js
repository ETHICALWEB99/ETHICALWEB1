document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());
  const prices = { Standard: 3500, Bestseller: 5000, Premium: 9000, Ultimate: 13000 };
  const params = new URLSearchParams(location.search);
  const requested = params.get("plan");
  const plan = Object.prototype.hasOwnProperty.call(prices, requested) ? requested : "Bestseller";
  const amount = prices[plan];
  const nameEl = document.getElementById("plan-name");
  const priceEl = document.getElementById("plan-price");
  if (nameEl) {
    nameEl.textContent = plan;
    priceEl.textContent = "₹" + amount.toLocaleString("en-IN");
    document.getElementById("form-plan").value = plan;
    document.getElementById("form-amount").value = "INR " + amount;
    const upi = "animeshkumar0143@fam";
    const payee = "ANIMESH";
    const note = "ANIMESH " + plan + " website package";
    document.getElementById("upi-pay").href = "upi://pay?pa=" + encodeURIComponent(upi) + "&pn=" + encodeURIComponent(payee) + "&am=" + amount + "&cu=INR&tn=" + encodeURIComponent(note);
  }
  const copy = document.getElementById("copy-upi");
  if (copy) copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("animeshkumar0143@fam"); copy.textContent = "Copied!"; }
    catch { copy.textContent = "Copy unavailable"; }
  });
});