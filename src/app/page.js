import React from 'react'
import Project from './page/project/page'
import HomePage from './page/home/page'
import About from './page/about/page'
import Contact from './page/contact/page'

const Home = () => {
  return (
    <div>
      <HomePage/>
          
      <About/>
      <Project/>
  
      <Contact/>
    </div>
  )
}

export default Home
