function add(num, num){
return num + num;
};
function subtract(num, num){
return num - num;
};
function multiply(num, num){
return num * num;
};
function divide(num, num){
return num / num;
};

const keys = document.querySelectorAll(".digit");

const display = document.querySelector(".answer-box");

keys.forEach(digit => {
    digit.addEventListener("click", () => {
        const value = digit.textContent;

        if (value === "="){
            expression = eval(expression).toString();
            display.textContent = expression;
        } else {
            expression += value;
            display.textContent = expression;
        }
    })
})