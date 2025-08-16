import { useState } from "react"
import AddTodoForm from "./AddTodoForm"
import TodoList from "./TodoList"


function TodoContainer() {
    

         const[activityarr,setActivityarr]=useState([
    {
        id:1,
        activity:"Go for a walk"
    },
     {
        id:2,
        activity:"Have Breakfast"
    }
  ])
  return (
        <div>
            <div className="flex gap-5 flex-wrap">

               <AddTodoForm activityarr={activityarr} setActivityarr={setActivityarr}/>

                <TodoList activityarr={activityarr} setActivityarr={setActivityarr} />
            </div>
        </div>
    )
}

export default TodoContainer