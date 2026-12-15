"use strict";

let stickers = [
    "Lew", "Panda", "Delfin", 
    "Orzeł", "Tygrys", "Żółw",
    "Małpa", "Koala", "Flaming", "Wilk"
];

let Emojis = [
    "🦁", // Lew
    "🐼", // Panda
    "🐬", // Delfin
    "🦅", // Orzeł
    "🐯", // Tygrys
    "🐢", // Żółw
    "🐒", // Małpa
    "🐨", // Koala
    "🦩", // Flaming
    "🐺"  // Wilk
];

let adjectives = [
    "Odważny",
    "Tajemnicza",
    "Szybki",
    "Dostojna",
    "Waleczny",
    "Zwinna",
    "Potężny",
    "Urocza",
    "Sprytny",
    "Dzika"
];

console.log(stickers[0]);
console.log(stickers.length);
console.log(stickers.length - 1)

function drawSticker() {
    let index = Math.floor(Math.random() * stickers.length);
    let index2 = Math.floor(Math.random() * adjectives.length);
    let name = stickers[index] + " " + adjectives[index2] + " " + Emojis[index];
    
    return name;
}
let counter = 0;
let table = document.getElementById("album");


function addToAlbum() {
    let stickers = drawSticker();
    let rank = drawRank();
    counter = counter + 1;
    let row = table.insertRow();
    row.insertCell().textContent = counter;
    row.insertCell().textContent = stickers;
    row.insertCell().textContent = rank;
    row.classList.add(rank);
}

function drawRank() {
    let random = Math.random() * 100;

    if (random < 1) {
        return "Mityczna";
    } else if (random < 6) {
        return "Legendarna";
    } else if (random < 21) {
        return "Epicka";
    } else if (random < 51) {
        return "Rzadka";
    } else {
        return "Zwykła";
    }
}

let btn = document.getElementById("draw-btn");
btn.addEventListener("click", addToAlbum);
