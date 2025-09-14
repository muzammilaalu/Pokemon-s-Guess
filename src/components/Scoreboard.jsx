import { useContext } from "react"
import PokeBall from "../assets/pokeball.png"
import PokeContext from "../context/PokeContext"

const Scoreboard = () => {

    const { score, chances } = useContext(PokeContext)


    return (
        <div className='px-4 my-4 flex items-center justify-between'>
            <p className='font-bold text-gray-600'>Score : {score}</p>
            <div className="flex space-x-2">
                {
                    chances === 3 ? (
                        <>
                            <img className="h-6" src={PokeBall} alt="" />
                            <img className="h-6" src={PokeBall} alt="" />
                            <img className="h-6" src={PokeBall} alt="" />
                        </>
                    ) : chances === 2 ? (
                        <>
                            <img className="h-6" src={PokeBall} alt="" />
                            <img className="h-6" src={PokeBall} alt="" />
                        </>
                    ) : chances === 1 ? (<img className="h-6" src={PokeBall} alt="" />) : (
                        <></>
                    )
                }
            </div>
        </div>
    )
}

export default Scoreboard
