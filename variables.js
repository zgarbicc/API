//výpis hodnot proměnných
console.log("Tohle je Mišova první Minecraft appka");

//proměnné
//datové typy umí JS sám rozeznat protože má dynamický typový systém

let number = 5; //celé číslo
let floatNumber = 5.5; //desetinné číslo
let message = "Těšíme se na výlet do dukovan(já spíš na Macochu)"; //řetězec
let isAdmin = true //pravdiostní typ

//pole je datová struktura, která umí uložit více hodnot
let fruits = ["apple", "banana", "rasberry"];
let numbers = [9, 15, 21, 5];
let mix = [true, 6.07, "máslo", "Kaklas", false, 4];

//výpis do konzole
console.log("Number:" + numbers);
console.log("Float number:" + numbers);
console.log("String:" + message);
console.log("Bool:" + isAdmin);
console.log("Fruits:" + fruits);
console.log("Numbers:" + numbers);
console.log("Mix:" + mix);

//načtení hodnoty od uživatele
let numberA = Number(prompt("First number?"));
let numberB = Number(prompt("Second number?"));
//výchozí číslo, které načteme od uživatele je řetězec, proto musíme konvertovat na číslo
let result = numberA + numberB;
console.log("A + B: " + result);
