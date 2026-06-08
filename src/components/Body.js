import Rescard from "./Rescard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";

const Body = () => {

const [ListofRestaurants, setListofRestaurants] = useState([]);
const [FilteredList, setFilteredList] = useState ([])
const [SearchText, setSearchText]= useState("");

    //Whenever state variable update, React trigger reincoincaltion algorithm (rerender the component) to uodate the ui 
    console.log("Body Rendered")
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
    setFilteredList(json.meals);
 
  
};

    // Conditional Rendering
    if(ListofRestaurants.length === 0){
        return <Shimmer/>
    }
   
    return (
        <div className="body">
            <div className="filter">
                <div className="search-container">
                    <input type="text" className="input"  value={SearchText} onChange={(e)=>{
                    setSearchText(e.target.value);

                    }}></input>

                    {/* filter the restaurents as soon as i click search and update the ui */}
                    <button className="search" onClick={()=>{
                        const filteredRestaurant = ListofRestaurants.filter((res)=> res.strMeal.toLowerCase().includes(SearchText.toLowerCase()))
                        setFilteredList(filteredRestaurant);
                    }}>Search</button>
                    <button className="filter-btn"  onClick={()=>{
                    const filterList = ListofRestaurants.filter((res) => res.rating > 3);
                        setFilteredList(filterList);
                    }}>Top Rated Restaurents</button>
                 <div className="res-container">
                    {FilteredList.map((restaurant, index) => (
                    <Rescard key={restaurant.idMeal || index} resdata={restaurant} />
                    ))}
                </div>
            </div>
        </div>
    </div>
    );
    }
export default Body;