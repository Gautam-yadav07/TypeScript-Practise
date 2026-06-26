"use strict";
let price = 999;
let rating = 4.5;
// function add(a: number, b: number): number {
//   return a + b
// }
let firstName = "Goutam";
let lastName = "Yadav";
// function fullName(a: string, b: string): string {
//   return a + " " + b
// }
let isAdmin = true;
let isActive = false;
let user = {
    name: "A",
    age: 22
};
let employee = {
    id: 101,
    role: "Developer"
};
let nums = [1, 2, 3];
let names = ["A", "B"];
let values = [10, 20, 30];
let person = ["Ram", 22];
let product = [1, "Laptop", true];
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["User"] = 1] = "User";
    Role[Role["Guest"] = 2] = "Guest";
})(Role || (Role = {}));
let userRole = Role.Admin;
var Status;
(function (Status) {
    Status["Pending"] = "PENDING";
    Status["Completed"] = "Completed";
})(Status || (Status = {}));
let taskStatus = Status.Completed;
let data = "Hello";
data = 10;
data = true;
let value = [1, 2, 3];
let input = "Hello";
input = 10;
let result = true;
let id = 101;
id = "EMP101";
function print(value) {
    return value;
}
let direction;
direction = "left";
let user1 = {
    name: "Aman",
    age: 24
};
let employeeId = 101;
