"use client";

import { useEffect } from "react";
import { useCount } from "@/components/CountContext";

export default function UseEffectPage() {
    const { count } = useCount();

    useEffect(() => {
        console.log("count from context", count);
    }, [count]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6">
            <p className="text-2xl font-bold">Count from context: {count}</p>
            <p className="mt-4 text-gray-500">Change count on /useState to see it update here.</p>
        </div>
    );
}