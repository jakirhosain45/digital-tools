
import './App.css'
import Navber from './component/Navber'
import Banner from "./component/Banner"
import Rating from './component/Rating'
import AllCarts from './component/AllCarts'
import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import Getsteps from './component/Getsteps'
import Transparent from './component/Transparent'
import Transform from './component/Transform'
import Footer from './component/Footer'


function App() {
  const [carts, setcarts] = useState([])

  return (
    
      <div className='overflow-x-hidden'>
        <Navber carts={carts}/>
      <Banner/>
      <Rating/>
      <AllCarts carts={carts} setcarts={setcarts}/>
      <Getsteps/>
      <Transparent/>
      <Transform/>
      <Footer/>
      <Toaster></Toaster>
      </div>
    
  )
}

export default App
