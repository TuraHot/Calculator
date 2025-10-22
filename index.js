//Global Variables
let screen = '0'
let state = 'S0'

let firstOperand = 0
let lastOperator = ''
let secondOperand = 0

function updateScreen(){
    document.getElementById("screen").innerText = screen

    //Update Button
    document.getElementById("plus").classList.remove("cal-btn-yellow")
    document.getElementById("plus").classList.add("cal-btn-green")
    document.getElementById("minus").classList.remove("cal-btn-yellow")
    document.getElementById("minus").classList.add("cal-btn-green")

    if (lastOperator === "+"){
        document.getElementById("plus").classList.remove("cal-btn-green")
        document.getElementById("plus").classList.add("cal-btn-yellow")
    } else if (lastOperator === "-"){
        document.getElementById("minus").classList.remove("cal-btn-green")
        document.getElementById("minus").classList.add("cal-btn-yellow")
    } 
}

function numberClicked(number){
    console.log(number)
    if (state === "S0" && number !== 0){
        screen = number.toString()
        state = "S1"
    } else if (state === "S1" && screen.length < 9) {
        screen = screen + number.toString()
    } else if (state === "S2"){
        screen = number.toString()
        state = "S1"
    }

    updateScreen()
}

function operatorClicked(operator){
    console.log(operator)
    if (state === "S1"){
        lastOperator = operator
        state = "S2"
        // update firstOperand and secondOperand
        firstOperand = parseInt(screen)
        secondOperand = firstOperand
    } else if (state === "S2"){
        lastOperator = operator
    }
    updateScreen()
}

function equalClicked(){
    console.log("=")
    //Equal if press "=" again
    if (state === "S2"){
        if (lastOperator === "+"){
            let equals = firstOperand + secondOperand
            firstOperand = equals
            screen = equals.toString()
        } else if (lastOperator === "-"){
            let equals = firstOperand - secondOperand
            firstOperand = equals
            screen = equals.toString()
        }
    //Equal first time 
    } if (state === "S1") {
        secondOperand = parseInt(screen)
        state = "S2"
        if (lastOperator === "+"){
            let equals = firstOperand + secondOperand
            firstOperand = equals
            screen = equals.toString()
        } else if (lastOperator === "-"){
            let equals = firstOperand - secondOperand
            firstOperand = equals
            screen = equals.toString()
        }
    }
    updateScreen()
}

function CEClicked(){
    console.log("CE")
    //set default
    screen = "0"
    state = 'S0'
    firstOperand = 0
    lastOperator = ''
    secondOperand = 0
    updateScreen()
}

function checkKeyboard(event){
    if(event.key >= "0" && event.key <= "9"){
        numberClicked(Number(event.key))
    } else if (event.key === "+" || event.key === ("=")){
        operatorClicked("+")
    } else if (event.key === "-") {
        operatorClicked("-")
    } else if (event.key === "Enter") {
        equalClicked()
    } else if (event.key === "Escape") {
        CEClicked()
    }
}

document.addEventListener('DOMContentLoaded', () => {
    //Create Keyboard Events
    document.addEventListener('keydown', checkKeyboard)
})

