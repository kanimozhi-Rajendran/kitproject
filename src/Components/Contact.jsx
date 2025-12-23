import React from 'react'
import image from '../assets/image3.png'
const Contact = () => {
  return (
    <>
      <section>
        <div className='con1'>
            <h1>Contact Section</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, impedit enim. Soluta pariatur autem dignissimos nesciunt vel porro possimus debitis.</p>
            <button>Contact Query</button>
        </div>
        <div className='con2'>
            <img src={image} alt="" />
        </div>
      </section>
    </>
  )
}

export default Contact
