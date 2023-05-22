//Write your pseduo code first! 

// 0 -> 32 


//need the value that is in celcius 

let convert = 0 

document.querySelector('NumberConvert').addEventListener('click', makeZero)
document.querySelector('Farent').addEventListener('click', ToFarent)
//convert from celcius to farenheight 

function makeZero(){
    convert = 0
    document.querySelector('#showCasing').innerText = convert
    
}

function ToFarent(){
    convert = convert * 32 
    document.querySelector('#ToFarenthi').innerText = convert 
}



//show it 

