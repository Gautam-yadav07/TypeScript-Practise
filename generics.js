"use strict";
const emp = {
    name: "Goutam",
    employeeId: 101,
};
console.log("Intersection Type:", emp);
let someValue = "Learning TypeScript";
let strLength1 = someValue.length;
let strLength2 = someValue.length;
console.log("Type Assertion Length 1:", strLength1);
console.log("Type Assertion Length 2:", strLength2);
function identity(value) {
    return value;
}
console.log("Generic String:", identity("Hello"));
console.log("Generic Number:", identity(100));
function getFirstElement(arr) {
    return arr[0];
}
console.log("First Number:", getFirstElement([1, 2, 3]));
console.log("First String:", getFirstElement(["A", "B", "C"]));
