let arr=[23,67,89,1,6,3];
arr.push(78);
console.log(arr);
console.log(arr.pop());
arr.shift();
console.log(arr);
arr.unshift(56);
console.log(arr);
if(arr.includes(89))
{
    console.log("yes present");
}
else{
    console.log("Not Present");
}
console.log(arr.indexOf(1));
console.log(arr);
arr.reverse();
console.log(arr);
arr.sort();
console.log(arr);
inplace=arr.concat([14,78,39]);
console.log(inplace);
