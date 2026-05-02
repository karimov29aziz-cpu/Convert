var elForm = document.querySelector(".js-form");
var elInput = document.querySelector(".js-input");
var elSelect = document.querySelector(".js-select");
var elResult = document.querySelector(".js-result");

elForm.addEventListener("submit", function(evt) {

    evt.preventDefault();

    var elInputValue = elInput.value.trim();
    var selectValue = elSelect.value;

    var result = elInputValue * selectValue;

    elResult.textContent = `${result} Som`;

})