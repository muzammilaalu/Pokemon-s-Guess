import React, { useContext, useState } from 'react'
import PokeContext from '../context/PokeContext'

const Form = () => {
    const { pokemon, dispatch, score, chances } = useContext(PokeContext)

    const [selected, setSelected] = useState("")
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [isCorrect, setIsCorrect] = useState(null)

    const handleSubmit = (e) => {
        e.preventDefault()

        let correct = false
        if (selected === pokemon.name) {
            dispatch({ type: "INCREASE_SCORE" })
            dispatch({ type: "TOGGLE_VISIBILITY" })
            correct = true
        } else {
            dispatch({ type: "DECREASE_LIFE" })
        }

        setIsCorrect(correct)
        setIsSubmitted(true)

        setTimeout(() => {
            setSelected("")
            setIsSubmitted(false)
            setIsCorrect(null)
        }, 1000)
    }

    if (score === 1000 || chances === 0) {
        return (
            <div className="border border-gray-300 rounded-md p-4 flex items-center justify-center">
                <button
                    onClick={() => window.location.href = "/"}
                    className='my-2 rounded-md bg-emerald-500 hover:bg-emerald-600 cursor-pointer w-full py-2 text-white font-bold'
                >
                    Play Again
                </button>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="my-4 border border-gray-300 rounded-md p-4">
            <h2 className="text-center font-bold mb-4">Choose the correct Pokémon</h2>

            <div className="grid grid-cols-2 gap-3">
                {pokemon?.options?.map((option, index) => {
                    let optionClass = "bg-gray-100 hover:bg-gray-200"

                    if (isSubmitted) {
                        if (option === pokemon.name && option === selected) {
                            optionClass = "bg-green-500 text-white"
                        } else if (option === selected && !isCorrect) {
                            optionClass = "bg-red-500 text-white"
                        }
                    } else if (selected === option) {
                        optionClass = "bg-blue-500 text-white"
                    }

                    return (
                        <label
                            key={index}
                            className={`cursor-pointer border rounded-md py-2 px-4 text-center font-semibold transition-colors duration-300 ${optionClass}`}
                        >
                            <input
                                type="radio"
                                name="pokemon"
                                value={option}
                                checked={selected === option}
                                onChange={(e) => setSelected(e.target.value)}
                                className="hidden"
                            />
                            {option}
                        </label>
                    )
                })}
            </div>

            <button
                type="submit"
                disabled={!selected}
                className={`my-4 rounded-md w-full py-2 font-bold
            ${selected ? "bg-blue-500 hover:bg-blue-600 text-white cursor-pointer" : "bg-gray-400 text-gray-200 cursor-not-allowed"}`}
            >
                Submit Answer
            </button>
        </form>
    )
}

export default Form
