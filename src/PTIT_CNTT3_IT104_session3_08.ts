function parseOperand(operand: number | string): number | null {
  if (typeof operand === "number") {
    return operand;
  }
  const parsed = parseFloat(operand);
  return isNaN(parsed) ? null : parsed;
}

function add(a: number | string, b: number | string): number | string {
  const num1 = parseOperand(a);
  const num2 = parseOperand(b);
  if (num1 === null || num2 === null) {
    return "Giá trị không hợp lệ";
  }
  return num1 + num2;
}

function subtract(a: number | string, b: number | string): number | string {
  const num1 = parseOperand(a);
  const num2 = parseOperand(b);
  if (num1 === null || num2 === null) {
    return "Giá trị không hợp lệ";
  }
  return num1 - num2;
}

function multiply(a: number | string, b: number | string): number | string {
  const num1 = parseOperand(a);
  const num2 = parseOperand(b);
  if (num1 === null || num2 === null) {
    return "Giá trị không hợp lệ";
  }
  return num1 * num2;
}

function divide(a: number | string, b: number | string): number | string {
  const num1 = parseOperand(a);
  const num2 = parseOperand(b);
  if (num1 === null || num2 === null) {
    return "Giá trị không hợp lệ";
  }
  if (num2 === 0) {
    return "Không thể chia cho 0";
  }
  return num1 / num2;
}

console.log(add(5, "3")); 
console.log(subtract("10", "2")); 
console.log(multiply("abc", 5)); 
console.log(divide(10, "0")); 
