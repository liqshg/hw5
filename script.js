// 1

const drink = "tea" //juice //coffee

switch (drink){
    case "cofee":
        console.log("you chose coffee")
        break
    case "tea":
        console.log("you chose tea")
        break
    case "juice":
        console.log("you chose juice")
}

// 2

const day = 3

switch (day) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        console.log("weekday")
        break
    case 6:
    case 7:
        console.log("weekend")
}

// 3

const month = 4

switch (month){
    case 12:
    case 1:
    case 2:
        console.log("Winter")
        break
    case 3:
    case 4:
    case 5:
        console.log("Spring")
        break
    case 6:
    case 7:
    case 8:
        console.log("Summer")
        break
    case 9:
    case 10:
    case 11:
        console.log("Autumn")
}

// 4

const color = "red"

switch (color){
    case "red":
        console.log("stop")
        break
    case "yellow":
        console.log("wait")
        break
    case "green":
        console.log("go")
        break
    default:
        console.log("undefined color")
}

// 5

const firstNumber = Number(prompt("Перше число:"))
const symbol = prompt("Ваш знак:")
const secondNumber = Number(prompt("Друге число:"))

switch (symbol) {
    case "+":
        console.log(firstNumber + secondNumber)
        break
    case "-":
        console.log(firstNumber-secondNumber)
        break
    case "*":
        console.log(firstNumber*secondNumber)
        break
    case "/":
        if (secondNumber === 0){
            console.log("ділення неможливе") 
        } else {
            console.log(firstNumber/secondNumber)
        }
        break
    default:
        console.log("невідомий оператор")
}