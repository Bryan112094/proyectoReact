import ItemTask from "./ItemTask"

const ListTasks = ({tasks, toggleTask, deleteTask}) => {
    return (
        <ul>
        {
            
          tasks.map(task => (
            <ItemTask
                key={task.id}
                task={task}
                toggleTask={toggleTask}
                deleteTask={deleteTask} 
            />
          ))
        }
      </ul>
    )
}

export default ListTasks