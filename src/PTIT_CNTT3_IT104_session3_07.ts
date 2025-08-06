let valueString: string = "banana";

function removeDuplicateCharacters(valueString: string): string {
  let result = "";
  for (let i = 0; i < valueString.length; i++) {
    if (!result.includes(`${valueString[i]}`)) {
      result += valueString[i];
    }
  }
  return result;
}
console.log(removeDuplicateCharacters(valueString)); 

