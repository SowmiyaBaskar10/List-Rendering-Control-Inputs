import React, { useState } from 'react'
import styled from 'styled-components'

const Button = styled.button `
width:150px; 
height:50px;
background-color:green`

const CounterApp = () => {

    //let count = 0 

   let [count, setCount] = useState(0)

   //console.log(useState(0))

    // passing function inside usestate//
    let [sample, setSample] = useState( ()=> {return returnstate()})
    //

    //IF Else //
    let message;
    let remaningmsg = 10 - count;
    //

    // Switch case//
    let [data , setData] = useState("Loading")
    //


    function returnstate ()
    {
      return 100
    }

    function funIncrease()
    {

        //To know the previous value use anonym function// 
          setCount( (prevCount)=>{ return prevCount+1})
          setCount( (prevCount)=>{ return prevCount+1})
          setCount( (prevCount)=>{ return prevCount+1})

            //setCount( count+1) // value increased by 1 in ui 
            //count+=1
           // console.log(count)
    }
    function funDecrease()
    {
          setCount( (prevCount)=> { return prevCount-1})
          setCount( (prevCount)=> { return prevCount-1})
          setCount( (prevCount)=> { return prevCount-1})

            //setCount( count-1)
            //count -=1
            //console.log(count)
    }

    function handleIncrease()
    {
      setCount( count+1)
      setCount( count+1)
      setCount( count+1)
    }

    // IF ELSE CONDITION //
    if( count < 10)
    {
      message  = (
        <div>
            <h3> You clicked {count} times</h3>
            <p>Still {remaningmsg} more times to reach the 10% discount</p>
        </div>
      )
    }
    else if ( count === 10)
    {
      message  = (
        <div>
            <h3> You clicked {count} times</h3>
            <p>You unlocked a 10% discount</p>
        </div>
      )
    }
    else if ( count < 20)
    {
      message  = (
        <div>
            <h3> You clicked {count} times</h3>
            <p>You are the on the way to get discount. Keep clicking</p>
        </div>
      )
    }
    else{
       message  = (
        <div>
            <h3> You clicked {count} times</h3>
            <p>You are Master</p>
        </div>
      )
    }

    //SWITCH CASE EXAMPLE , OR COMPONENT INSIDE THE COMPONENT EXAMPLE//
    let displaycontent = () =>
    {
       switch (data){
        case "Loading" :  return <FunLoading/>;
        break;
        case "Success" :  return <funSuccess/>;
        break;
        case "Error" :  return <funError/>;
        break;

       }
    }

  return (

    // COUNTER APP //
   /* <div>
        <h1>Counter Applicaion - {count} - {sample}</h1>
        <button onClick={funIncrease}>Increase</button>
        <button onClick={funDecrease}>Decrease</button>
    </div>*/

    // CONDITIONAL RENDERING//
    <div>
     <h1> Click to Unlock rewards👍 {count}</h1>
     <Button onClick={handleIncrease}>Click Me !</Button>
     {message}

     {displaycontent()}

    { /* count >= 10 ? (
      <p> You Unlocked 10% discount</p> 
    ): (
     <p> Click 10 times to unlock rewards</p>
    )}

    {
      count >= 20 && <p> You r a master</p>
    */}


    </div>
  )
}

export default CounterApp


function FunLoading()
{
  return "Loading ..."
}
function FunSuccess()
{
  return "success 😊"
}
function FunError()
{
  return "Error😒"
}