
class Student{
    static school:string = "ABC School"
    name:string
    
    constructor(name:string){
        this.name= name
    }
    
    static multiply(a:number, b:number){
        return a*b;
    }
}

const s1 = new Student("Ram")
console.log(s1.name)
console.log(Student.school)
console.log(Student.multiply(4,6))
// console.log(s1.school)
// console.log(s1.multiply())   //static method cannot access by object



abstract class Vehicle{
    abstract drive():void 
    
    start(){
        console.log("Vhicle started")
    }
}


class Car extends Vehicle{
    drive(){
        console.log("User driving the car")
    }
    
    
}

const car1 = new Car()
car1.start()
car1.drive()

