import React from 'react'
import Home from './pages/Home'
import { BrowserRouter,Routes,Route } from "react-router-dom";
import About from './pages/About';
import Contact from './pages/Contact';
import Product from './pages/Product';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Shop from './pages/Shop';
import NotFound from './pages/NotFound';

const App = () => {
  return (
    <>

<BrowserRouter>
<Navbar/>
<Routes>

<Route path='/' element={<Home/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/contact' element={<Contact/>}/>
<Route path='/product' element={<Product/>}/>
<Route path='/shop' element={<Shop/>}/>

 <Route path="*" element={<NotFound/>} />

</Routes>
<Footer/>

</BrowserRouter>

    
  
    
    </>
  )
}

export default App