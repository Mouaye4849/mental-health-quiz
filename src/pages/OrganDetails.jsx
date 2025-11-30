import React from "react";
import { useParams, Link } from "react-router-dom";
import { organs } from "../data/organs";

export default function OrganDetails() {
    const { id } = useParams();
    const organ = organs.find((item) => item.id === id);

    if (!organ) {
        return <h1 className="p-6">Organ not found </h1>;
    }

    return (
        <div className="p-6 min-h-screen bg-blue-50">
            <Link
                to="/menu"
                className="text-blue-700 underline mb-4 inline-block"
            >
                ← Retour
            </Link>

            <h1 className="text-3xl font-bold mb-4">{organ.name}</h1>

            <img
                src={organ.image || "/placeholder.png"}
                alt={organ.name}
                className="w-48 h-48 object-cover rounded-lg mb-4"
            />

            <p className="text-lg text-slate-700 mb-4">{organ.description}</p>

            {organ.podcast && (
                <audio
                    controls
                    preload="metadata"
                    autoPlay={false}
                    className="mt-6 w-full max-w-md"
                >
                    <source src={organ.podcast} type="audio/mp3" />
                    Votre navigateur ne supporte pas l’audio.
                </audio>
            )}
            <div className="p-4 bg-white rounded-lg shadow mt-4">
                <h2 className="font-bold text-xl">Parallèle avec l’océan 🌊</h2>
                <p className="text-slate-600 mt-2">{organ.ocean}</p>
            </div>
        </div>
    );
}