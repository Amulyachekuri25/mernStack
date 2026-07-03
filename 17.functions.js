//1. function decleration
//2. function expression
//3.Anonymous function
//4. Arrow function
//5.callback function

// Declaring
function Hello()
{
console.log("Hello");
}

//function with parameters
function Add(a,b)
{
    console.log(a+b);
}
// function with return
function Add(a,b)
{
    return a+b;
}
//anonumous function
()=>{}

//function expression
const Add=function(){
    console.log("Add function");
}

//arrow function
const Add=(a,b)=> a+b;


//callback function
function greet(name)
{
    console.log(name);
}
function processUser(callback)
{
    callback("Amulya Chekuri");
}
processUser(greet);