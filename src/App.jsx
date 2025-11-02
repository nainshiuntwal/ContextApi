import React from 'react'
import ContextApi from './globelContext/ContextApi'
import Home from './Home'
import Products from './Products'
// import Cart from './Cart'


export default function App() {
  return (
    <div>
      <ContextApi>
        <Home/>
        <Products/>
        <Cart/>    
      </ContextApi>
    </div>
  )
}
