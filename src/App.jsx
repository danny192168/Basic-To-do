import "./App.css";
import { useState } from "react";

function App() {
  const [listItems, setListItems] = useState([]);
  const [inputValue, setinputValue] = useState("");

  function addList(value) {
    if (value.trim()) {
      setListItems([...listItems, { text: value, isDone: false }]);
      setinputValue("");
    }
  }

  function removeItem(index) {
    setListItems(listItems.filter((_, i) => i !== index));
  }

  function markList(index, checked) {
    setListItems(listItems.map((item, i) => (i === index ? { ...item, isDone: checked } : item)));
  }

  return (
    <div className="container bg-gray-700 min-h-96  p-4 text-gray-300 text-2xl shadow-xl shadow-gray-950 rounded-lg">
      <h1 className="font-bold text-3xl text-center mb-3">Basic To do list</h1>
      <div className="flex justify-center mb-4 shadow-md shadow-gray-800 rounded-xl">
        <input
          className="bg-gray-400 text-gray-100 outline-none p-2 rounded-l-xl font-semibold"
          type="text"
          value={inputValue}
          onInput={(e) => {
            setinputValue(e.target.value);
          }}
        ></input>
        <button
          className="bg-emerald-600 p-2 rounded-r-xl px-4 font-semibold "
          onClick={() => addList(inputValue)}
        >
          Add
        </button>
      </div>
      <ul>
        {listItems.map((list, index) => (
          <li
            className={`flex justify-between mb-3 py-2 px-4 rounded-lg inset-shadow-sm inset-shadow-gray-900 font-semibold ${
              list.isDone ? "bg-gray-800" : "bg-[#29384f]"
            }`}
            key={index}
          >
            <div>
              <button className="mr-2 text-gray-300" onClick={() => removeItem(index)}>
                <i class="fa-solid fa-trash text-base"></i>
              </button>
              <span className={list.isDone ? "line-through" : ""}>{list.text}</span>
            </div>
            <input
              className="scale-170 accent-gray-600"
              type="checkbox"
              onChange={(e) => markList(index, e.target.checked)}
            ></input>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
