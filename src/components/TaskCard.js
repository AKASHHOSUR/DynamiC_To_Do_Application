import React from 'react';
import './TaskCard.css';
import Tag from './Tag';
import deleteIcon from '../assets/delete.png';

const TaskCard = ({ title, tags, handleDelete, index, setActiveCard, selectTag }) => {
  return (
    <article
      className='task_card'
      draggable
      onDragStart={() => setActiveCard(index)}
      onDragEnd={() => setActiveCard(null)}
    >
      <p className='task_text'>{title}</p>
      <div className='task_card_bottom_line'>
        <div className='task_card_tags'>
          {tags.map((tag, index) => (
            <Tag key={index} tagName={tag} selected selectTag={selectTag}/>
          ))}
        </div>
        
        <div className='task_delete' onClick={() => handleDelete(index)}>
          <img src={deleteIcon} className='delete_icon' alt='delete icon' />
        </div>
      </div>
    </article>
  );
};

export default TaskCard;