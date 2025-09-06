import React from 'react'
import ProductDetails from './ProductDetails'


// PASSING PARAMETERS AND RECEIVING THE VALUE HERE USING PROPS (product)//
const ProductItem = ({product}) => {

    // DESTRUCTING CONCEPT 
    //let {product} = props
    //console.log(product)
  return (
    <div>
        <h2> Displaying Product Items</h2>
      <section>
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <p>{product.description}</p>
        </section>

         <ProductDetails
         deepName  = {product.name}
         deepPrice = {product.price}
         deepDesc =  {product.description}         
         />
    </div>
  )
}

export default ProductItem