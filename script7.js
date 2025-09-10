// ---------------------------
// Part 2: Functions with parameters, scope, and return values
// ---------------------------

// Function to calculate new box size
function calculateSize(base, factor) {
  return base * factor; // returns a value
}

// Demonstrating scope
let globalMessage = "Hello from global scope!";

function showScopeExample() {
  let localMessage = "Hello from local scope!";
  console.log(globalMessage); // accessible
  console.log(localMessage);  // only inside function
}
showScopeExample();

// ---------------------------
// Part 3: Trigger CSS animations with JS
// ---------------------------

const box = document.getElementById("box");
const animateBtn = document.getElementById("animateBtn");

animateBtn.addEventListener("click", () => {
  // Toggle animation class
  box.classList.toggle("animate");

  // Use our function to calculate new size
  let newSize = calculateSize(100, 1.5);
  console.log("Box scaled size:", newSize);
});

// Modal open/close logic
const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

openModal.addEventListener("click", () => {
  modal.classList.add("show");
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("show");
});
