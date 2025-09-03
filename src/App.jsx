import {Fragment} from "react"
import Header from "./Components/Header"
import Footer from "./Components/Footer"
import Content  from "./Components/Content"

//let author = "sowmiya"

function App() {
   return (
   /* <Fragment>
   
      <h1>React Jsx</h1>
      <label htmlFor="user"></label>
      <input type = "text" id="user"></input>
      <p>{author}</p>
      <h2 style= {{backgroundColor : "red" , color: "white"}}>Welcome to my page</h2>

    </Fragment>   */  


    <div className="App">
      <Header/>
      <Content/>
      <Footer/>
   </div>

  )
}

export default App
