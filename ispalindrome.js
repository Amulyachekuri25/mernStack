let num="123321";
let i=0;
let ispalin=true;
for(i;i<Math.floor(num.length/2);i++)
{
    if(num[i]!=num[num.length-i-1])
    {
        console.log("Not a Palindrome");
        ispalin=false;
        break;
    }
}
if(ispalin)
{
    console.log("Palindrome");
}