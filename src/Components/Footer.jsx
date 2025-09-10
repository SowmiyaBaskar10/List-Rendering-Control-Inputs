// Using class component
import React from "react";
import { UserContext } from "../App";

class Footer extends React.Component{
    render()
    {


// CONTEXTAPI USING CONSUMER
let date = new Date()
        return(
            <footer>
                <h2>Footer</h2>
                
                <UserContext.Consumer>    
                    {
                      
                      ( {user} )=>{
                        return(

                            <h3>{ user.uName} - { date.getFullYear()} </h3>
                        )  
                      }
                    }
                </UserContext.Consumer>
            </footer>
        )
                
    }
} 

export default Footer