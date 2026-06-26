

type Person = {
  name: string;
};

type Employee = {
  employeeId: number;
};

type EmployeeDetails = Person & Employee;

const emp: EmployeeDetails = {
  name: "Goutam",
  employeeId: 101,
};

console.log("Intersection Type:", emp);





let someValue: unknown = "Learning TypeScript";

let strLength1: number = (someValue as string).length;

let strLength2: number = (<string>someValue).length;

console.log("Type Assertion Length 1:", strLength1);
console.log("Type Assertion Length 2:", strLength2);




function identity<T>(value: T): T {
  return value;
}

console.log("Generic String:", identity<string>("Hello"));
console.log("Generic Number:", identity<number>(100));



function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

console.log("First Number:", getFirstElement([1, 2, 3]));
console.log("First String:", getFirstElement(["A", "B", "C"]));

