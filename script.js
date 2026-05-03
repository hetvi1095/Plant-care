// ------------------- LIST OF PLANTS -------------------
// This array stores all plant names that will appear in the dropdown list
let plants = [
  "Rose",
  "Tulip",
  "Sunflower",
  "Marigold",
  "Daisy",
  "Lotus",
  "Hibiscus",
  "Jasmine",
  "Orchid",
  "Aloe Vera",
  "Money Plant",
  "Snake Plant",
  "Spider Plant",
  "Rubber Plant",
  "Peace Lily",
  "Areca Palm",
  "Bamboo Plant",
  "Fern",
  "Tulsi",
  "Mint",
  "Curry Leaves",
  "Coriander",
  "Lemongrass",
];

// ------------------- CREATE DROPDOWN LIST -------------------
// Get the plant list container from HTML
const plantListDiv = document.getElementById("plantList");

// Loop through the plant array and create a div for each plant
plants.forEach((p) => {
  let div = document.createElement("div"); // create new div
  div.innerText = p; // add plant name inside div

  // when user clicks plant name, it fills the search box
  div.onclick = () => selectPlant(p);

  plantListDiv.appendChild(div); // add plant div into dropdown
});

// ------------------- DROPDOWN TOGGLE -------------------
// Function to show or hide plant dropdown
function toggleDropdown(event) {
  event.stopPropagation(); // prevents event from affecting parent elements

  let list = document.getElementById("plantList");

  // Toggle display between block and none
  list.style.display = list.style.display === "block" ? "none" : "block";
}

// ------------------- SELECT PLANT FROM LIST -------------------
// When user clicks plant name from dropdown
function selectPlant(name) {
  // Put selected plant name into search input
  document.getElementById("searchInput").value = name;

  // Hide dropdown after selecting
  document.getElementById("plantList").style.display = "none";
}

// ------------------- CLOSE DROPDOWN WHEN CLICK OUTSIDE -------------------
document.addEventListener("click", function (event) {
  let list = document.getElementById("plantList");

  let dropdownIcon = document.querySelector(".dropdown-icon");

  // If click is outside dropdown and icon, close the dropdown
  if (!list.contains(event.target) && !dropdownIcon.contains(event.target)) {
    list.style.display = "none";
  }
});

// ------------------- SEARCH FUNCTION -------------------
// This function runs when user clicks the search button
function searchPlant() {
  // Get text from search box
  let plant = document.getElementById("searchInput").value.toLowerCase().trim();

  // If search box is empty
  if (!plant) {
    alert("Please enter a plant name");
    return;
  }

  // Redirect to plant details page with plant name in URL
  window.location.href = "plant.html?name=" + encodeURIComponent(plant);
}

// ------------------- SEARCH WHEN PRESSING ENTER -------------------
// If user presses ENTER key inside search box
document
  .getElementById("searchInput")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") searchPlant();
  });

// ------------------- SIDE MENU TOGGLE -------------------
// Opens and closes side menu
function toggleMenu(event) {
  if (event) event.stopPropagation();

  let menu = document.getElementById("sideMenu");

  // Move menu in or out from right side
  menu.style.right = menu.style.right === "0px" ? "-250px" : "0px";
}

// ------------------- CLOSE MENU WHEN CLICK OUTSIDE -------------------
document.addEventListener("click", function (e) {
  let menu = document.getElementById("sideMenu");

  // If click is outside menu and menu icon, close menu
  if (
    !menu.contains(e.target) &&
    !document.querySelector(".nav-menu").contains(e.target)
  ) {
    menu.style.right = "-250px";
  }
});

// ------------------- SIGNUP POPUP -------------------
// Open signup popup
function openSignup() {
  document.getElementById("signupPopup").style.display = "flex";
}

// Close signup popup
function closeSignup() {
  document.getElementById("signupPopup").style.display = "none";
}

// camera

// document.addEventListener("DOMContentLoaded", function () {

//     const camera = document.getElementById("cameraIcon");

//     if (camera) {
//         camera.addEventListener("click", function () {
//             alert("Camera clicked");
//             window.location.href = "images.html";
//         });
//     }

// });

document.getElementById("cameraIcon").addEventListener("click", function () {
  window.location.href = "images.html";
});
