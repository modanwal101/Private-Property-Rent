import React from 'react'
import "./Tenttree.css"
import Card from '../Card/Card' 
import room from "../../assets/room.jpg"
import room1 from "../../assets/room1.jpg"
import room2 from "../../assets/room2.jpg"
import ski from "../../assets/ski.avif"
import ski1 from "../../assets/ski1.avif"
import ski2 from "../../assets/ski2.avif"

function Tenttree() {
  return (
    <div id='tent'>
      <Card image1 ={ ski} 
      image2={ski1 } 
      image3={ski2 } 
      title="2BHK house in shimala" 
      price ="65,000"/>

      
      <Card image1 ={ hut} 
      image2={hut1 } 
      image3={hut2 } 
      title="2BHK house in Jaypur" 
      price ="35,000"/>

      <Card image1 ={ room} 
      image2={room1 } 
      image3={room2 } 
      title="1BHK house in mumbai" 
      price ="85,000"/>

    </div>
  )
}

export default Tenttree
