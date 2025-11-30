import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { organs } from "../data/organs";

export default function Menu() {
    useEffect(() => {

        const cards = document.querySelectorAll(".menu-card");
        cards.forEach((card, i) => {

            setTimeout(() => {
                card.classList.add("show");
            }, i * 120);
        });

        return () => {
            cards.forEach(card => card.classList.remove("show"));
        };
    }, []);

    return (
        <main className="min-h-screen p-6 bg-ocean dark:bg-gray-900">
            <h1 className="text-3xl font-bold text-white mb-6">Choisis un organe</h1>

            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 max-w-4xl mx-auto">
                {organs.map((org) => (
                    <Link
                        key={org.id}
                        to={`/organ/${org.id}`}
                        className="menu-card bg-white/60 dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-white/20 hover:shadow-xl"
                        style={{ display: "block", textDecoration: "none" }}
                    >
                        <div className="flex items-center gap-4">
                            <img src={org.image} alt={org.name} className="w-12 h-12 object-cover rounded-md" />
                            <div>
                                <h2 className="font-semibold text-gray-900 dark:text-gray-200">{org.name}</h2>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{org.ocean}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </main>
    );
}