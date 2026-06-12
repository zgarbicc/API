let html = ``;
let container = document.getElementById('countries');

async function loadCountries() {
    const url = "countries.json";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const countries = await response.json();

        countries.forEach(country => {
            html += `
            <div class="country-card">
                <img class="country-flag" src="${country.flags.png}">
                <h2>${country.name.common}</h2>
                <p class="capital">Capital: ${country.capital}</p>
                <p class="population">Population: ${country.population}</p>
                <p class="region">Region: ${country.region}</p>
                <p class="area">Area: ${country.area}</p>
                <p class="language">Language: ${country.languages}</p>
            </div>
        `;
        })

        container.innerHTML = html;

        console.log(countries);
    } catch (error) {
        console.error(error.message);
    }
}

loadCountries();