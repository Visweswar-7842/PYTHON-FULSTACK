/*let ans = addition(26, 20);
console.log("Addition:", ans);

function addition(x, y) {
  let res = x + y;
  return res;
}*/
//arrow function
let ans = (x, y) => {
  let ans = square(x) + square(y);
  return ans;
  console.log(ans(5, 3));
};

//single line arrow function

let square = (z) => z ** 2;
console.log(ans(3, 7));
