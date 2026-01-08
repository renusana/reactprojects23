// project -3 : form submission error

import { useState } from "react";

export default function FormError() {
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name) {
            throw new Error("Name is required!");
        }
        alert("Form Submitted");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                className="form-control mb-2"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />{" "}
            <button className="btn btn-success"  style={{ backgroundColor: "orange", color: "white" }}>Submit</button>
        </form>
    );
}
