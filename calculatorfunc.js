function add(a,b)
{
    console.log(a+b);
}
function sub(a,b)
{
    return a-b;
}
const mul=function(a,b){
    console.log(a*b);
}
const divide=(a,b)=>{
    console.log(a/b);
}
let a=400;
let b=20;
add(a,b);
console.log(sub(a,b));
mul(a,b);
divide(a,b);