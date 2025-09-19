import React from 'react'
import { useState } from 'react';
import './DropArea.css';

function DropArea(onDrop) {
    const[showDrop, setShowDrop] = useState(false)
  return (
    <section onDrop={() => {
        onDrop();
        setShowDrop(false);
    }} 
    onDragOver={(e) => e.preventDefault()}
    onDragEnter={() => setShowDrop(true)} onDragLeave={() => setShowDrop(false)} className={showDrop ? "drop_area" : "hide_drop"}>
        Drop Here
    </section>
  )
}

export default DropArea
