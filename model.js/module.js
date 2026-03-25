// // Module is ES6: A module is simply seprate JavaScript file that contains code which can be reuse in other files
// // Node package: module
// // type="module"
// // Benifits of modules:
// // Code reuseanility, Maintain, seperation of concern, encapsulation, lazy loading ,
// // access function/object/variable
// // Export: make code available to other files
// // Type of exports: two types:
// // Named type - import multiple function,object - {}
// // Default - only one default in a file - no need {}

// import greet, { add, div, getAverage, getGrade, getTotal, login, logout, mul, PI, sub } from "./8_module-2.js";

// // old js -> module.export
// // require() 

// // Import file: 

// // console.log(add(19, 20))
// // console.log(sub(10, 2))
// // console.log(mul(5, 2))
// // console.log(div(10, 2))

// // console.log(greet("Alice"))

// // console.log(PI)

// // console.log("Login: ", login("admin", "123"))
// // logout()

// const marks = [80, 90, 70]
// const avg = getAverage(marks)
// console.log(avg)
// console.log(getTotal(marks))
// console.log(getGrade(avg))





const hello = () => {
    console.log('hello harry');
}

module.experts = hello