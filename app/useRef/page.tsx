"use client";

import { useRef } from "react";

export default function UseRefPage() {
    const inputElement = useRef<HTMLInputElement>(null);

  const focusInput = () => {
    if (inputElement.current) {
        inputElement.current.value = "Hello, world!";
    }
  };
    return (
        <div className='flex flex-col items-center justify-center min-h-screen p-6'>

           <input type="text" ref={inputElement} className="border border-gray-300 p-2 rounded-md" />
           
           <button onClick={focusInput} className="bg-primary text-white p-2 rounded-md cursor-pointer mt-4">Focus Input</button>
        </div>
    );
}