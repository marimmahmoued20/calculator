const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";
let resetScreen = false;

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("clear")) {
      currentInput = "";
      display.textContent = "0";
    } 
    else if (button.classList.contains("equal")) {
      try {
        currentInput = currentInput.replace(/×/g, "*").replace(/÷/g, "/");
        let result = eval(currentInput);
        display.textContent = result;
        currentInput = result.toString();
      } catch {
        display.textContent = "خطأ";
        currentInput = "";
      }
    } 
    else if (button.classList.contains("operator")) {
      currentInput += " " + value + " ";
      display.textContent = currentInput;
    } 
    else {
      if (display.textContent === "0" || resetScreen) {
        display.textContent = value;
        resetScreen = false;
      } else {
        display.textContent += value;
      }
      currentInput = display.textContent;
    }
  });
});
