//IMPORTAZIONE CON CJS 
// const name = require("./names.js")

//IMPORTAZIONE CON ESM
import name from "./names.js"
console.log(name("Marianna", "Dalterio"))

//IMPORTAZIONE CON CJS 
// const hobbies = require("./names.js")

//IMPORTAZIONE CON ESM
import { hobbies } from "./hobbies.js"
console.log(hobbies("dancing", "reading", "coding"))

//creo funzione senza parametri. la funzione deve restituire un oggetto con due proprietà: fullName ed hobbies. All'interno della tua funzione, usa le tue due funzioni precedenti per costruire l'oggetto.

function finalObject() {
    const fullData = {
        fullName: name("Marianna", "Dalterio"),
        hobbies: hobbies("dancing", "reading", "coding")
    }
    return fullData;
}
console.log(finalObject())