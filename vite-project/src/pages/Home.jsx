import React from 'react'
import User from '../User'
import State from '../hooks/State'
import Form from '../hooks/Form'

const Home = () => {
  return (
    <div>
        <State/>
      <Form/>
      <User name="xyz"/>
    </div>
  )
}

export default Home