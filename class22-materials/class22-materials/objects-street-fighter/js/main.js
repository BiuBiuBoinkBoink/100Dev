//Create a street fighter constructor that makes fighting game characters with 4 properties and 3 methods



function MakeSFCharacter( punch, kick , catchPhrase , specialMoves ){
    this.punch = punch
    this.kick = kick
    this.catchPhrase =catchPhrase
    this.specialMoves = specialMoves
    this.taunt = function() {
        console.log(`You can't handke my ${this.specialMoves}`)
    }
    this.winning = function() {
        console.log(`Haha! ${this.catchPhrases}`)
    }
    this.dash = function(){
        console.log(`Whoopp , missed me!s`)
    }
}


let ryu = new MakeSFCharacter ('high ', ' high ', ' Get over here ', ' Hadddddukennn s')