const increaseButton = document.querySelector(".counter__button--increase");
const decreaseButton = document.querySelector(".counter__button--decrease");
const counterValue = document.querySelector(".counter__value");
const resetButton = document.querySelector(".counter__reset-button");
const title = document.querySelector(".counter__title");

const MAX_VALUE = 5;

// Reset
resetButton.addEventListener("click", function () {
  counterValue.textContent = 0;
  title.textContent = "Fancy Counter";
  document.body.classList.remove("fade");
});

// Decrease
decreaseButton.addEventListener("click", function () {
  const currentValue = +counterValue.textContent;
  let newValue = currentValue - 1;

  if (newValue < 0) {
    newValue = 0;
  }

  counterValue.textContent = newValue;
});

// Increase
increaseButton.addEventListener("click", function () {
  const currentValue = +counterValue.textContent;

  if (currentValue >= MAX_VALUE) {
    title.textContent = "You reached maximum!";
    document.body.classList.add("fade");
    return;
  }

  const newValue = currentValue + 1;
  counterValue.textContent = newValue;

  if (newValue === MAX_VALUE) {
    title.textContent = "You reached maximum!";
    document.body.classList.add("fade");
  }
});