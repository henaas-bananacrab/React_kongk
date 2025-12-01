import { useState } from "react";

export default function CreateStudent() {
  const [name, setName] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await fetch("http://185.7.81.47:3001/api/v1/movies", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
             title: name,
             director: "Unknown",
             year: 2024
         }
            ),
      });

      const result = await response.json();
      console.log("Student created:", result);
    } catch (error) {
      console.error("Feil ved POST:", error);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Navn"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Lag student</button>
    </form>
  );
}