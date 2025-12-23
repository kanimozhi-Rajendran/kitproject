import React from 'react'
import image from '../assets/image1.png'
import { useNavigate } from 'react-router-dom'


const Home = () => {
    const navigate=useNavigate();

  return (
    <>
    <section>
      <div className='ho1'>
         <h1>Home Section</h1>
         <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quae consequatur nisi architecto non corporis! Aut!</p>
        <button onClick={()=>navigate('/about')}>Go to About</button>


      </div>
      <div className='ho2'>
        <img src={image} alt="" />

      </div>
      </section>
    </>
  )
}

export default Home
