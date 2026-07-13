/*let arr = ["apple", "banana", "mango"];
arr.splice(1, 0, "goa", "carrot");
console.log(arr);

let arr = [1, 2, 3, 4, 5];

//genaral for loop for array
for (let i = 0; i < arr.length - 1; i++) {
  console.log(`${arr[i]} power 2 is : ${arr[i] ** 2}`);
}

//for-of loop for array
for (let item of arr) {
  console.log(`${item} power 3 is ${item ** 3} `);
}
// for-in loop for array
for (let idx in arr) {
  console.log(`${arr[idx]} power 4 is ${arr[idx] ** 4}`);
}
*/
let arr = ["apple", "banan", "goa", "mango", "orange"];
//sorting in acending order
/*
arr.sort();
console.log(arr);
//sorting in decending order
arr.reverse();
console.log(arr);
//searching a value in arr using index of:from left
let res1 = arr.indexOf("apple");
console.log(res1);
//searching a value in arr using lastindex of:from right
let res2 = arr.lastIndexOf("apple");
console.log(res2);
arr[2] = "goa";
console.log(arr);
*/
new_arr = arr.slice(1, 4);
console.log(arr);
console.log(new_arr);
let s = arr.toString();
console.log(s);
console.log(typeof s);
