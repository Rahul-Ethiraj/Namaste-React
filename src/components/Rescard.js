const Rescard = ({ resdata }) => {
  const {
    strMeal,
    strArea,
    strCategory,
    strMealThumb,
    strInstructions,
    strYoutube,
    idMeal,
  } = resdata;

    // random rating 1.0 - 5.0 (like 4.2)
  const rating = (Math.random() * (5 - 1) + 1).toFixed(1);

  // random price 100 - 399
  const price = Math.floor(Math.random() * (399 - 100 + 1)) + 100;

  // random delivery time 20 - 60 mins
  const time = Math.floor(Math.random() * (60 - 20 + 1)) + 20;

  return (
    <div className="res-card">
      <img className="res-img" alt="meal-img" src={strMealThumb} />

      <h3>{strMeal}</h3>

      <h4>{strArea}</h4>

      <h4>{strCategory}</h4>

      <h4>{("⭐")+rating}</h4>

      <h4>₹{price} for two</h4>

      <h4>{time} mins</h4>
    </div>
  );
};

export default Rescard;