//Example fetch using pokemonapi.co
document.querySelector('button').addEventListener('click', getFetch)

function getFetch(){
  const choice = document.querySelector('input').value
  console.log(choice)
  const url = `https://api.nasa.gov/planetary/apod?api_key=J0zfW0hozME5XJ69HQYOocPWvCi4dgqzg8AMFwP6&date=${choice}`

  fetch(url)
      .then(res => res.json()) // parse response as JSON
      .then(data => {
        console.log(data)
        if( data.media_type === 'image'){
          document.querySelector('img').src = data.hdurl 

        }else if(data.media_type === 'video'){
          document.querySelector('img').src = data.url 

        }

        document.querySelector('h3').innerText = data.explanation 
      })

      .catch(err => {
          console.log(`error ${err}`)
      });
}



