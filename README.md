question :1 What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
ans. getElementById Selects one element by its unique id. Returns a single element.
for example : const element = document.getElementById("myId");
getElementsByClassName Selects all elements with a specific class. Returns an HTMLCollection (array-like object).
for example : const element = document.getElementsByClassName("myClass");
querySelector → Selects the first element that matches any CSS selector.
for ex :const element = document.querySelector(".myClass");
querySelectorAll Selects all elements that match a CSS selector. Returns a NodeList (static, array-like).
for ex :const element = document.querySelectorAll(".myClass");

question 2 : How do you create and insert a new element into the DOM?
Create the element using document.createElement().
const newDiv = document.createElement("div");
Set its content or attributes (optional).
newDiv.textContent = "Hello, I am new!";
newDiv.className = "my-new-div";
Select the parent element where you want to insert it.
const container = document.getElementById("container");
Insert the new element using appendChild (at the end) or insertBefore.
container.appendChild(newDiv);

question 3: What is Event Bubbling and how does it work?
<div id="parent">
  <button id="child">Click me</button>
</div>
<script>
document.getElementById("child").addEventListener("click", () => {
  console.log("Child clicked");
});
document.getElementById("parent").addEventListener("click", () => {
  console.log("Parent clicked");
});
</script>
Child clicked
Parent clicked

question 4 : What is Event Delegation in JavaScript? Why is it useful?
<script>
document.getElementById("list").addEventListener("click", (e) {
  if (e.target.tagName === "LI") {
    console.log("Clicked:", e.target.textContent);
  }
});
</script>

question 5:What is the difference between preventDefault() and stopPropagation() methods?
preventDefault()
document.addEventListener("click", (e) {
  e.preventDefault();
  console.log("clicked button");
});

and stopPropagation() 
button.addEventListener("click", (e) {
  e.stopPropagation();
  console.log("Click stop");
});


