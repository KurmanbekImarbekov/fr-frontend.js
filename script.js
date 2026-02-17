var a = "Hello"
var b = 20
var c = 
console.log(typeof c); // undefined

var a = "Hello"
var b = 20
var c = a + " " + b
console.log(typeof c); // string

var a = "Hello"
var b = 20
var c = a * b
console.log(c);   // NaN (Not a Number)

var a = 10
var b = 20
var c = a + b
console.log(typeof c);   // number

var a = 10
var b = 20
var c = ""
console.log(a > b);   // false

var a = 20
var b = 20
var c = "qwerty"
console.log(a === b);   // true




var a = Number(prompt("How much money do you spand? "))
var c = null


if (a < 100) {
    console.log("No discount");
} else if (a >= 100 && a < 500){
    c = a * 0.05
} else if (a >= 500 && a < 1000) {
    c = a * 0.1
} else if (a >= 1000) {
    c = a * 0.15
}
c && console.log("Your discount is: " + c);
c && console.log(a - c);