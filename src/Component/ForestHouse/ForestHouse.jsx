import React from 'react'
import Card from '../Card/Card' 
import house from "../../assets/house.jpg"
import house1 from "../../assets/housekichen.jpg"
import house2 from "../../assets/houseliving.jpg"
import formhouse from "../../assets/farmhouse2.jpg"
import formhouse1 from "../../assets/farmhouse1.jpg"
import formhouse2 from "../../assets/farmhouse.jpg"
import huthouse from "../..//assets/huthouse.jpg"
import huthouse1 from "../..//assets/huthouse1.jpg"
import huthouse2 from "../..//assets/huthouse2.jpg"

import villa from "../../assets/villa.jpg"
import villa1 from "../../assets/villa1.jpg"
import villa2 from "../../assets/villa3.jpg"

function ForestHouse() {
  return (
    <div>
      <Card image1 ={formhouse } 
      image2={formhouse1 } 
      image3={formhouse2 } 
      title="1BHK formhouse" 
      price ="60,000"/>

       <Card image1 ={house} 
      image2={house1} 
      image3={house2} 
      title="3BHK villa in jhansi" 
      price ="40,000"/>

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
    </div>
  )
}

export default ForestHouse
