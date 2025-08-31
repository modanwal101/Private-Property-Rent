import React from 'react'
import "./Shop.css"
import Card from '../Card/Card' 
import mountain from "../../assets/mountain.avif"
import mountain1 from "../../assets/mountain1.avif"
import mountain2 from "../../assets/mountain2.avif"
import huthouse from "../..//assets/huthouse.jpg"
import huthouse1 from "../..//assets/huthouse1.jpg"
import huthouse2 from "../..//assets/huthouse2.jpg"
import villa from "../../assets/villa.jpg"
import villa1 from "../../assets/villa1.jpg"
import villa2 from "../../assets/villa3.jpg"

import village from "../../assets/village.avif"
import village1 from "../../assets/village.avif"
import village2 from "../../assets/village.avif"

function Shop() {
  return (
    <div id='shop'>
      <Card image1 ={ mountain} 
      image2={mountain1 } 
      image3={mountain2 } 
      title="1BHK house in manali" 
      price ="50,000"/>

      <Card image1 ={ huthouse} 
      image2={huthouse1 } 
      image3={huthouse2 } 
      title="1BHK Hut house in Kasol" 
      price ="70,000"/>

        <Card image1 ={ villa} 
      image2={villa1 } 
      image3={villa2 } 
      title="1BHK house in goa" 
      price ="45,000"/>

       <Card image1 ={ village} 
      image2={village1 } 
      image3={village2 } 
      title="2BHK house in varnasi" 
      price ="35,000"/>
    </div>
  )
}

export default Shop
