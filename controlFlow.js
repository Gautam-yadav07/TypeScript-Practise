let marks = 80;
if (marks > 90) {
    console.log("A");
}
else {
    console.log("B");
}
let num = 10;
if (num % 2 === 0) {
    console.log("Even");
}
else {
    console.log("Odd");
}
let day = 2;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    default:
        console.log("Invalid");
}
for (let i = 0; i < 5; i++) {
    console.log(i);
}
for (let i = 1; i <= 3; i++) {
    console.log(i * 2);
}
let i = 1;
while (i <= 3) {
    console.log(i);
    i++;
}
let a = 1;
do {
    console.log(a);
    a++;
} while (a <= 3);
for (let i = 0; i < 10; i++) {
    if (i === 5)
        break;
    console.log(i);
}
export {};
