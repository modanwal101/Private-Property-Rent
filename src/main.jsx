import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Login from './Component/Login/Login.jsx'
import Signup from './Component/Signup/Signup.jsx'
import Home from './Component/Home/Home.jsx' 
import Houses from './Component/Houses/Houses.jsx'
import Room from './Component/Room/Room.jsx'
import Formhouse from './Component/Formhouse/Formhouse.jsx'
import Poolhouse from './Component/Poolhuse/Poolhouse.jsx'
import Tenttree from './Component/Tenttree/Tenttree.jsx'
import Cabins from './Component/Cabins/Cabins.jsx'
import Shop from './Component/Shop/Shop.jsx'
  import ForestHouse from './Component/ForestHouse/ForestHouse.jsx'
import Listing from './Component/Listing/Listing.jsx'
import Usercontext from './Context/Usercontext.jsx'
import Contactus from './Component/Contactus/Contactus.jsx'
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App/>}>
      <Route index element={<Home/>} /> 
      <Route path='login' element={<Login/>} />
      <Route path='signup' element={<Signup/>} />
      <Route path='houses' element={<Houses/>} />
      <Route path='room' element={<Room/>} />
      <Route path='Formhouse' element={<Formhouse/>} />
      <Route path='Poolhouse' element={<Poolhouse/>} />
      <Route path='Tenttree' element={<Tenttree/>} /> 
      <Route path='Cabins' element={<Cabins/>} /> 
      <Route path='Shop' element={<Shop/>} /> 
      <Route path='ForestHouse' element={<ForestHouse/>} />
      <Route path='listing' element={<Listing/>} />
      <Route path='Contactus' element={<Contactus/>}/>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Usercontext>
    <RouterProvider router={router} />
    </Usercontext>
  </StrictMode>,
)
