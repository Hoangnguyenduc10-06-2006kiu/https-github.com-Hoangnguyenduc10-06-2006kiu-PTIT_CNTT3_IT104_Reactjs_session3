"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let valueString = "banana";
function removeDuplicateCharacters(valueString) {
    let result = "";
    for (let i = 0; i < valueString.length; i++) {
        if (!result.includes(`${valueString[i]}`)) {
            result += valueString[i];
        }
    }
    return result;
}
console.log(removeDuplicateCharacters(valueString));
