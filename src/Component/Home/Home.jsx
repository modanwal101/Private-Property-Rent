import React, { useContext } from 'react'
import "./Home.css"
import { dataContext } from '../../Context/Usercontext'
import Card from '../Card/Card' 

// images...
import house from "../../assets/house.jpg"
import house1 from "../../assets/housekichen.jpg"
import house2 from "../../assets/houseliving.jpg"

import formhouse from "../../assets/farmhouse2.jpg"
import formhouse1 from "../../assets/farmhouse1.jpg"
import formhouse2 from "../../assets/farmhouse.jpg"

import mountain from "../../assets/mountain.avif"
import mountain1 from "../../assets/mountain1.avif"
import mountain2 from "../../assets/mountain2.avif"

import huthouse from "../../assets/huthouse.jpg"
import huthouse1 from "../../assets/huthouse1.jpg"
import huthouse2 from "../../assets/huthouse2.jpg"

import hut from "../../assets/hut1.avif"
import hut1 from "../../assets/hut2.avif"
import hut2 from "../../assets/hut3.avif"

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


function Home() {
  // ✅ correct destructuring from context
  const {
    title,
    setTitle,
    addListing,
    setaddListing,
    addImage1,
    setaddimage1,
    addImage2,
    setaddimage2,
    addImage3,
    setaddimage3,
    price,
    setprice
  } = useContext(dataContext)

  return (
    <div id='home'>
      <Card image1={house} image2={house1} image3={house2} title="3BHK villa in jhansi" price="40,000" />
      <Card image1={formhouse} image2={formhouse1} image3={formhouse2} title="1BHK farmhouse" price="60,000" />
      <Card image1={mountain} image2={mountain1} image3={mountain2} title="1BHK house in Manali" price="50,000" />
      <Card image1={huthouse} image2={huthouse1} image3={huthouse2} title="1BHK Hut house in Kasol" price="70,000" />
      <Card image1={villa} image2={villa1} image3={villa2} title="1BHK house in Goa" price="45,000" />
      <Card image1={village} image2={village1} image3={village2} title="2BHK house in Varanasi" price="35,000" />
      <Card image1={pool} image2={pool1} image3={pool2} title="1BHK house in Bangalore" price="40,000" />
      <Card image1={room} image2={room1} image3={room2} title="1BHK house in Mumbai" price="85,000" />
      <Card image1={ski} image2={ski1} image3={ski2} title="2BHK house in Shimla" price="65,000" />
      <Card image1={hut} image2={hut1} image3={hut2} title="2BHK house in Jaipur" price="35,000" />

      {/* ✅ dynamically render added listing from context */}
      {addListing && (
        <Card
          image1={URL.createObjectURL(addImage1)}
          image2={URL.createObjectURL(addImage2)}
          image3={URL.createObjectURL(addImage3)}
          title={title}
          price={price}
        />
      )}
    </div>
  )
}

export default Home
