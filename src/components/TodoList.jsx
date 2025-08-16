import { useState } from "react"
import TodoItem from "./TodoItem"

function TodoList(props) {
    const activityarr = props.activityarr
    const setActivityarr=props.setActivityarr
 



    return (
        <div className="bg-[#BDB4EA] border rounded-md p-2 flex-grow">
            <h1 className="text-2xl font-medium">Today's Activity</h1>

            {activityarr.length===0?<p>You haven't added anything yet</p>:""}
            
            {
                activityarr.map(function(item,index){
                    return <TodoItem id={item.id} activity={item.activity} index={index} activityarr={activityarr} setActivityarr={setActivityarr}/>
                })
            }
        </div>
    )
}

export default TodoList