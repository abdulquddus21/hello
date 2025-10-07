import React from 'react'
import './App.css'
import qizi from './assets/qizi.png'
import Card from './components/card/card.jsx'
import Card2 from './components/card2/card2.jsx'
import bek from './assets/bek.png'
import xon from './assets/xon.png'
import oy from './assets/fake.png'
import kot from './assets/kot.png'
import nigga from "./assets/nigga.png"
import hello from "./assets/hello.png"
import mello from "./assets/mello.png"
import cars1 from "./assets/cars1.png"
import cars2 from "./assets/cars2.png"
import cars3 from "./assets/cars3.png"
import Cars from "./components/cars/cars.jsx"
function App() {
  return (
    <>
    <h1 style={{textAlign:"center", fontFamily:"Itim"}}>User Card</h1>

<div style={{display:"flex", flexWrap:"wrap", gap:"25px"}} className='bobo'>

  <Card 
  rasm={qizi}
  name={"Emily Johnson"}
  ish={"Product Manager"}
  desc={"Product Development"}
  />
  <Card 
  rasm={bek}
  name={"Arjun Patel"}
  ish={"Software Engineer"}
  desc={"Technology"}
  />
   <Card 
  rasm={xon}
  name={"Carlos Hernández"}
  ish={"UI Designer"}
  desc={"Design"}
  />
   <Card 
  rasm={oy}
  name={"Amina Idris"}
  ish={"UI Designer"}
  desc={"Design"}
  />
  <Card2
  rasm={kot}
  name={"Takumi Sato"}
  ish={"HR Specialist"}
  desc={"Human Resources"}
  />
   <Card2
  rasm={nigga}
  name={"Chen Wei"}
  ish={"Data Analyst"}
  desc={"Data Science"}
  />
   <Card2
  rasm={hello}
  name={"Emma Dubois"}
  ish={"Sales Manager"}
  desc={"Sales"}
  />
   <Card2
  rasm={mello}
  name={"Igor Sokolov"}
  ish={"Quality Assurance"}
  desc={"Quality Control"}
  />
</div>
<div>
      <h1 className="title">Info Card</h1>
      <div className="container">
        <Cars
          image={cars1}
          title="Unraveling the Mysteries of the Ocean"
          description="From the mesmerizing marine life that inhabits the coral reefs to the vast and uncharted depths that hold untold secrets..."
          buttonText="Read now"
        />
        <Cars
          image={cars2}
          title="Discovering the World of Mountains"
          description="In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains..."
          buttonText="Read now"
        />
        <Cars
          image={cars2}
          title="Discovering the World of Mountains"
          description="In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains..."
          buttonText="Read now"
        />
        
        <Cars
          image={cars3}
          title="Exploring the Secrets of the Forest"
          description="Step into the mesmerizing realm of the forest, a sanctuary of life teeming with a symphony of sounds, scents..."
          buttonText="Read now"
        />
      </div>
    </div>
    </>
  )
}

export default App