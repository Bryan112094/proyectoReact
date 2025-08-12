const ItemTask = ({task, toggleTask, deleteTask}) => {
    return (
        <li key={task.id}
            className="flex items-center justify-between p-2 border-b border-b-gray-500 hover:bg-gray-100"
        >
            <div className="flex items-center gap-2">
            <input 
                type="checkbox"
                checked={task.complete}
                onChange={() => toggleTask(task.id, task.complete)}
                className="w-4 h-4"
            />
            <span
                className={`${
                    task.complete ? 'line-through text-gray-500' : 'text-blue-800'
                }`}
            >{task.title}</span>
            </div>
            <button
            className="text-red-500 hover:text-red-700 bg-red-300 px-4 py-1 rounded cursor-pointer"
            onClick={() => deleteTask(task.id)}
            >
            Eliminar
            </button>
        </li>
    )
}

export default ItemTask