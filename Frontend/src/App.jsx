import React from 'react'
import './App.css'
 import {Toaster} from "react-hot-toast";
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Homepage from './Pages/Homepage'
// import Menswear from './Pages/Menswear';
import ProductPage from './Pages/ProductPage.jsx';
import Cartpage from './Pages/Cartpage';
import Login from './Pages/Login';
import Register from './Pages/Register';
import ProductDetails from './Pages/ProductDetails.jsx' ;


const App = () => {
  return ( <BrowserRouter>
      <Routes>
        <Route path = "/" element={<Homepage/>}/>
        <Route path = "/product" element={<ProductPage/>}/>
        <Route path = "/cart" element={<Cartpage/>}/>
         <Route path="/login" element={<Login />} />
         <Route path="/register" element={<Register />} />
         <Route path="/productDetails/:id" element={<ProductDetails />} />

      </Routes>
      <Toaster/>
    </BrowserRouter>
  )
}


export default App
