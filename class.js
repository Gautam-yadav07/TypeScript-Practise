"use strict";
// class Person{
//   name:string;
//   age:number;
//     constructor(name, age){
//         this.name = name
//         this.age = age
//     }
// }
// const person = new Person("A", 21)
// console.log(person.name)
//readonly 
// class Student{
//     readonly birthdate:Date
//     constructor(birthdate:Date){
//         this.birthdate = birthdate
//     }
// }
// const s1 = new Student(new Date(1990, 12, 25));
// console.log(s1.birthdate)
class Car {
    brand;
    constructor(brand) {
        this.brand = brand;
    }
    show() {
        return this.brand;
    }
}
let car = new Car("BMW");
class Employee {
    name;
    salary;
    dept;
    constructor(name, salary, dept) {
        this.name = name;
        this.salary = salary;
        this.dept = dept;
    }
}
class Student {
    id;
    constructor(id) {
        this.id = id;
    }
}
let student = new Student(101);
class Animal {
    sound() {
        return "Sound";
    }
}
class Dog extends Animal {
    bark() {
        return "Bark";
    }
}
let dog = new Dog();
