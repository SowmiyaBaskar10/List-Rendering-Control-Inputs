import { useContext } from "react"
import { UserContext } from "../App"

function Header()
{

    let { user : { uName }} = useContext( UserContext)

  
  return (
      <header>
        <h1 style={{alignContent: "center"}}> To do list </h1>
        <p style= {
          {
            backgroundColor:"black ", 
            textAlign:"center", 
            width:"30px", 
            height:"30px" , 
            borderRadius: "50%"
          }
          }>{uName.slice(0,1)}</p>
      </header>
  )
}

export default Header