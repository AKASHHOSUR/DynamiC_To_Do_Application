import React from 'react'
import "./TaskForm.css";
import Tag from './Tag';
import { useState } from 'react';


function TaskForm({ setTasks }) {
  const [taskData, setTaskData] = useState({
    task: "",
    status: "todo",
    tags: []
  });

  const checkTag = (tag) => {
    return taskData.tags.some((item) => item === tag);
  }

  const selectTag = (tag) => {
    if(taskData.tags.some((item) => item === tag)){
      const filterTags = taskData.tags.filter((item) => item !== tag)
      setTaskData((prev) => {
        return {...prev, tags: filterTags}
      });
    } else {
      setTaskData((prev) => {
        return {...prev, tags: [...prev.tags, tag]}
      })
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(taskData);
    setTasks((prev) => {
      return [...prev, taskData];
    });
    setTaskData({
      task: "",
      status: "todo",
      tags: []
    });
  }

  const handleChange = (e) => {
    const {name, value} = e.target;
    setTaskData ((prev) => {
      return { ...prev, [name]: value };
    })
  }
  // const [task, setTask] = useState("");
  
  // const [status, setStatus] = useState("todo");

  // const handleTaskChange = (e) => {
  //   setTask(e.target.value);
  // }

  // const handleStatusChange = (e) => {
  //   setStatus(e.target.value);
  // }
  // console.log(task, status);
  return (
    <div>
      <header className='app_header'>
      <form onSubmit={handleSubmit}>
        <input type='text' name='task'value={taskData.task} className='task_input' onChange={handleChange} placeholder='Enter your Task'/>
        <div className='task_form_bottom_line'>
          <div>
            <Tag tagName="HTML" selectTag={selectTag} selected={checkTag("HTML")}/>
            <Tag tagName="CSS" selectTag={selectTag} selected={checkTag("CSS")}/>
            <Tag tagName="JAVASCRIPT" selectTag={selectTag} selected={checkTag("JAVASCRIPT")}/>
            <Tag tagName="REACT" selectTag={selectTag} selected={checkTag("REACT")}/>
          </div>
          <div>
            <select name='status' value={taskData.status} className='task_status' onChange={handleChange}>
                <option value="todo">To Do</option>
                <option value="doing">DOING</option>
                <option value="done">DONE</option>
            </select>
            <button type='sumbit' className='task_submit' >+ Add Task</button>
          </div>
        </div>
      </form>
      </header>
      
    </div>
  )
}

export default TaskForm
