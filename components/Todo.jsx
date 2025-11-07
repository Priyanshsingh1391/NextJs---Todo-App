import React from 'react'

const Todo = ({id,title,description,mongoId,isCompleted,deleteTodo,completeTodo}) => {
  return (
    
       <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
              <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                {id+1}
              </th>
              <td className={`px-6 py-4 ${isCompleted?"line-through":""}`}>{title}</td>
              <td className="px-6 py-4">{description}</td>
              <td className="px-6 py-4">{isCompleted? "completed":"Pending"}</td>
              <td className="px-6 py-4 flex gap-1">
                <button onClick={()=>deleteTodo(mongoId)} className='py-2 px-4 bg-red-500 text-white cursor-pointer'>Delete</button>
               {isCompleted?"":<button onClick={()=> completeTodo(mongoId)} className='py-2 px-4 bg-green-500 text-white'>Done</button>} 
              </td>
            </tr>
    
  )
}

export default Todo
