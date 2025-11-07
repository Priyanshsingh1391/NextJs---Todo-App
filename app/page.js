'use client'

import Todo from "@/components/Todo";
import axios from "axios";
import { useEffect, useState } from "react";
import { ToastContainer,toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';



export default function Home() {

  const [formData, setFormData] = useState({
    title: "",
    description:""
  })

  const [todoData,setTodoData] = useState([])

  const fetchTodos = async()=>{

    const response = await axios.get('/api')
    setTodoData(response.data.todos)

  }

  const deleteTodo = async(id)=>{
    const response = await axios.delete('/api',{
      params:{
        mongoId: id

      }
    })
    toast.success(response.data.msg)
    await fetchTodos();
  }

  const completeTodo = async(id)=>{
    const response = await axios.put('/api',{},{
      params:{
        mongoId: id
      }
    })
    toast.success(response.data.msg)
    await fetchTodos();
  }

  useEffect(()=>{
    fetchTodos();
  },[])

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData(form=>({...form, [name]:value}))
    console.log(formData)
  }

  const onSubmitHandle  =async (e)=>{
    e.preventDefault();
    try {
      const res = await axios.post('/api',formData)

      toast.success(res.data.msg)
      setFormData({
        title: "",
        description:""
      })
      await fetchTodos();
    } catch (error) {
      toast.error("Failed to add todo")
    }

  }

  return (
    <>
    <ToastContainer theme="dark"/>
      <form onSubmit={onSubmitHandle} className="flex items-start flex-col gap-2 w-[80%] max-w-[600px] mt-24 px-2 mx-auto">
        <input name="title" value={formData.title} onChange={onChangeHandler}
          type="text"
          placeholder="Add your todo"
          className="w-full border-2 border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea name="description" value={formData.description} onChange={onChangeHandler}
          placeholder="Description"
          className="w-full border-2 border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
        >
          Add Todo
        </button>
      </form>

      <div className="relative overflow-x-auto mt-24 w-[60%] mx-auto">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">
               Id
              </th>
              <th scope="col" className="px-6 py-3">
              Title
              </th>
              <th scope="col" className="px-6 py-3">
                description
              </th>
              <th scope="col" className="px-6 py-3">
                status
              </th>
               <th scope="col" className="px-6 py-3">
                action
              </th>
            </tr>
          </thead>
          <tbody>
          {todoData.map((item,index)=>{
            return <Todo key={index} id={index} title={item.title} description={item.description} isCompleted={item.isCompleted} mongoId = {item._id} deleteTodo={deleteTodo} completeTodo={completeTodo}/>
          })}
            
            
          </tbody>
        </table>
      </div>
    </>
  );
}
