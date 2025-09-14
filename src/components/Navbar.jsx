import React from "react";

const Navbar = () => {
    return (
        <nav className="bg-gradient-to-r from-red-600 via-red-500 to-yellow-400 shadow-lg px-8 py-3 flex items-center justify-between">
            {/* Left side - Logo with Pokéball (SVG) */}
            <div className="flex items-center gap-2">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="white"
                    className="w-8 h-8 animate-spin-slow"
                >
                    <circle cx="12" cy="12" r="10" stroke="black" strokeWidth="2" fill="white" />
                    <path d="M2 12h20" stroke="black" strokeWidth="2" />
                    <circle cx="12" cy="12" r="3" fill="red" stroke="black" strokeWidth="2" />
                    <path
                        d="M2 12a10 10 0 0 1 20 0"
                        stroke="red"
                        strokeWidth="6"
                        fill="none"
                    />
                </svg>

                <h1 className="text-white font-extrabold text-2xl tracking-wider drop-shadow-md">
                    PokeGame
                </h1>
            </div>

            {/* Right side - Nav links */}
            <ul className="flex gap-6">
                <li className="text-white font-medium hover:text-yellow-200 transition duration-300 cursor-pointer">
                    Home
                </li>
                <li className="text-white font-medium hover:text-yellow-200 transition duration-300 cursor-pointer">
                    Pokédex
                </li>
                <li className="text-white font-medium hover:text-yellow-200 transition duration-300 cursor-pointer">
                    About
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;


