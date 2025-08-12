import { useEffect, useState } from 'react'
import axios from 'axios'
import FormTask from './components/FormTask'
import ListTasks from './components/ListTasks'
const URL_RUTA = "http://localhost:3000/tasks"

function App() {
  //const [newTask, setNewTask] = useState("")
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    axios.get(URL_RUTA)
    .then(response => {
      setTasks(response.data)
    })
  }, [])

  const addTask = (newTask) => {
    //if(!newTask.trim()) return
    axios.post(URL_RUTA, {title: newTask})
    .then(response => {
      setTasks([...tasks, response.data])
      //setNewTask("")
    })
    .catch(error => console.error(error))
  }

  const toggleTask = (id, complete) => {
    axios.put(`${URL_RUTA}/${id}`, {complete: !complete})
    .then(() => {
      setTasks(tasks.map(task => task.id==id ? {...task, complete: !complete} : task))
    })
    .catch(error => console.error(error))
  }

  const deleteTask = (id) => {
    axios.delete(`${URL_RUTA}/${id}`)
    .then(() => {
      setTasks(tasks.filter(task => task.id!=id))
    })
    .catch(error => console.error(error))
  }
  return (
    <>
      <div className='min-h-screen bg-gray-100 p-6'>
        <div className='max-w-md mx-auto bg-white p-4 rounded shadow-md'>
          <h1 className='text-2xl font-bold text-center text-blue-700 mb-4'>APP Lista de tareas</h1>
          <FormTask 
            addTask={addTask}
          />
          <h1 className='text-center'>{ (tasks.length == 0) ? 'Sin tareas registradas' : ''  }</h1>
          <ListTasks 
            tasks={tasks}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        </div>
      </div>
      { /*
      <div>
        <input 
          type="text"
          placeholder='Ingrese tarea'
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button
          onClick={() => addTask()}
        >
          Registrar
        </button>
      </div>
      <ul>
        {
          tasks.map(task => (
            <li key={task.id}>
              <div>
                <input 
                  type="checkbox"
                  checked={task.complete}
                  onChange={() => toggleTask(task.id, task.complete)}
                />
                <span>{task.title}</span>
              </div>
              <button
                onClick={() => deleteTask(task.id)}
              >
                Eliminar
              </button>
            </li>
          ))
        }
      </ul>
      */}
    </>
  )
}

export default App
