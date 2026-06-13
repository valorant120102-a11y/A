const display = document.getElementById("display");

let expression = "";

function animateDisplay(){

    display.classList.remove("animate");

    void display.offsetWidth;

    display.classList.add("animate");
}

function updateDisplay(){

    display.textContent = expression || "0";

    animateDisplay();
}

function append(value){

    const operators = ['+','-','*','/'];

    const last = expression.slice(-1);

    if(
        operators.includes(value) &&
        operators.includes(last)
    ){
        return;
    }

    expression += value;

    updateDisplay();
}

function clearAll(){

    expression = "";

    updateDisplay();
}

function backspace(){

    expression = expression.slice(0,-1);

    updateDisplay();
}

function calculate(){

    try{

        let exp = expression
            .replace(/÷/g,'/')
            .replace(/×/g,'*')
            .replace(/−/g,'-')
            .replace(/%/g,'/100');

        let result =
            Function(
                '"use strict"; return ('+exp+')'
            )();

        if(!Number.isInteger(result)){

            result =
            Math.round(
                result * 1000000000000
            ) / 1000000000000;
        }

        expression = result.toString();

        updateDisplay();

    }catch{

        display.textContent = "오류";

        expression = "";
    }
}

function ripple(event){

    const button = event.currentTarget;

    const circle =
        document.createElement("span");

    const diameter =
        Math.max(
            button.clientWidth,
            button.clientHeight
        );

    circle.classList.add("ripple");

    circle.style.width =
    circle.style.height =
        diameter + "px";

    circle.style.left =
        event.offsetX -
        diameter / 2 + "px";

    circle.style.top =
        event.offsetY -
        diameter / 2 + "px";

    button.appendChild(circle);

    setTimeout(()=>{
        circle.remove();
    },600);
}

document.querySelectorAll("button")
.forEach(button=>{

    button.addEventListener("click",(e)=>{

        ripple(e);

        const value =
            button.textContent;

        switch(value){

            case "C":
                clearAll();
                break;

            case "⌫":
                backspace();
                break;

            case "=":
                calculate();
                break;

            case "÷":
                append("/");
                break;

            case "×":
                append("*");
                break;

            case "−":
                append("-");
                break;

            default:
                append(value);
        }
    });
});

document.addEventListener(
"keydown",
(e)=>{

    if(/[0-9]/.test(e.key))
        append(e.key);

    if(
        ['+','-','*','/','.','(',')']
        .includes(e.key)
    ){
        append(e.key);
    }

    if(e.key==="Enter")
        calculate();

    if(e.key==="Backspace")
        backspace();

    if(e.key==="Escape")
        clearAll();
});

const glow =
document.querySelector(".cursor-glow");

document.addEventListener(
"mousemove",
(e)=>{

    glow.style.left =
        (e.clientX - 175) + "px";

    glow.style.top =
        (e.clientY - 175) + "px";
});