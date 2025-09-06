import React, { useContext } from 'react'
//import PropTypes from 'prop-types'
import { UserContext } from '../App'


//PARENT COMPENENT TO GRAND CHILD  COMP SENDING DATA //
//PROP DRILLING EXAMPLE//

const ProductDetails = ({deepName, deepPrice, deepDesc}) => {   // PROPS DESTRUCTING


  let { user } = useContext( UserContext )
  console.log( user )
  return (
    <section>
       
        <h3>{deepName}</h3>
        <p> {deepPrice}</p>
        <p>{deepDesc}</p>
        <br></br>
        <article>
        <h4> UserName: {user.uName} </h4>
        <h4> Email: {user.email} </h4>
        </article>

    </section>
  )
}

export default ProductDetails

//TO ASSIGN DEFAULT VALUES  ONE OF THE METHOD 
//OTHERWISE ASSIGN DIRECTLY {deepName = "SAMSUNG"} LIKE IN JAVASCRIPT
/*ProductDetails.defaultProps = {

deepName : "SAMSUNG",
deepPrice: 2000,
deepDesc : "4GB STORAGE"
}*/

//to check String or int  
/*ProductDetails.PropTypes = {
deepName : PropTypes.String.isRequired,
deepPrice : PropTypes.number.isRequired,
}*/

