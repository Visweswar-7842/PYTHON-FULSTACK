let di = document.getElementById("name");
di.style.color = "hotpink";
di.style.background = "yellow";
console.log("connected");

let de = document.getElementsByClassName(".child");

for (let i = 0; i < de.length; i++) {
  de[i].style.backgroundcolor = "blue";
}
