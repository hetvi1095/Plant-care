// Get plan selected by user
let selectedPlan = "";

function showForm(plan) {
  selectedPlan = plan;
  document.getElementById("subscriptionForm").style.display = "block";
  document.getElementById("planName").innerText = plan;
  document.getElementById("planInput").value = plan;
  document.getElementById("formWarning").style.display = "none";
}

// Handle form submission
document
  .getElementById("formDetails")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const name = this.user_name.value.trim();
    const email = this.user_email.value.trim();
    const category = this.selected_plant_category.value.trim();
    const plant = this.selected_plant_name.value.trim();

    if (!name || !email || !category || !plant) {
      const formWarning = document.getElementById("formWarning");
      formWarning.style.display = "block";
      formWarning.innerText = "Please fill all the details first!";
      return;
    }

    // Save to DB via subscription.php
    const formData = new FormData(this);

    fetch("subscription.php", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.text())
      .then((data) => {
        if (data.trim() === "success") {
          const encName = encodeURIComponent(name);
          const encEmail = encodeURIComponent(email);
          const encPlant = encodeURIComponent(plant);

          window.location.href =
            "payment/payment.html?plan=" +
            selectedPlan +
            "&name=" +
            encName +
            "&email=" +
            encEmail +
            "&plant=" +
            encPlant;
        } else {
          const formWarning = document.getElementById("formWarning");
          formWarning.style.display = "block";
          formWarning.innerHTML =
            "<span style='color:red;'>" + data + "</span>";
        }
      })
      .catch(() => {
        const formWarning = document.getElementById("formWarning");
        formWarning.style.display = "block";
        formWarning.innerHTML =
          "<span style='color:red;'>Server connection error</span>";
      });
  });
