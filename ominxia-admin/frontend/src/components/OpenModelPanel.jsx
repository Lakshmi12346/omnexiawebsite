import { useState } from "react";

export default function OpenModelPanel({ models, onOpen }) {
  const [search, setSearch] = useState("");

  const filtered = models.filter(m =>
    m.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white border rounded-md max-w-md">
      {/* Header */}
      <div className="px-4 py-3 border-b font-medium">
        Open a Model
      </div>

      {/* Search */}
      <div className="p-4 border-b">
        <input
          placeholder="Search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full border rounded px-3 py-2 text-sm"
        />
      </div>

      {/* All Models */}
      <div className="p-4">
        <p className="text-xs font-semibold text-gray-500 mb-2">
          ALL MODELS
        </p>

        <ul className="space-y-1">
          {filtered.map(m => (
            <li
              key={m.key}
              onClick={() => onOpen(m.key)}
              className="flex justify-between px-2 py-1 rounded cursor-pointer hover:bg-gray-100"
            >
              <span>{m.label}</span>
              <span className="text-gray-400 text-sm">{m.count}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
