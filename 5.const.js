//no reassign in functions\
//no redeclare - but not in same scope when the variable is not global if it is specific to that function
//once that variable is declared in global scope then it can be redeclared in any function scope
const name="goetham"
function hello1()
{
    const name="user 1";
    console.log(name);
}
function hello2(){
    const name="user 2";
    console.log(name);
}
hello1();
hello2();
