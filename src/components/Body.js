
import resdata from "../utils/mocData";
import Rescard from "./Rescard";

const Body = () => {
    return (
        <div className="body">
        <div className="Search">Search</div>
        <div className="res-container">
            {resdata.map((restaurant) => (
                <Rescard key={restaurant.info.id} resdata={restaurant} />
            ))}
        </div>
        </div>
    );
    }
export default Body;