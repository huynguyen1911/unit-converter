const inputValue = document.getElementById("input-value");
const convertedLength = document.getElementById("converted-length");
const convertedVolume = document.getElementById("converted-volume");
const convertedMass = document.getElementById("converted-mass");
const convertBtn = document.getElementById("convert-btn");
const value = inputValue.value;

const initialValue = 1;
inputValue.value = initialValue;

function initialize() {
    const lengthConversion = convert(initialValue, "length");
    const volumeConversion = convert(initialValue, "volume");
    const massConversion = convert(initialValue, "mass");
    convertedLength.innerHTML = `${initialValue} meter = ${lengthConversion.forward} feet | ${initialValue} feet = ${lengthConversion.backward} meters`;
    convertedVolume.innerHTML = `${initialValue} liter = ${volumeConversion.forward} gallon | ${initialValue} gallon = ${volumeConversion.backward} liters`;
    convertedMass.innerHTML = `${initialValue} kilo = ${massConversion.forward} pound | ${initialValue} pound = ${massConversion.backward} kilos`;
}

initialize();


/*
1 meter = 3.281 feet, 1 foot = 0.3048 meters
1 liter = 0.264 gallon, 1 gallon = 3.785 liters
1 kilogram = 2.204 pound, 1 pound = 0.4536 kilograms
*/
function convert(value, unit) {
    let ForwardConvertedValue;
    let BackwardConvertedValue;
    if (unit === "length") {
        ForwardConvertedValue = (value * 3.281).toFixed(3);
        BackwardConvertedValue = (value * 0.3048).toFixed(3);
    } else if (unit === "volume") {
        ForwardConvertedValue = (value * 0.264).toFixed(3);
        BackwardConvertedValue = (value * 3.785).toFixed(3);
    } else if (unit === "mass") {
        ForwardConvertedValue = (value * 2.204).toFixed(3);
        BackwardConvertedValue = (value * 0.4536).toFixed(3);
    }
    return { forward: ForwardConvertedValue, backward: BackwardConvertedValue };
}

convertBtn.addEventListener("click", function() {
    const value = inputValue.value;
    const lengthConversion = convert(value, "length");
    const volumeConversion = convert(value, "volume");
    const massConversion = convert(value, "mass");
    if (value === "") {
        alert("Please enter a value to convert.");
        return;
    } else if (value === initialValue.toString()) {
        initialize();
        return;
    } else {
        convertedLength.innerHTML = `${value} meters = ${lengthConversion.forward} feet | ${value} feet = ${lengthConversion.backward} meters`;
        convertedVolume.innerHTML = `${value} liters = ${volumeConversion.forward} gallons | ${value} gallons = ${volumeConversion.backward} liters`;
        convertedMass.innerHTML = `${value} kilos = ${massConversion.forward} pounds | ${value} pounds = ${massConversion.backward} kilos`;
    }
})