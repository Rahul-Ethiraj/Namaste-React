import Rescard from "./Rescard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";

const Body = () => {

const [ListofRestaurants, setListofRestaurants] = useState([]);


    useEffect(() => {
    fetchdata();
    }, []);

    const fetchdata = async () => {
  
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken"
    );

    console.log(response.status);

    const json = await response.json();
    

    console.log(json);
    setListofRestaurants(json.meals);
 
  
};

    // Conditional Rendering
    if(ListofRestaurants.length === 0){
        return <Shimmer/>
    }
   
    return (
        <div className="body">
        <button className="filter-btn"  onClick={()=>{
           const filterList = ListofRestaurants.filter((res) => res.rating > 3);

          setListofRestaurants(filterList);
        }}>Top Rated Restaurents</button>
        <div className="res-container">
            {ListofRestaurants.map((restaurant, index) => (
                <Rescard key={restaurant.idMeal || index} resdata={restaurant} />
            ))}
        </div>
        </div>
    );
    }
export default Body;