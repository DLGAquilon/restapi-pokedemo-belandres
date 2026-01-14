"use client";
import { useState } from "react";
import { TYPE_COLORS } from "./PokemonTypes";

export default function PokemonCard({ pokemon }) {
  const [showStats, setShowStats] = useState(false);

  const getBarColor = (val) => {
    if (val < 50) return "bg-red-500";
    if (val < 90) return "bg-yellow-500";
    return "bg-green-500";
  };
  return (
    <div className="border rounded shadow-md p-4 bg-white hover:-translate-y-2 hover:shadow-xl transition-all duration-300 ease-in-out cursor-pointer">
      <img src={pokemon.sprites.front_default} className="h-24 mx-auto" />

      <h3 className="text-lg font-semibold text-center capitalize">
        {pokemon.name}
      </h3>

      <div className="flex gap-2 justify-center">
        {pokemon.types.map((t) => (
          <span
            key={t.type.name}
            style={{
              backgroundColor: TYPE_COLORS[t.type.name] || "#777",
            }}
            className="px-3 py-1 rounded-full text-white text-xs font-pokemon font-bold uppercase"
          >
            {t.type.name}
          </span>
        ))}
      </div>

      <button
        onClick={() => setShowStats(!showStats)}
        className="mt-2 px-3 py-1 bg-blue-600 hover:bg-blue-800 border-2 border-white text-white rounded w-full font-subtext transition-colors duration-200 shadow-sm"
      >
        {showStats ? "Hide Stats" : "Show Stats"}
      </button>

      {showStats && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200 animate-in fade-in slide-in-from-top-2">
          {pokemon.stats.map((s) => (
            <div key={s.stat.name} className="mb-2 last:mb-0">
              <div className="flex justify-between text-[10px] uppercase font-subtext font-bold text-gray-600 mb-1">
                <span>{s.stat.name.replace("special-", "sp. ")}</span>
                <span>{s.base_stat}</span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full ${getBarColor(s.base_stat)} transition-all duration-500`} 
                  style={{ width: `${Math.min((s.base_stat / 150) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
