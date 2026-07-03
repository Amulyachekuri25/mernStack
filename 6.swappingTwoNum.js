let n1=10;
let n2=13;
let c;
c=n1;
n1=n2;
n2=c;

// (n1,(n2=n1),n2); wont work
console.log(    `n1:${n1}\n n2:${n2}`);