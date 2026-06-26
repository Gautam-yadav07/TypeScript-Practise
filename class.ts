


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
  brand: string

  constructor(brand: string) {
    this.brand = brand
  }

  show() {
    return this.brand
  }
}

let car = new Car("BMW")


class Employee {
  public name: string
  private salary: number
  protected dept: string

  constructor(name: string, salary: number, dept: string) {
    this.name = name
    this.salary = salary
    this.dept = dept
  }
}


class Student {
  readonly id: number

  constructor(id: number) {
    this.id = id
  }
}

let student = new Student(101)


class Animal {
  sound() {
    return "Sound"
  }
}

class Dog extends Animal {
  bark() {
    return "Bark"
  }
}

let dog = new Dog()

