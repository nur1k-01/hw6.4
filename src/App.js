
import { useState } from "react";
import { useNamesStore } from "./store";

function App() {
  const [input, setInput] = useState("");
  const names = useNamesStore((state) => state.names);
  const addName = useNamesStore((state) => state.addName);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    addName(trimmed);
    setInput("");
  };

  return (
    <div className="App">
      <h1>Список имён</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Введите имя"
        />
        <button type="submit">Добавить</button>
      </form>
      <ul>
        {names.length === 0 ? (
          <li>Пока нет имён</li>
        ) : (
          names.map((name, index) => <li key={index}>{name}</li>)
        )}
      </ul>
    </div>
  );
}

export default App;
