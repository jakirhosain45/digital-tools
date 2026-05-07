
import './App.css'
import Navber from './component/Navber'
import Banner from "./component/Banner"
import Rating from './component/Rating'
import AllCarts from './component/AllCarts'
import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import Getsteps from './component/Getsteps'


function App() {
  const [carts, setcarts] = useState([])

  return (
    <>
      <Navber carts={carts}/>
      <Banner/>
      <Rating/>
      <AllCarts carts={carts} setcarts={setcarts}/>
      <Getsteps/>
      <Toaster></Toaster>
    </>
  )
}

export default App
