const search=document.getElementById("search");
//console.log(search);
const submit=document.getElementById("submit");
//const random=document.getElementById("random")
//const recipescontainer =document.getElementsByClassName('.recipes-container');
const recipedetail=document.getElementsByClassName(".recipedetails");
const  individualitemclose=document.getElementsByClassName(".individualitemclose");

submit.addEventListener('click',(e)=>{
   e.preventDefault();
  const searchinput=search.value; 
//console.log(searchinput)
    a(searchinput);
});
 
 async function a(query){
  
    const data= await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);//fetch data
    const data1= await data.json();

     console.log(data1);
     data1.meals.forEach(meal => {
       // console.log(data1);
         const recipeDiv=document.createElement('div');
         // recipeDiv.classList.add('dish');
          recipeDiv.innerHTML=`
          <img src="${meal.strMealThumb}">
          <h3>${meal.strMeal}</h3>
          <p>${meal.strArea}</P>
          <p ><bold>Instructions:</bold>${meal.strInstructions}</p>

        
          

        `
        
         recipeDiv.style.alignItems='center';
         recipeDiv.style.textAlign='center';
        // recipeDiv.style.alignContent='center';
         recipeDiv.style.width='80%';
        // recipeDiv.style.height='350px';
       // recipeDiv.style.h3
         recipeDiv.style.display='grid';
         recipeDiv.style.gridTemplateRows='repeate(auto-fit,minmax(30px,30px))';
         recipeDiv.style.margin='20px auto';
         recipeDiv.style.backgroundColor=' #8b4b0a';
       
        

       //recipescontainer.appendChild(recipeDiv);
       //const button=document.createElement('button');
        // button.textContent="view recipe";
     //document.body.appendChild(button);
       document.body.appendChild(recipeDiv);
          } );
          
     }
     
    