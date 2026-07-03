let str="Hello World";
let chars=str.split('');
let vowelCount = 0;
for(let i=0;i<chars.length;i++)
{
    if(chars[i]=='a'||chars[i]=='e'||chars[i]=='i'||chars[i]=='o'||chars[i]=='u')
    {
        console.log(chars[i]);
        vowelCount++;
    }
}
console.log(chars.length);
console.log("Number of vowels:", vowelCount);