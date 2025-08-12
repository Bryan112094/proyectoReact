import { useState } from "react"

const FormTask = ({addTask}) => {
    const [newTask, setNewTask] = useState("")

    const handleTask = () => {
        if(!newTask.trim()) return
        addTask(newTask);
        setNewTask("")
    }

    return (
        <div className="flex gap-2 mb-3">
            <input 
            type="text"
            placeholder='Ingrese tarea'
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="flex-1 p-2 border rounded focus:outline-none focus:ring focus:ring-blue-300"
            />
            <button
            onClick={() => handleTask()}
            className="px-4 py-2 bg-indigo-700 text-white rounded hover:bg-indigo-400 cursor-pointer"
            >
            Registrar
            </button>
        </div>
    )
}

export default FormTask