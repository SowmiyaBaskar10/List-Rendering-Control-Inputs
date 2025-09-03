
//ES7 function component
//import React from 'react'

/*const Content = () => {
  return (
    <div>Content</div>
  )
}*/

//export default Content



/*import React from 'react'

export const Content = () => {
  return (
    <div>Content</div>
  )
}*/


//  ES7 class component
/*import React, { Component } from 'react'

let user = {id : 1 , compo: "class"}   
console.log(user.compo)
 // destructing
 let {id, compo} = user


export default class Content extends Component {
  render() {
    return (
      <div>Content</div>
    )
  }
}*/

import React from 'react'
import styled from 'styled-components'
import CounterApp from './CounterApp'

  //inline css
    let headingStyle = {
        backgroundColor : "red",
        color : "white",
        boxShadow : "10px 10px 5px Black"
    }

  // using styled component library 

    let Button  =  styled.button 
    `
        background-color: green;
        width : 100px;
        color : white;
        height: 50px
    `
    let NewButton = styled(Button)`
    
    background-color: grey;
    `
const Content = () => {
 
    let user = "Sowmiya"

    function onSave(e)
    {
        //console.log(e.target.innerText)
        //console.log("hello");
        user = "Kavitha"
        console.log(user);
    }
    function onCancel(event)
    {
         //console.log(event.target.innerText)
        //console.log("hello cancel");
         user = "Saran"
         console.log(user);
    }




  return (
   /*<main>
       <h2 style={headingStyle}>Main Content - {user}</h2>
        <Button onClick={onSave}>Save</Button>
        <NewButton onClick={(e)=> { onCancel (e)}}>Cancel</NewButton>
        <CounterApp/> 


   </main>*/

   <main>
       
<CounterApp/> 

   </main>
  )
}

export default Content


