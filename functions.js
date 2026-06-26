"use strict";
// function sayHello(): void {
//   console.log("Hello")
// }
// function sum(a: number, b: number): number {
//   return a + b
// }
// let add: (a: number, b: number) => number
// add = function (a, b) {
//   return a + b
// }
// let greetUser: (name: string) => string
// greetUser = function (name) {
//   return name
// }
// function login(name: string, age?: number) {
//   return name
// }
// login("Ram")
// login("Ram", 22)
// let multiply:(a:number, b:number, c?:number)=> number;
// multiply= function(a,b,c){
//     if(typeof c !== "undefined"){
//         return a*b*c
//     }
//     return a*b
// }
function welcome(name = "Guest") {
    return name;
}
welcome();
welcome("Ram");
function total(...nums) {
    return nums.reduce((a, b) => a + b, 0);
}
total(1, 2, 3);
total(10, 20);
function combine(a, b) {
    return a + b;
}
combine(1, 2);
combine("A", "B");
