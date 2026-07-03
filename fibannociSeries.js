let n1=0;
let n2=1;
console.log(n1);
console.log(n2);
for(i=1;i<5;i++)
{
    console.log(n1+n2);
    let temp=n1+n2;
    n1=n2;
    n2=temp;
}