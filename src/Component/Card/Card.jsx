import React from 'react'
import "./Card.css"
// import house from "../../assets/house.jpg"
// import house1 from "../../assets/housekichen.jpg"
// import house2 from "../../assets/houseliving.jpg"

// three img title price

// passing proxa
function Card({image1,image2,image3,title,price}) {
  return (
    <div className='card'>
        <div className="images">
            {image1 && <img src={image1} alt="house" />}
            {image1 && <img src={image2} alt="house1" />}
            {image1 && <img src={image3} alt="house2" />}

        </div>
        <span className='cardspan1'> {title} </span>
        <br />
         <span className='cardspan2'>{price}Month</span>
      
    </div>
  )
}

export default Card
