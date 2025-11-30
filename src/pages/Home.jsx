import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";

export default function Home({ darkMode, setDarkMode }) {
    return (
        <div className={darkMode ? "dark" : ""}>
            <div className="bg-ocean dark:bg-gray-900 min-h-screen flex flex-col items-center justify-between relative overflow-hidden">


                <div className="absolute inset-0 bg-blue-900/40 dark:bg-black/60 backdrop-blur-sm"></div>


                <header className="relative w-full py-4 px-6 flex justify-between items-center fade-up">
                    <div className="flex items-center gap-3">
                        <img src={logo} alt="Logo" className="w-10 h-10 rounded-full shadow-md" />
                        <h1 className="text-2xl font-extrabold text-white drop-shadow-lg">
                            Corps & Océan
                        </h1>
                    </div>

                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="text-3xl text-white drop-shadow-lg"
                    >
                        {darkMode ? "☀" : "🌙"}
                    </button>
                </header>


                <main className="relative fade-up max-w-lg bg-white/30 dark:bg-black/40 
                                 backdrop-blur-md p-10 rounded-3xl shadow-xl text-center 
                                 border border-white/20 mx-4">
                    <h2 className="text-4xl font-bold text-white drop-shadow-xl dark:text-cyan-300">
                        Sauvons l'océan
                    </h2>

                    <p className="mt-5 text-white text-lg drop-shadow dark:text-gray-200 leading-relaxed">
                        La santé humaine est connectée à la santé de l’océan.
                        <br /> Explorons ensemble comment les organes ressemblent à la mer.
                    </p>

                    <Link
                        to="/menu"
                        className="mt-8 inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 
                                   rounded-xl font-semibold transition shadow-lg"
                    >
                        Commencer →
                    </Link>
                </main>


                <footer className="relative mb-4 text-white text-sm fade-up dark:text-gray-300">
                    Copyright © 2025 🌐 Corps & Océan
                </footer>
            </div>
        </div>
    );
}