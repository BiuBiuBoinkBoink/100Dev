//---Easy
//create a function that subtracts two numbers and alerts the difference


function subTwoNumberAndAlert (number1, number2) {
    let Subs = number1 - number2
    alert(number1 - number2)

}
// subTwoNumberAndAlert(199, 180)
// subTwoNumberAndAlert(300, 299)


//create a function that divides three numbers and console logs the quotient

function dividesThreeNumAndLogs(zebra, forest, unicorn) {
    console.log(zebra / forest / unicorn)

}

dividesThreeNumAndLogs( 12, 4, 3)



//create a function that multiplys three numbers and returns the products


function multiplyThreeNumAndRetProd(number1, number2, number3) {

    return number1 * number2 * number3 
}

// let product = multiplyThreeNumAndRetProd(4, 53, 5)
// alert(product)

function turnIntoMoney() {
    let product = multiplyThreeNumAndRetProd(4,53,5)
    alert ( '$' + product)
}

turnIntoMoney()

//---Medium
//create a function that takes in three numbers. Add the first two numbers and return the remainder of dividing the sum of the first two numbers by the third number



function addTwoAndDivide(n1, n2, n3){
    return (n1 + n2) % 3 
}


addTwoAndDivide(3,3,2)
//---Hard
//create a function that takes in 4 numbers. Multiply the first two numbers. If the product is greater than 100 add the sum of the last two numbers and console log the value. If the product is less that 100, subtract the difference of the last two numbers and console log the value. If the product is 100, multiply the first three numbers together and alert the remainder of dividing the fourth number
