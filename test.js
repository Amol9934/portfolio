// function x(){
//    for(let i = 1; i <= 5; i++) {

//     setTimeout(function () {
//         console.log(i);
//     },i*1000);
   
//     }
//     console.log("Amol")
// }
// x();

// function x(){
//     for (var i =1; i<=5; i++) {
//         function close(i){
//             setTimeout(function(){
//             console.log(i);
//             }, i*1000);
//         }
//         close(i);
//     }
//     console.log("Amol")
// }
// x();

// function outest() {
//     var c = 20;
//     function outer(b) {
        
//         function inner() {
//             console.log(x,b,c);
//         }
//         let x = 5;
//         return inner;
//     }
//     return outer;
// }
// outest()("Hello, world!")();

// function statement

function a() {
    console.log("Amol");
}

// function expression
var b = function() { /// if i put name beside fumction then also it is valid be because it is used a value
    console.log("Amol");
}

// function declaration
// function Anonymus function expression
//function b() {   // no name it is used when it is used as values 
//}

// first class function
var c = function() {
    console.log();
}

// called back function
//very powerfull concept in js
setTimeout(function() {
    console.log("Amol");

},5000);
function x (y) {
    console.log("x");
}
x(function y (x) {
    console.log("y");
});