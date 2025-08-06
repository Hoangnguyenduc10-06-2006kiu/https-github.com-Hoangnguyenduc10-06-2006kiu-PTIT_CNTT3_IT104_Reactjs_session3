let isGreeting :boolean = true;

let checkValue = (e: boolean) =>
  e === true ? console.log("xin chao") : console.log("tam biet");

checkValue(isGreeting);
