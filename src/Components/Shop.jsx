import React, { useState } from 'react'
import ProductItem from './ProductItem'

const Shop = () => {
let [product, setProduct] = useState( {
  name: "iphone" , 
  price: "1000", 
  description: "8GB RAM WITH STORAGE"
});

  return (
    <div>
      
      <h1>Hi! Welcome to My Shop</h1>
      <ProductItem product = {product}/>
      </div>
    
  )
}

export default Shop