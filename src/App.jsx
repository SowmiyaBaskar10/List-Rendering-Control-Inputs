import {createContext, Fragment, useState} from "react"
import Header from "./Components/Header"
import Footer from "./Components/Footer"
import Content  from "./Components/Content"

//let author = "sowmiya"
export let UserContext = createContext()
    console.log(UserContext)

function App() {

    //CONTEXT API

    let [user, setUser] = useState({uName :  "Sowmiya" , age : 32 , email : "abc@gmail.com"})
   

    //
   return (
   /* <Fragment>
   
      <h1>React Jsx</h1>
      <label htmlFor="user"></label>
      <input type = "text" id="user"></input>
      <p>{author}</p>
      <h2 style= {{backgroundColor : "red" , color: "white"}}>Welcome to my page</h2>

    </Fragment>   */ 
    /* USING COMPONENT PROVIDER */ 
    <UserContext.Provider value={{user}}>
    <div className="App">
      <Header/>
      <Content/>
      <Footer/>
   </div>
   </UserContext.Provider>

  )
}

export default App
