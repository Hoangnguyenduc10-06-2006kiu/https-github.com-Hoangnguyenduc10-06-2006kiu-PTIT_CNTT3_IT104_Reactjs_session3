"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Khai báo biến với kiểu dữ liệu cụ thể
let num1 = 20;
let num2 = 5;
let num3;
let num4 = "10";
let num5 = true;
num3 = num1 + num2;
console.log("Cộng:", num3); // 25
num3 = num1 - num2;
console.log("Trừ:", num3); // 15
num3 = num1 * num2;
console.log("Nhân:", num3); // 100
num3 = num1 / num2;
console.log("Chia:", num3); // 4
let result = num4 + num5;
console.log("num4 + num5 =", result); // "10true"
//Khi một trong hai toán hạng là chuỗi, phép + sẽ chuyển cả hai về kiểu chuỗi
