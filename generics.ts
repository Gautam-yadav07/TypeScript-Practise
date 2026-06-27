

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


function printType<T>(value:T):T{
    return value
}

console.log(printType<string>("Helllo"))
printType<number>(33)
printType<boolean>(true)


function pair<T,U>(a:T,b:U){
    return [a,b]
}

console.log(pair<number, string>(33,"Hello"))