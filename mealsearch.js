const handleSearch = () => {
  const searchText = document.getElementById("searchText").value;
  console.log(searchText)
  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchText}`)
    .then((res) => res.json())
    .then((data) => {
    //   console.log(data);
      displayData(data.meals);
    });
};
const showDetails = (strMealThumb, strMeal, strCategory, strArea) => {
    const meal_details = document.getElementById('meal-details');

    meal_details.innerHTML = '';


    const div = document.createElement("div");
    div.innerHTML = `
        <img src="${strMealThumb}" alt="${strMeal}" width="300px" height="300px" />
        <h1>${strMeal}</h1>
        <div id="meal-container">
            <p><strong>Category:</strong> ${strCategory}</p>
            <p><strong>Area:</strong> ${strArea}</p>
        </div>
    `;


    div.style.boxShadow = '2px 3px 4px 4px red';
    div.style.padding = '10px';
    div.style.marginBottom = '20px';

    meal_details.appendChild(div);
};


const displayData = (data) => {
const meal_container = document.getElementById('meal-container')
  data.forEach((e) => {
    // console.log(e);
    const div = document.createElement("div");
    div.innerHTML = `
      <img src=${e.strMealThumb} alt="" width='300px' height='300px' />
      <h1>${e.strMeal}</h1>
      <div id='meal-container'>
        <p>${e.strCategory}</p>
        <p>${e.strArea}</p>
      </div>
      <button onclick="showDetails('${e.strMealThumb}','${e.strMeal}','${e.strCategory}','${e.strArea}')">Details</button>
        `;
    div.style.boxShadow='2px 3px 4px 4px red';
    div.style.padding='5px'

    meal_container.appendChild(div)
  });
};