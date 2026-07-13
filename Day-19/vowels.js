let s = "i love python";
let count = 0;
for (let i = 0; i < s.length; i++) {
  // let ch = s[i].toLowerCase();
  // if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u") {
  if ("AEIOUaeiou".includes(s[i])) {
    console.log(s[i]);
    count++;
  }
}
console.log("count is :", count);
