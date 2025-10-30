import React from 'react'
import Navbar from '../Components/Navbar'
import HeroBanner from '../Components/Herobanner'
import Categories from '../Components/Category'

const Homepage = () => {
  return (
    <div /*className='container h-screen'*/>
      <Navbar/>
      <HeroBanner/>
      <Categories/>
    </div>
  )
}

export default Homepage
