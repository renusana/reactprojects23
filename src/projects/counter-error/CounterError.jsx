// project 1 - Error Boundary with counter

import { useState } from "react";

export default function CounterError() {
    const [count, setCount] = useState(0);

    if (count === 5) {
        throw new Error("Counter reached 5!");
    }

    return (
        <div>
            <h3>Counter: {count}</h3>
            <button className="btn btn-primary" onClick={() => setCount(count + 1)} style={{ backgroundColor: "green", color: "white" }}>
                Increment
            </button>
        </div>
    );
}
