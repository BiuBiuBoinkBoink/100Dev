//Create a Netflix TV Show class with a constructor that makes Netflix TV Shows with 4 properties and 3 methods

// function Netflix(property1, property2, property3, property4){
//     this.one = property1
//     this.two = property2
//     this.three = property3
//     this.four = property4
//     this.mehtodOne  = function() {
//         alert('Beep')
//     }
//     this.methodTwo = function() {
//         alert(
//             `ola ${this.property1}`
//         )
//     }




// }


// let HBO = new Netflix(''
// )



class MakeNetflixTVShows {
    constructor(title,genre,rating,numOfEp){
        this.title = title 
        this.genre = genre
        this.rating = rating
        this.numOfEp = numOfEp

    }


    play(){
        console.log('Playing...')
    }

    stop(){
        console.log('Stoping...')
    }

    saveToList(){
        console.log('Saved to List...')
    }
}



let Bridgerton = new MakeNetflixTVShows('Bridgerton', 'Period Romantic', '99%', 8 )