//reassign
//redeclare - but not in same scope
function hello1()
{
   let x=10;
   //let x=20;//gives errur
  return x
}
function hello2()
{
    let x=22;
    return x;
}
let name="Goutham"
;
let age=28;
age=27;
console .log(`Name:${name}\nage:${age}`);
console.log(hello1());
console.log(hello2());