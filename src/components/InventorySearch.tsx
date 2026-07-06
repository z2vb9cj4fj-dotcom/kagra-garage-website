"use client";

import { useMemo, useState } from "react";
import type { Vehicle } from "@/types/vehicle";

interface InventorySearchProps {
  vehicles: Vehicle[];
  onFilter: (filtered: Vehicle[]) => void;
}

export default function InventorySearch({ vehicles, onFilter }: InventorySearchProps) {
  const [manufacturer, setManufacturer] = useState("");
  const [model, setModel] = useState("");
  const [displacement, setDisplacement] = useState("");
  const [year, setYear] = useState("");
  const [priceMax, setPriceMax] = useState("");

  const manufacturers = useMemo(
    () =>
      Array.from(
        new Set(vehicles.map((vehicle) => vehicle.manufacturer).filter(Boolean))
      ).sort(),
    [vehicles]
  );

  function applyFilters() {
    const filtered = vehicles.filter((vehicle) => {
      if (manufacturer && vehicle.manufacturer !== manufacturer) return false;
      if (model && !vehicle.model.toLowerCase().includes(model.toLowerCase())) {
        return false;
      }
      if (year && String(vehicle.year) !== year) return false;
      if (displacement && String(vehicle.displacement) !== displacement) return false;
      if (priceMax) {
        const max = Number(priceMax);
        if (
          !Number.isNaN(max) &&
          vehicle.price > 0 &&
          vehicle.price > max
        ) {
          return false;
        }
      }
      return true;
    });
    onFilter(filtered);
  }

  function resetFilters() {
    setManufacturer("");
    setModel("");
    setDisplacement("");
    setYear("");
    setPriceMax("");
    onFilter(vehicles);
  }

  return (
    <div className="mb-10 p-6 border border-white/5 bg-[#111111]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-white/40 mb-2">メーカー</label>
          <select
            value={manufacturer}
            onChange={(e) => setManufacturer(e.target.value)}
            className="w-full bg-[#0A0A0A] border border-white/10 px-3 py-2 text-white focus:border-[#C9A227] focus:outline-none"
          >
            <option value="">すべて</option>
            {manufacturers.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-white/40 mb-2">車名</label>
          <input
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full bg-[#0A0A0A] border border-white/10 px-3 py-2 text-white focus:border-[#C9A227] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-white/40 mb-2">排気量</label>
          <input
            type="text"
            value={displacement}
            onChange={(e) => setDisplacement(e.target.value)}
            placeholder="例: 903"
            className="w-full bg-[#0A0A0A] border border-white/10 px-3 py-2 text-white focus:border-[#C9A227] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-white/40 mb-2">年式</label>
          <input
            type="text"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="例: 1974"
            className="w-full bg-[#0A0A0A] border border-white/10 px-3 py-2 text-white focus:border-[#C9A227] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-white/40 mb-2">価格（上限）</label>
          <input
            type="number"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            placeholder="例: 1000000"
            className="w-full bg-[#0A0A0A] border border-white/10 px-3 py-2 text-white focus:border-[#C9A227] focus:outline-none"
          />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={applyFilters}
          className="px-6 py-2 bg-[#C9A227] text-[#0A0A0A] font-en text-sm tracking-wider uppercase btn-hover"
        >
          検索
        </button>
        <button
          type="button"
          onClick={resetFilters}
          className="px-6 py-2 border border-white/10 text-white/60 font-en text-sm tracking-wider uppercase btn-hover"
        >
          リセット
        </button>
      </div>
    </div>
  );
}
