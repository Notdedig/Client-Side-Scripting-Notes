"use strict";
/**
 * Primitive Types in JS
 * number
 * string
 * boolean
 * null
 * undefined
 * bigint
 */
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
//variables
let age = 8;
let username = "UsrName";
let isActive = true;
//Arrays
// let numbers = [12,123,1234] //Traditional Way
let numbers = [12, 123, 1234];
let fruits = ["Appl", "Orang"];
//Objects
// let user: { name: string; id: number } = {
//   name: "Jhon",
//   id: 24,
// };
//Array of objects
let users = [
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
let result = "some String ";
let status = "pass"; // "pass" , "fail"
//Enums
//Enums is a collection of cosntants
var Direction;
(function (Direction) {
    Direction[Direction["UP"] = 1] = "UP";
    Direction[Direction["DOWN"] = 2] = "DOWN";
    Direction[Direction["RIGHT"] = 3] = "RIGHT";
    Direction[Direction["LEFT"] = 4] = "LEFT";
})(Direction || (Direction = {}));
// Used for less changing in the program
let dir = Direction.UP; //Sets Constant Value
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
function print(value) {
    console.log("Hi");
}
print("Hi");
let response = {
    data: { name: "Jhon", id: 1 },
    message: "SomeMessageg",
};
//Class
class Animmal {
    name;
    constructor(name) {
        this.name = name;
    }
}
let animmal = new Animmal("Dog");
console.log(animmal);
// Decorators
function Log(imports) {
    console.log(imports);
    return function (data) {
        console.log(data, imports);
    };
}
let Button = class Button {
};
Button = __decorate([
    Log("material_buttons")
], Button);
//# sourceMappingURL=index.js.map