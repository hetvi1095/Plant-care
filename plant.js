// ------------------- GET PLANT NAME FROM URL -------------------
// This reads the plant name passed from index.html search
let params = new URLSearchParams(window.location.search);

// Example URL: plant.html?name=rose
let plant = params.get("name");


// ------------------- PLANT DATABASE -------------------
// Object storing plant care information
let plantData = {

tulip:{
water:"Water twice per week",
soil:"Sandy well-drained soil",
temp:"10°C – 20°C",
fert:"Bulb fertilizer"
},

rose:{
water:"Water daily",
soil:"Fertile well-drained soil",
temp:"15°C – 26°C",
fert:"Organic compost"
},

mint:{
water:"Water daily",
soil:"Moist soil",
temp:"18°C – 30°C",
fert:"Light organic fertilizer"
},

tulsi:{
water:"Water daily",
soil:"Moist fertile soil",
temp:"20°C – 35°C",
fert:"Organic compost"
},

aloe:{
water:"Water once a week",
soil:"Dry sandy soil",
temp:"18°C – 30°C",
fert:"Low fertilizer"
}

};


// ------------------- DISPLAY PLANT INFORMATION -------------------

// If plant exists in database
if(plantData[plant]){

// Display plant name
document.getElementById("plantTitle").innerText = plant.toUpperCase();

// Display water requirement
document.getElementById("water").innerText = plantData[plant].water;

// Display soil type
document.getElementById("soil").innerText = plantData[plant].soil;

// Display temperature
document.getElementById("temp").innerText = plantData[plant].temp;

// Display fertilizer
document.getElementById("fert").innerText = plantData[plant].fert;

}
else{

// If plant not in database, show general care info
document.getElementById("plantTitle").innerText = plant.toUpperCase();

document.getElementById("water").innerText = "General watering recommended.";

document.getElementById("soil").innerText = "Well-drained soil recommended.";

document.getElementById("temp").innerText = "18°C – 30°C suitable.";

document.getElementById("fert").innerText = "Organic fertilizer once every 2 weeks.";

}