import React from "react";

export default function Podcast() {
    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
            <h1 className="text-3xl font-bold mb-6"> Podcasts - Corps & Océan</h1>


            <div className="bg-gray-800 p-4 rounded-lg shadow-lg w-full max-w-md mb-4">
                <h2 className="text-xl font-semibold mb-2">Battement du coeur </h2>
                <audio controls>
                    <source src="/podcast/coeur.mp3" type="audio/mp3" />
                </audio>
            </div>


            <div className="bg-gray-800 p-4 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-xl font-semibold mb-2">Respiration des poumons 🫁</h2>
                <audio controls>
                    <source src="/podcast/poumons.mp3" type="audio/mp3" />
                </audio>
            </div>
        </div>
    );
}