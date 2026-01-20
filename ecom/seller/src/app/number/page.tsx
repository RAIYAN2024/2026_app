"use client";

import { useEffect, useRef, useState } from "react";

const UNIT_PRICE = 20;

export default function InteractiveNumberInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [value, setValue] = useState(12);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(100);

  const [pressing, setPressing] = useState<null | number>(null); // 1 or -1 for up/down
  const timeoutRef = useRef<NodeJS.Timeout>();
  const intervalRef = useRef<NodeJS.Timer>();

  const percentage = ((value - min) / (max - min)) * 100;
  const totalPrice = (value * UNIT_PRICE).toFixed(2);
  const isMaxed = value >= max;
  const isMin = value <= min;

  // Change value function
  const changeValue = (delta: number) => {
    let newVal = value + delta;
    if (newVal < min) newVal = min;
    if (newVal > max) newVal = max;
    setValue(newVal);
  };

  // Handle press-and-hold
  useEffect(() => {
    if (pressing === null) return;
    changeValue(pressing); // Initial click

    timeoutRef.current = setTimeout(() => {
      intervalRef.current = setInterval(() => changeValue(pressing), 80);
    }, 400);

    return () => {
      clearTimeout(timeoutRef.current);
      clearInterval(intervalRef.current);
    };
  }, [pressing]);

  // Stop press
  const stopPress = () => {
    setPressing(null);
  };

  // Input handlers
  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = parseInt(e.target.value);
    if (isNaN(val)) {
      setValue(min);
    } else {
      if (val < min) val = min;
      if (val > max) val = max;
      setValue(val);
    }
  };

  const onBlur = () => {
    if (value < min) setValue(min);
    if (value > max) setValue(max);
  };

  return (
    <div className="w-full max-w-md p-8 bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_rgba(8,112,184,0.1)] border border-white/20">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
          Set Quantity
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Adjust the allocation units below.
        </p>
      </div>

      {/* Input Group */}
      <div className="relative">
        <label
          htmlFor="quantity"
          className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider ml-1"
        >
          Units
        </label>

        <div className="group relative flex items-center w-full">
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={value}
            min={min}
            max={max}
            step={1}
            onChange={onInputChange}
            onBlur={onBlur}
            ref={inputRef}
            className="peer w-full h-14 pl-5 pr-12 bg-slate-50 border border-slate-200 rounded-xl text-xl font-medium text-slate-800 placeholder-slate-400 outline-none transition-all duration-300
              focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 hover:border-slate-300 shadow-sm"
          />

          {/* Up/Down Buttons */}
          <div className="absolute right-1.5 top-1.5 bottom-1.5 w-8 flex flex-col gap-1 opacity-0 group-hover:opacity-100 peer-focus:opacity-100 transition-all duration-300 ease-out transform translate-x-2 group-hover:translate-x-0 peer-focus:translate-x-0">
            <button
              type="button"
              aria-label="Increase value"
              className={`control-btn flex-1 flex items-center justify-center bg-white hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-lg border border-slate-200 shadow-sm z-10 ${
                isMaxed ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onMouseDown={() => !isMaxed && setPressing(1)}
              onMouseUp={stopPress}
              onMouseLeave={stopPress}
              onTouchStart={(e) => {
                e.preventDefault();
                !isMaxed && setPressing(1);
              }}
              onTouchEnd={stopPress}
              disabled={isMaxed}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4"
              >
                <path
                  fillRule="evenodd"
                  d="M14.77 12.79a.75.75 0 01-1.06-.02L10 8.832 6.29 12.77a.75.75 0 11-1.08-1.04l4.25-4.5a.75.75 0 011.08 0l4.25 4.5a.75.75 0 01-.02 1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Decrease value"
              className={`control-btn flex-1 flex items-center justify-center bg-white hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-lg border border-slate-200 shadow-sm z-10 ${
                isMin ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onMouseDown={() => !isMin && setPressing(-1)}
              onMouseUp={stopPress}
              onMouseLeave={stopPress}
              onTouchStart={(e) => {
                e.preventDefault();
                !isMin && setPressing(-1);
              }}
              onTouchEnd={stopPress}
              disabled={isMin}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Helper & Progress */}
        <div className="flex justify-between items-center mt-2 px-1">
          <span
            className={`text-xs font-medium transition-colors duration-300 ${
              isMaxed ? "text-rose-500" : "text-slate-400"
            }`}
          >
            {isMaxed ? "Maximum limit reached" : `Min: ${min} — Max: ${max}`}
          </span>
          <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ease-out ${
                isMaxed ? "bg-rose-500" : "bg-indigo-500"
              }`}
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Total Price */}
      <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
        <span className="text-sm font-medium text-slate-500">
          Estimated Total
        </span>
        <span className="text-xl font-bold text-slate-900 tabular-nums">
          ${totalPrice}
        </span>
      </div>
    </div>
  );
}
