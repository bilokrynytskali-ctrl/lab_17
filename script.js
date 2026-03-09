var blocks = document.querySelectorAll(".block");

for (var i = 0; i < blocks.length; i++) {
  var btn = document.createElement("button");
  btn.textContent = "x";
  btn.className = "delete-btn";

  (function(block) {
    btn.addEventListener("click", function() {
      block.remove();
    });
  })(blocks[i]);

  blocks[i].appendChild(btn);
}


var burgerBtn = document.getElementById("burger-btn");
var navMenu = document.getElementById("nav-menu");

burgerBtn.addEventListener("click", function(e) {
  e.stopPropagation();
  navMenu.classList.toggle("open");
});

document.addEventListener("click", function(e) {
  if (!navMenu.contains(e.target) && e.target !== burgerBtn) {
    navMenu.classList.remove("open");
  }
});


var cities = {
  ger: ["Berlin", "Munich", "Hamburg"],
  usa: ["New-York", "Washington", "Boston", "Chikago"],
  ukr: ["Kyiv", "Lviv", "Odesa", "Kharkiv"]
};

var countrySelect = document.getElementById("country");
var citiesSelect = document.getElementById("cities");
var output = document.getElementById("selected-output");

function updateCities() {
  var country = countrySelect.value;
  citiesSelect.innerHTML = "";

  var cityList = cities[country];
  for (var i = 0; i < cityList.length; i++) {
    var option = document.createElement("option");
    option.value = cityList[i];
    option.textContent = cityList[i];
    citiesSelect.appendChild(option);
  }

  updateOutput();
}

function updateOutput() {
  var countryText = countrySelect.options[countrySelect.selectedIndex].text;
  var cityText = citiesSelect.options[citiesSelect.selectedIndex] ? citiesSelect.options[citiesSelect.selectedIndex].text : "";
  output.textContent = countryText + ", " + cityText;
}

countrySelect.addEventListener("change", updateCities);
citiesSelect.addEventListener("change", updateOutput);

updateCities();
