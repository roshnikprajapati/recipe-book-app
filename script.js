const searchBox = document.querySelector ('.searchBox');
const searchBtn = document.querySelector ('.searchBtn');
const recipeContainer = document.querySelector ('.recipe-container');
const recipeDetailsContent = document.querySelector('.recipe-details-content');
const recipeCloseBtn = document.querySelector('.recipe-close-btn');
const recipeDetails = document.querySelector('.recipe-details');


// ARROW FUNTION TO GET RECIPES
    const fetchRecipes = async (query) => {
        recipeContainer.innerHTML="<h2> Fetching Recipes </h2>";
        try {
        const data= await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query} `);
        const response = await  data.json();

        recipeContainer.innerHTML="";
     response.meals.forEach(meal => {
        const recipeDiv = document.createElement('div');
        recipeDiv.classList.add('recipe');
        recipeDiv.innerHTML=`<img src="${meal.strMealThumb}">
        <h3>${meal.strMeal}</h3>
        <p> <span>${meal.strArea}</span> Dish</p>
        <p>Belong to <span>${meal.strCategory}</span> Category  </p>
        `
        const button = document.createElement('button');
        button.textContent = "View Recipe"
        recipeDiv.appendChild(button);

        // Adding eventlistener to recipe button
        button.addEventListener('click',()=>{
            openRecipePopup(meal);
        });

        recipeContainer.appendChild(recipeDiv);
     });
     } catch (error) {
             recipeContainer.innerHTML="<h2>  Error in Fetching Recipes.... </h2>";
        }
    }

//Fetching Ingredients function ammd mesurments.
const fetchIngredients = (meal)=>{
    // console.log(meal);this is used to see the list where it is reading the data which is taken from apis.
    let ingredientsList="";
    for(let i=1;i<=20;i++){
        const ingredient = meal[`strIngredient${i}`];
        if (ingredient){
            const measure = meal[`strMeasure${i}`];
            ingredientsList += `<li>${measure} ${ingredient}</li>`; }
        else {break;}
    }
    return ingredientsList;
};
//open popup 
    const openRecipePopup = (meal)=>{
        recipeDetailsContent.innerHTML=`
       <h2 class="recipeName">${meal.strMeal}</h2>
       <h3>Ingredients:</h3>
       <ul class="ingredientList">${fetchIngredients(meal)}</ul>
       <div class="recipeInstructions">
        <h3>Instructions:</h3>
        <p>${meal.strInstructions}</p>
       </div>
       `;
    //    recipeDetails.style.display = "flex";
       recipeDetails.style.display = "block";
    };
    //close popup
    recipeCloseBtn.addEventListener('click',()=>{
        recipeDetails.style.display = "none";
    });

//search 

searchBtn.addEventListener ('click' , (e)=>{
    e.preventDefault();
    const serachInput =  searchBox.value.trim();
    if(!serachInput){
        recipeContainer.innerHTML=`<h2> Type Meal in the SearchBox....</h2>`;
        return;
    }
    fetchRecipes(serachInput);
    // console.log("Button Clicked.");
});
