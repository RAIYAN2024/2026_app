"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useClickOutside } from "@mantine/hooks";
import { ChevronDown, Check } from "lucide-react";
import clsx from "clsx";

const options = ["Option 1", "Option 2", "Option 3"];

export default function SelectDropdown() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<string | null>(null);
  const ref = useClickOutside(() => setOpen(false));
  return (
    <div className="relative w-64" ref={ref}>
      {/* Trigger */}
      <button
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between border rounded-md px-4 py-2 bg-white"
      >
        <span>{value ?? "Select an option"}</span>
        <span className="text-gray-500">
          <ChevronDown
            className={clsx("transition-transform", open && "rotate-180")}
          />
        </span>
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 mt-2 w-full rounded-md border bg-white shadow-lg overflow-hidden"
          >
            {options.map((opt) => (
              <li
                key={opt}
                onClick={() => {
                  setValue(opt);
                  setOpen(false);
                }}
                className="px-4 py-2 cursor-pointer hover:bg-gray-100 flex items-center"
              >
                <span>{opt}</span>
                <Check className="ml-auto" />
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
