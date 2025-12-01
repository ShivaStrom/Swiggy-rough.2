import Card from "./Card"
import resList from '../utility/mock-data'
import { useEffect, useState } from "react"

const Body = ()=>{

  // state variable
  let [restaurantList , setRestaurantList] = useState([])
  let [filterRestaurantList , setFilterRestaurantList] = useState([])
  let [searchInput , setSearchInput] = useState('')
  let [previousList, setPreviousList ] = useState([])

  useEffect(()=>{
    fetchData();
  },[])
  
  const fetchData = async()=>{
    let resList = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.5743545&lng=88.3628734&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
    let resJson = await resList.json()
    // console.log(resJson.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
    
    setRestaurantList(resJson.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
    setFilterRestaurantList(resJson.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
  }

  let filter = filterRestaurantList.filter((res)=>{
    return res.info.name.toLowerCase().includes(searchInput.toLowerCase())
  })

  return(
    <div className="body-container">
      <div className="search-container">
        <input className="search-input" placeholder="Search Your Food" value={searchInput} onChange={(e)=>{
         setSearchInput( e.target.value )
          
        }} onKeyDown={(e)=>{
          if(e.key === 'Enter'){
            let filterList = filter
            setFilterRestaurantList(filterList)
          }
          
        }}></input>
        <button className="search-btn" onClick={(e)=>{
          let filiterList = filter
          // console.log(filiterList);
          
          setFilterRestaurantList(filiterList)
          // setPreviousList(filiterList)
        }}>Search</button>
      </div>
      <div className="top-body">
        <button className="back-btn btn" onClick={()=>{
          let backBtn = restaurantList;
          setFilterRestaurantList(backBtn)
        }}>back</button>
        <div className="filter-container">
          <button className="filter-btn btn" onClick={(e)=>{
            let topRes = filterRestaurantList.filter((res)=>{
              return res.info.avgRating > 4.4
            })
            setFilterRestaurantList(topRes)
              }}>Top Restaurant</button>
        </div>
      </div>

      <div className="card-containers">
         {
          filterRestaurantList.map((res)=>{
            // console.log(res);
            return <Card key={res.info.id} resdata={res}/>
          })
         }
        
      </div>
    </div>
  )
}

export default Body