
const Rescard = (props)=>{
    const {resdata}= props;
  const {
    name,
    cuisines,
    avgRating,
    costForTwo,
    sla,
    cloudinaryImageId,
  } = resdata.info;
  return (
    <div className="res-card">
      <img
        className="res-img"
        alt="Res-card Img"
        src={cloudinaryImageId}
      />

      <h3>{name}</h3>

      <h4>{cuisines.join(", ")}</h4>

      <h4>{avgRating} stars</h4>

      <h4>{costForTwo}</h4>

      <h4>{sla.deliveryTime} mins</h4>
    </div>
  );
};

export default Rescard;