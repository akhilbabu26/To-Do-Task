import React,{useState} from 'react'

function ToDo() {

    const [tasks, setTask] = useState([])
    const [newTask, setNewTask] = useState("")

    function taskHandler(event){
        setNewTask(event.target.value)
    }

    const add = ()=>{
        setTask(()=>{
            return [...tasks, newTask]
            })
        setNewTask("")
    }

    const deleteTask = (y)=>{
       const newList = tasks.filter((_, index)=> index !== y)
       setTask(newList)
    }

    
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-2xl w-96 p-6">
            <h1 className="text-2xl font-bold text-center text-black-600 mb-6">
                To-Do List
            </h1>
            <div className="flex gap-2 mb-4">
                 <input 
                 type="text" 
                 value={newTask} 
                 onChange={taskHandler}
                 className="flex-1 border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"/>
                <button onClick={add} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
                    ADD
                </button>
            </div>
             <ol className="list-decimal list-inside space-y-2">
                {tasks.map((x, index)=> {
                    return <li key={index} className="flex justify-between items-center bg-blue-50 px-3 py-2 rounded-md shadow-sm">
                        {x}
                        <button onClick={()=> deleteTask(index)} className="text-sm text-red-500 hover:text-red-700 font-semibold">
                            Delete
                        </button>
                    </li>
                })}
            </ol>
           
        </div>
    </div>
  )
}

export default ToDo