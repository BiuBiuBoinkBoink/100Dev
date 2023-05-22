//Create an array of movie titles. Loop through the array and each element to the h2.
let moviesTitle = [ 'gundam' , 'lebron', 'lala', 'lola']


for(i = 0; i<moviesTitle.length; i++){
    document.querySelector('h2').innerText += moviesTitle[i]
    
}

//Create an array of numbers. Loop through the array and add three to each number and replace the old number.

let nums = [10,20,30]

nums.forEach((item, i)) => {
    nums[i] = item+ 3
}



//Find the average of all the numbers from question two



let sum = 0 

for(let i = 0; i <nums.length; i++){
    sum = sum + nums[i]
}


console.log(sum / nums.length)

function lovePetals(flower1, flower2) {
    if (flower1 % 2 === 0 && flower2 % 2 === 1 || flower1 % 2 === 1 && flower2 % 2 === 0) {
      return true;
    } else {
      return false;
    }
  }
  lovePetals(1, 4);  // true
  lovePetals(2, 4);  // false