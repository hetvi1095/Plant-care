// Get parameters from URL
const urlParams = new URLSearchParams(window.location.search);
const selectedPlan = urlParams.get("plan");
const userName = urlParams.get("name");
const userEmail = urlParams.get("email");
const plantName = urlParams.get("plant");

// Show plan and amount on page
window.onload = function () {
  let amount = 0;
  if (selectedPlan === "Basic") amount = 49;
  else if (selectedPlan === "Premium") amount = 99;
  else if (selectedPlan === "Pro") amount = 199;

  document.getElementById("paymentPlan").innerText = selectedPlan || "";
  document.getElementById("paymentAmount").innerText = amount;

  // Optional: store in hidden fields if needed
  // or use directly in confirmPayment()
};

// Confirm payment
function confirmPayment() {
  const txn = document.getElementById("txnId").value.trim();
  const check = document.getElementById("paidCheck").checked;

  if (!userName || !userEmail || !plantName) {
    alert("User details missing!");
    return;
  }

  if (txn === "") {
    alert("Please enter Transaction ID!");
    return;
  }

  if (!check) {
    alert("Please confirm that you have completed payment!");
    return;
  }

  let amount = 0;
  if (selectedPlan === "Basic") amount = 49;
  else if (selectedPlan === "Premium") amount = 99;
  else if (selectedPlan === "Pro") amount = 199;

  const txnTime = new Date().toLocaleString();

  let formData = new FormData();
  formData.append("transaction_id", txn);
  formData.append("transaction_time", txnTime);
  formData.append("payment_amount", amount);

  formData.append("user_name", userName);
  formData.append("user_email", userEmail);
  formData.append("selected_plant_name", plantName);
  formData.append("subscription_plan", selectedPlan);

  fetch("payment.php", {
    method: "POST",
    body: formData,
  })
    .then((res) => res.text())
    .then((data) => {
      if (data.trim().startsWith("success")) {
        alert("🎉 Payment Successful! Your plan is activated 🌹");
        setTimeout(() => (window.location.href = "../subscription.html"), 1500);
      } else {
        alert("❌ Payment failed!\nDetails: " + data);
      }
    })
    .catch((err) => {
      alert("❌ Network or server error!\nDetails: " + err);
    });
}
