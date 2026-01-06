/**
 * Primitive Types in JS
 * number
 * string
 * boolean
 * null
 * undefined
 * bigint
 */

//variables

let age: number = 8;
let username: string = "UsrName";
let isActive: boolean = true;

//Arrays

// let numbers = [12,123,1234] //Traditional Way
let numbers: number[] = [12, 123, 1234];
let fruits: string[] = ["Appl", "Orang"];

//Objects

// let user: { name: string; id: number } = {
//   name: "Jhon",
//   id: 24,
// };

//Array of objects

let users: { name: string; id: number }[] = [
  {
    name: "Jhon",
    id: 24,
  },
  {
    name: "Jhon",
    id: 24,
  },
];

//functions
// function add(a: number, b: number) {
//   return a + b;
// }

// console.log(add(1 ,2));

// Type Inference

let ageTwo = 8; //Type inference is then an assigned value isnt given a datatype -> it sets the fist given value as its datatype

let newVariable; // A func without a predefined value or input it takes type "any" basically javascript

//Avoid any Since whats the point of using TS when ur just using JavaScript 🤬

newVariable = 1;
newVariable = "helo";
newVariable = true;

function add(a, b) {
  return a + b;
}

//union Typing
//When in situations where you need to keep the init val undefined|| null  but it will be changed on runtime to int or string or etc

let result: string | undefined = "some String ";

//Custom Types

// type User = { name: string; id: number }

// let user:User  = {
//   name: "Jhon",
//   id: 24,
// };

type Status = "pass" | "fail"; //Custom types in Variables

let status: Status = "pass"; // "pass" , "fail"

//Enums

//Enums is a collection of cosntants

enum Direction {
  UP = 1,
  DOWN = 2,
  RIGHT = 3,
  LEFT = 4,
}

// Used for less changing in the program

let dir = Direction.UP; //Sets Constant Value

//When using Enums the value can only be one of the defined values inside the enum any other value will result in an error

//Optional Props

// type User = { name: string; id?: number }

// let user:User  = {
//   name: "Jhon",
// };

//interface

// Difference Between Type and Interface is that Type is isolated but Interface can Extend another Interface

interface Auth {
  token: string;
}

interface User extends Auth {
  name: string;
  id: number;
  email?: string;
}

// let user: User = {
//   name: "Jhon Doe",
//   id: 34,
//   token: "123hu%7",
// };


//partial
// let user: Partial<User> = {
//     name: "Jhone",
//     id:12
// }
// used in stuff like forms where info can be either present or absent

//omit
// let user: Omit<User,"id"> = {
//     name: "Jhone",
// }

// Generics

// A function which's type is defined by its incoming arguements and the type is not known untill Runtime

function print<T>(value: T) {
  console.log("Hi");
}

print<String>("Hi");
// print<String>(123);

interface ApiResponse<T> {
  data: T;
  message: string;
}

let response: ApiResponse<{name: string, id: 1}> = {
  data: { name: "Jhon", id: 1 },
  message: "SomeMessageg",
};

//Class
class Animmal {
    name:string;

    constructor(name:string) {
        this.name = name;
    }
} 

let animmal = new Animmal("Dog")
console.log(animmal)

// Decorators

function Log ( imports:string) {
    console.log(imports)
    return function (data:any) {
        console.log(data,imports)
    }
}

@Log("material_buttons") //"experimentalDecorators": true in tsconfig.json
class Button {}


// AND THATS ALL OF TYPESCRIPT