// objekt, vlastnosti jsou ve slozenych zavorkach
// objekt predstavuje vec z realneho sveta, ma vlastni atributy a metody/funkce
let country = {name: "Ček Repablik", population: 11000000, language: "Ček", capital: "Prague", regions: ["Zlínský kraj", "Vysočina", "Plzeňský kraj"]};
//pole objektu, katdy objekt je ve slezene zavorce a je oddeleny carkou
let countries = [
    {
        name: "Ček Repablik", population: 11000000, language: "Ček", capital: "Prague", regions: ["Zlínský kraj", "Vysočina", "Plzeňský kraj"]
    },
    {
        name: "North Hungary", population: 5000000, language: "slovak", capital: "Luník IX.", regions: ["Košický kraj", "Žilinský kraj", "Trnavský kraj"]
    },
    {
        name: "Country of the white flag", population: 68000000, language: "french", capital: "Paris", regions: ["Normandie", "Lorraine","Bretagne" ]
    }
]
console.log(country.name);
console.log(country.capital);
console.log(country.language);
console.log(country.population);
console.log(country.regions[1]);

console.log(countries[2].name);
console.log(countries[2].capital);
console.log(countries[2].population);
console.log(countries[2].language);
console.log(countries[2].regions);

//cyklus pro prochazeni pole
countries.forEach(country => {
    console.log(country.name);
    console.log(country.capital);
})