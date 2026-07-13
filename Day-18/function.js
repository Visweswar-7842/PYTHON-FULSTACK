let student1 = {
  id: 1,
  name: "Viswha",
  branch: "EEE",
};
let student2 = new Object({
  id: 2,
  name: "Chanty",
  branch: "ECE",
});

console.log(student1);
console.log(student2);

//reading invidual item
console.log(student1.branch);
//adding an item to exiting object
student1.marks = 90;
console.log(student1);
//update an item to existing object
student1.name = "hemanth";
console.log(student1);
//deleting the item
delete student1.branch;
console.log(student1);
//for-in loop
for (let key in student1) {
  console.log(`${key}  => $ {student1[key]}`);
}
