import { useState } from 'react'
import Shop from './Shop'
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
  
const Content = () => {

  let [items , setItems ] = useState( [
    { id : 1, label : "Html & CSS" , checked : true} ,
    { id : 2 , label : "Javascript" , checked : true} , 
    { id : 3 , label : "React Js" , checked : false}
  ]);


  // setNewItem will be re rendering  //
  let[newItem, setNewItem] = useState( "" ) 

  
  //To change the add button name from ADD to UPDATE  in edit mode
  let [isEditing , setIsEditing] = useState ( false)

  //Handing checkbox checked / unchecked in react
  let handleChecked = (id) =>{
  let newListItems = items.map( (item)=>{ 
    return item.id === id ? {  ...item, checked : !item.checked } : item  } )
   setItems(newListItems) // Assigning

  }

  let handleUpdate= () => {
    setIsEditing(true)
  }

  
   
  return (
      <main>
        {/*<Shop/>*/}

        <div>
          <input type="text" 
          placeholder="Add New Item" 
          value= {newItem} 
          onChange ={  (e) => {setNewItem(e.target.value)} }></input>
           <button>{ isEditing ? "Save" : "Add" }</button>
        </div>

        <ul>
          {
            items.map( (item)=> {
              return(
                <li key = {item.id} className='clsItem'>
                   
                    <input type= "checkbox" 
                    checked = {item.checked} onChange={ ()=> handleChecked(item.id)}></input>
                    <label> {item.label } </label>

                  <FaRegEdit  role="button" tabIndex={0} onClick={ handleUpdate}/>
                  <FaRegTrashCan  role="button" tabIndex={0}/>
                </li>
              )
            } )
          }
        </ul>

   </main>
  )
}

export default Content


