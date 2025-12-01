import CDN_IMAGE from '../utility/cdn-link'

const Card = (props)=>{
  
  const {resdata} = props
  // console.log(resdata.info);
  let {name, cuisines,avgRating, sla} = resdata.info
  
  return (
    <div className="card">
      <div className="card-img">
        <img src={CDN_IMAGE+resdata.info.cloudinaryImageId}></img>
      </div>
      <div className="card-info">
        <h3 className="res-name">{name}</h3>
        <h4 className="dish-name">{cuisines.join(', ')}</h4>
        <h5 className="rating">{avgRating} . {sla.slaString}  mints</h5>
      </div>
    </div>
  )
}

export default Card