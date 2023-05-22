//Create a Tony Hawk Pro Skater constructor that makes fighting game characters with 4 properties and 3 methods



function TonyHawkCharacter(chName, chStance ,chSponsor , chMove){
    this.characterName = chName
    this.stance = chStance
    this.sponsor = chSponsor
    this.specialMoves = chMove 
    this.flip = function (){
        console.log('Kickflip')
    }
    this.taunt = function(){
        console.log(`I am ${this.stance}`)
    }


    this.grab  = function () {
        console.log('Melon Grab')
    }
}


let Gundam = new TonyHawkCharacter('gundam', 'Gundam','Bandai', 'Bruh')