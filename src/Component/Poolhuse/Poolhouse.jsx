import React from 'react'
import "./Poolhouse"
import Card from '../Card/Card' 

import villa from "../../assets/villa.jpg"
import villa1 from "../../assets/villa1.jpg"
import villa2 from "../../assets/villa3.jpg"

import village from "../../assets/village.avif"
import village1 from "../../assets/village.avif"
import village2 from "../../assets/village.avif"
import pool from "../../assets/poolhouse.jpg"
import pool1 from "../../assets/poolhouse2.jpg"
import pool2 from "../../assets/old.avif"
import room from "../../assets/room.jpg"
import room1 from "../../assets/room1.jpg"
import room2 from "../../assets/room2.jpg"
import ski from "../../assets/ski.avif"
import ski1 from "../../assets/ski1.avif"
import ski2 from "../../assets/ski2.avif"

function Poolhouse() {
  return (
    <div id='pool'>
      <Card image1 ={ pool} 
      image2={pool1 } 
      image3={pool2 } 
      title="1BHK house in banglore" 
      price ="40,000"/>

      <Card image1 ={ room} 
      image2={room1 } 
      image3={room2 } 
      title="1BHK house in mumbai" 
      price ="85,000"/>

       <Card image1 ={ village} 
      image2={village1 } 
      image3={village2 } 
      title="2BHK house in varnasi" 
      price ="35,000"/>

      <Card image1 ={ villa} 
      image2={villa1 } 
      image3={villa2 } 
      title="1BHK house in goa" 
      price ="45,000"/>

        <Card image1 ={ ski} 
      image2={ski1 } 
      image3={ski2 } 
      title="2BHK house in shimala" 
      price ="65,000"/>
    </div>
  )
}

export default Poolhouse
