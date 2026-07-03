let n=prompt("Enter a number");
let x=n**0.5;
let flag=0;
for(let i=2;i<=x;i++)
{
    if(n%i==0)
    {
        console.log("Not Prime");
        flag=1;
        break;
    }
}
if(flag==0)
{
    console.log("Prime");
}