let arr = [7777, 1, 2, 3, 4, 5];
console.log(arr);
/*
let arr2 = new Array(99, 88, 11);
console.log(arr[2]);*/
console.log("length of arr is:", arr.length);
arr.push(200);
console.log(arr);
arr.unshift(111);
console.log(arr);
let res = arr.pop();
console.log("poped ele:", res);
console.log(arr);
let res2 = arr.shift();
console.log("poped ele:", res2);
console.log(arr);
