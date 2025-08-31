import React from 'react'
import "./Houses.css"

import house from "../../assets/house.jpg"
import house1 from "../../assets/housekichen.jpg"
import house2 from "../../assets/houseliving.jpg"

import hut from "../../assets/hut1.avif"
import hut1 from "../../assets/hut2.avif"
import hut2 from "../../assets/hut3.avif"

import villa from "../../assets/villa.jpg"
import villa1 from "../../assets/villa1.jpg"
import villa2 from "../../assets/villa3.jpg"

import village from "../../assets/village.avif"

import Card from "../Card/Card.jsx";

function Houses() {
  return (
    <div id='houses'>
       <Card image1={house} image2={house1} image3={house2}
             title="3BHK villa in Jhansi" price="40,000" />

       <Card image1={village} image2={village} image3={village}
             title="2BHK house in Varanasi" price="35,000" />

       <Card image1={villa} image2={villa1} image3={villa2}
             title="1BHK house in Goa" price="45,000" />

       <Card image1={hut} image2={hut1} image3={hut2}
             title="2BHK house in Jaipur" price="35,000" />
    </div>
  )
}

export default Houses
