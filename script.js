let countries = document.getElementById("Countries");
console.log(countries);

let capitals = document.getElementById("Capitals");
console.log(capitals);

function showCountry() {
    const country =
        countries.options[countries.selectedIndex].text;

    console.log(country);

    document.getElementById("CountryOutput").innerHTML =
        "You Select country: " + country;
}


function showCapital() {
    const capital = capitals.options[capitals.selectedIndex].text;
    console.log(capital);
    document.getElementById("CapitalOutput").innerText =`Your Country Capital: ${capital}`
}