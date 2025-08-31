import React from 'react'
import "./Formhouse.css"
import Card from '../Card/Card' 
import house from "../../assets/house.jpg"
import house1 from "../../assets/housekichen.jpg"
import house2 from "../../assets/houseliving.jpg"
import formhouse from "../../assets/farmhouse2.jpg"
import formhouse1 from "../../assets/farmhouse1.jpg"
import formhouse2 from "../../assets/farmhouse.jpg"
function Formhouse() {
  return (
    <div id='formhouse'>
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


    </div>
  )
}

export default Formhouse;
