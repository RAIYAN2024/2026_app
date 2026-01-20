"use client";

import Link from "next/link";

export function MainHeader() {
  return (
    <>
      <header className="fixed w-full h-16 bg-white top-0 z-56">
        <div className="container mx-auto">
          <div className="flex justify-between items-center p-4">
            <div className="flex items-center gap-2">
              <span className="md:text-2xl text-xl font-bold">
                Mozaifa Seller
              </span>
            </div>
            <div className="flex items-center gap-2">
              <p>English</p>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
