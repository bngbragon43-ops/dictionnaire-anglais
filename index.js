const btn=document.querySelector(".btn");

btn.addEventListener('click', () =>{ 
    let word=document.querySelector(".mot").value;
    let definitionE=document.querySelector(".definition");

    if (word.length !=0) {

       
        let url="https://api.dictionaryapi.dev/api/v2/entries/en/" + word;
        
         fetch(url).then(response => response.json() .then(data =>{
                  
            try{
                for(let words of data){
                    let definitionT= words.meanings[0].definitions[0].definition
                    definitionE.innerHTML=" <p class='def'>      <span>Definitions</span> <br> " + definitionT+ "</p>"
                }

            }catch{
                definitionE.innerHTML=" <p class='def'>rien tourve </p>"
            }
         }))

    }else{
        definitionE.innerHTML=" <p class='def'>Veuillez remplir les champs</p>"
    }

})