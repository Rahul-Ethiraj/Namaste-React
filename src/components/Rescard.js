const Rescard = ({ resdata }) => {
  const {
    name,
    areaName,
    cuisines,
    cloudinaryImageId,
    avgRating,
    costForTwo,
    sla,
    id,
  } = resdata.info;

  return (
    <div className="res-card">
      <img
        className="res-img"
        alt="restaurant-img"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/" +
          cloudinaryImageId
        }
      />

      <h3>{name}</h3>

      <h4>{areaName}</h4>

      <h4>{cuisines.join(", ")}</h4>

      <h4>{"⭐ " + avgRating}</h4>

      <h4>{costForTwo}</h4>

      <h4>{sla.deliveryTime} mins</h4>
    </div>
  );
};

export default Rescard;