import React, { useContext, useEffect } from 'react'
import PokeContext from '../context/PokeContext'
import { fetchPokemon } from '../context/PokeService'

const Card = () => {
    const { pokemon, dispatch, visibility, score, chances } = useContext(PokeContext)

    const getPokemon = async () => {
        const data = await fetchPokemon()
        setTimeout(() => {
            dispatch({
                type: "GET_POKEMON",
                payload: data
            })
            dispatch({
                type: "TOGGLE_VISIBILITY"
            })
        }, 1000)
    }

    useEffect(() => {
        getPokemon()
    }, [score, chances])

    if (score === 1000) {
        return (
            <div className="border border-yellow-400 rounded-xl p-6 flex flex-col items-center justify-center bg-gradient-to-br from-yellow-100 to-yellow-300 shadow-lg animate-bounce">
                <h1 className="text-center font-extrabold text-green-600 text-4xl"> YOU WON THE GAME </h1>
                <img
                    src="https://media.tenor.com/rd9XJ6Iz6mYAAAAj/pikachu.gif"
                    alt="win"
                    className="h-40 mt-4"
                />
            </div>
        )
    }

    if (chances === 0) {
        return (
            <div className="border border-red-400 rounded-xl p-6 flex flex-col items-center justify-center bg-gradient-to-br from-red-100 to-red-300 shadow-lg animate-pulse">
                <h1 className="text-center font-extrabold text-red-600 text-4xl"> YOU LOSE THE GAME </h1>
                <img
                    src="https://media.tenor.com/9d4pAFzQfrIAAAAi/pokemon-pokeball.gif"
                    alt="lose"
                    className="h-40 mt-4"
                />
            </div>
        )
    }

    if (!pokemon) {
        return (
            <div className="border border-gray-300 rounded-xl p-6 flex items-center justify-center bg-white shadow-md">
                <img
                    className="h-52 animate-spin-slow"
                    src="https://i.pinimg.com/originals/bc/65/63/bc656300bed1f928413d44a097049c8f.gif"
                    alt="loading"
                />
            </div>
        )
    }

    return (
        <div className="border border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 shadow-lg">
            <img
                className={`h-52 transition-all duration-700 transform ${!visibility ? 'brightness-0 scale-90' : 'scale-100'
                    }`}
                src={pokemon?.imageURL}
                alt={pokemon?.name}
            />
            <p className="mt-4 font-bold text-lg text-gray-700">Who's that Pokémon? </p>
        </div>
    )
}

export default Card
