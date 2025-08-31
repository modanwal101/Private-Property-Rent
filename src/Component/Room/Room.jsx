import React from 'react'
import "./Room.css"
import Card from '../Card/Card' 

import mountain from "../../assets/mountain.avif"
import mountain1 from "../../assets/mountain1.avif"
import mountain2 from "../../assets/mountain2.avif"
import huthouse from "../..//assets/huthouse.jpg"
import huthouse1 from "../..//assets/huthouse1.jpg"
import huthouse2 from "../..//assets/huthouse2.jpg"


import room from "../../assets/room.jpg"
import room1 from "../../assets/room1.jpg"
import room2 from "../../assets/room2.jpg"
import ski from "../../assets/ski.avif"
import ski1 from "../../assets/ski1.avif"
import ski2 from "../../assets/ski2.avif"

function Room() {
  return (
    <div id='room'>
      <Card image1 ={ room} 
      image2={room1 } 
      image3={room2 } 
      title="1BHK house in mumbai" 
      price ="85,000"/>

       <Card image1 ={ mountain} 
      image2={mountain1 } 
      image3={mountain2 } 
      title="1BHK house in manali" 
      price ="50,000"/>

       <Card image1 ={ ski} 
      image2={ski1 } 
      image3={ski2 } 
      title="2BHK house in shimala" 
      price ="65,000"/>

      <Card image1 ={ huthouse} 
      image2={huthouse1 } 
      image3={huthouse2 } 
      title="1BHK Hut house in Kasol" 
      price ="70,000"/>


    </div>
  )
}

export default Room
