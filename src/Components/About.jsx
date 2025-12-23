import React from 'react'
import image from '../assets/image2.png'

const About = () => {
  return (
    <>
    <section>
<div className='ab1'>
      <h1>About Section</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus voluptatem atque voluptas nobis facilis dicta!</p>
      <button onClick={()=>navigate('/contact')}>contact us</button>
      </div>
      <div className='ab2'>
        <img src={image} alt="" />
      </div>
    </section>
    </>
  )
}

export default About
