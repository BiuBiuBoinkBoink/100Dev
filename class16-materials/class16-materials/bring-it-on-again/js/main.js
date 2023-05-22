// *Variables*
// Declare a variable, assign it a value, and alert the value


let randomVar = 10 

alert(randomVar)

// Create a variable, divide it by 10, and console log the value

let divideByTen = 100 
divideByTen = divideByTen / 10 

console.log(divideByTen)

// *Functions*
// Create a function that multiplys 3 numbers and alerts the product

function multiplys3NumbAlertProduct(n1,n2,n3) {
    return n1 * n2 * n3 
}

alert(multiplys3NumbAlertProduct(12,34,55))
// Create a function that takes in 4 numbers. Add the first two numbers and subtract the next two. Console log the result


function take4NumAddFirstTwoSubsTwoLog(n1,n2,n3,n4){
    result = n1 + n2 -n3 -n4 
    console.log(result)
}


take4NumAddFirstTwoSubsTwoLog(3,4,2,2)


// *Conditionals*
// Create a function that takes in 3 numbers. Starting with 100 add the first number, subtract the second, and divide the third. If the value is greater then 25, console log "WE HAVE A WINNNA"

function take3NumbAndWeHaveAWinnar(n2,n3,n4){
  
    result = (100 + n2 - n3) / n4 
    if(result >= 25){
        console.log('WE HAVE A WINNA')
    }
}

take3NumbAndWeHaveAWinnar(5, 5, 2)

// Create a function that takes in a day of the week. If it is a weekend alert, "weekend" and if not alert "week day". Handle capitilization and if the user does not enter a day of the week alert "Try again!"


function weekendAlert(dayOfTheWeek) {


}
//*Loops*
//Create a function that takes in a number. Console log all values from 1 to that number or greater, but count by 3



function logValuesFrom1 (numb){
    for(i=1; i >= numb; i+3){
        console.log(logValuesFrom1(numb) )
    }
}

logValuesFrom1(90) 

