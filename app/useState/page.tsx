"use client";

import { useState, useEffect } from "react";
import { useCount } from "@/components/CountContext";

export default function UseStatePage() {
    const { count, setCount } = useCount();
    const [calculation, setCalculation] = useState<string>("");

    useEffect(() => {
        setCalculation(count  + " hello");
    }, [count]);

    useEffect(() => {
        console.log("calculation", calculation);
    }, [calculation]);

    return (
        <div>

            <div className="flex flex-col items-center justify-center h-screen">
                <p className="text-2xl font-bold mb-4">Calculation: {calculation}</p>
                <button onClick={() => setCount(count + 1)} className="bg-primary text-white p-2 rounded-md cursor-pointer">Click me</button>
                <p className="text-2xl font-bold mt-4">Count: {count}</p>
            </div>
        </div>
    );
}
