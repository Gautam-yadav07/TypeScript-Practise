
interface User{
    name:string
    age:number
}

let user:User={
    name:"Gautam",
    age:33
}

console.log(user.name)


function printUser(user:User){
    console.log(user.name)
}
printUser({name:"yadav", age:33})

