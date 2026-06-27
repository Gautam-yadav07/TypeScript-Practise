class Dog{
    bark(){
        console.log("bark")
    }
}

class Cat{
    meow(){
        console.log("meow")
    }
}

function animalSound(animal : Dog|Cat){
    if(animal instanceof Dog){
        animal.bark()
    }else{
        animal.meow()
    }
}
const d1 = new Dog()
console.log(animalSound(d1))