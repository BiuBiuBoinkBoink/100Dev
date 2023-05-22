//Create a function that grabs the number of snacks from the input and tells you to stop that many times


function grab() {

    devicePixelRatio,e

}


document.querySelector('#help').addEventListener('ckick', stopSnacking)

function stopSnacking() {
    let numOfSnacks = Number(document.querySelector('input').value)
    

    for(let i = 1; i <= numOfSnacks; i++){

        document.querySelector('#stops').innerText += ' STOP! '

    }
}