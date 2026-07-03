let str="Ganesha";
let revstr="";
let num=str.length;
console.log(num);
for(let i=0;i<num;i++)
{
    revstr+=str[num-i-1];
}
console.log(revstr);