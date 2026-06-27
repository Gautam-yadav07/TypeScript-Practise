
let price: number = 999
let rating: number = 4.5

// function add(a: number, b: number): number {
//   return a + b
// }




let firstName: string = "Goutam"
let lastName: string = "Yadav"

// function fullName(a: string, b: string): string {
//   return a + " " + b
// }


let isAdmin: boolean = true
let isActive: boolean = false




let user: { name: string; age: number } = {
  name: "A",
  age: 22
}

let employee: { id: number; role: string } = {
  id: 101,
  role: "Developer"
}



let nums: number[] = [1, 2, 3]
let names: string[] = ["A", "B"]

let values: Array<number> = [10, 20, 30]


let person: [string, number] = ["Ram", 22]
let product: [number, string, boolean] = [1, "Laptop", true]



enum Role {
  Admin,
  User,
  Guest
}

let userRole: Role = Role.Admin

enum Status {
  Pending = "PENDING",
  Completed = "Completed"
}



let taskStatus: Status = Status.Completed



let data: any = "Hello"
data = 10
data = true

let value: any = [1, 2, 3]



let input: unknown = "Hello"
input = 10

let result: unknown = true


let id: number | string = 101
id = "EMP101"

function print(value: string | number) {
  return value
}



let direction: "left" | "right"
direction = "left"




type User = {
  name: string
  age: number
}

let user1: User = {
  name: "Aman",
  age: 24
}

type ID = string | number

let employeeId: ID = 101





let tuple:[string, number]= ["Gautam", 23]

let tuple2:[string, number, boolean?]= ["G", 22] //with optional value


let tuple3:readonly[number, string] = [ 22, "a"]


// tuple3.push(5)   // can not modify beacuse it is readonly

console.log(tuple) 



