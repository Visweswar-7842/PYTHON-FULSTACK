console.log("Arthemetic Operators");
console.log("Addition", 10 + 20);
console.log("Subtraction", 10 - 20);
console.log("Multipliction", 10 * 20);
console.log("Division", 10 / 20);
console.log("Power", 10 ** 20);
console.log("Modulo", 10 % 20);
let name = "Viswha";
console.log(`my name is ${name}`);

//Assigment operator;
let a = 10;
a **= 20;
console.log("a", a);

//relational operators;
console.log(10 === "20");
console.log(10 != "10");

//logical oparetor;
console.log(true & true);
console.log(!false);
console.log(false && true);
console.log(false || false);

//bitwise operator;
console.log(5 & 3);
console.log(5 | 3);
console.log(~5);
//unary operator;
a = 10;
console.log(++a);
c = "5";
console.log(typeof c);
console.log(typeof +c);
//ternary operator;
name = 10 < 0 ? "Viswha" : "Chanty";
console.log(name);

//nullish operator;
branch = null;
console.log(branch ?? "EEE");
/*
let n = prompt("Enter a number:");
if (n % 2 == 0) {
  console.log("Even Number");
} else {
  console.log("Odd Number");
}

b = prompt();
if (b == "rock") {
  console.log("paper");
} else if (b == "paper") {
  console.log("scissors");
} else if (b == "scissors") {
  console.log("rock");
} else {
  console.log("invalied value");
}
n = 9;
if (a % 2 == 0) {
  console.log("Even");
} else {
  if (a % 3 == 0) {
    console.log("yes it is odd it is divisible by 3");
  } else {
    console.log("it is odd it is not divisible by 3");
  }
}
for (let i = 1; i < 11; i++) {
  console.log(i);
}
let i = 11;
while (i >= 1) {
  console.log(i);
  i--;
}*/
while (false) {
  console.log("While loop");
}
do {
  console.log("do while");
} while (false);
console.log("while not executed");
