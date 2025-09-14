import React from 'react'
import Navbar from './components/Navbar'
import Scoreboard from './components/Scoreboard'
import Card from './components/Card'
import Form from './components/Form'
import { PokeProvider } from './context/PokeContext'

const App = () => {
  return (
    <PokeProvider>
      <Navbar />
      <div className="p-8 ">
        <h1 className="text-center font-bold text-2xl mt-2 mb-6">Who's That Pokemon?</h1>
        <Scoreboard />
        <div className="mb-4 w-full flex items-center justify-center">
          <Card/>
        </div>
        <Form />
      </div>
    </PokeProvider>
  )
}

export default App ;
