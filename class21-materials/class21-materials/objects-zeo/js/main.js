//Create a stopwatch object that has four properties and three methods




let stopwatch = {}



stopwatch.buttonShape = 'square'
stopwatch.color = 'black'
stopwatch.lcd = 'mirror'
stopwatch.currentSec = 14 



stopwatch.discription = function(shape, color, lcd, currentSec){
    console.log(`The shape of the watch is ${shape} and it is ${color}. It has a ${lcd} plate and the current time is ${currentSec}`)
}


stopwatch.discription(stopwatch.buttonShape, stopwatch.color,stopwatch.lcd,stopwatch.currentSec)