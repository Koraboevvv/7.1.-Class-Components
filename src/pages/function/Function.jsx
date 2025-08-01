import React, { useState } from "react";

const Function = () => {
  const [name, setName] = useState("");
  const [capital, setCapital] = useState("");
  const [population, setPopulation] = useState("");
  const [area, setArea] = useState("");
  const [data, setData] = useState([]);
  const [editingItemId, setEditingItemId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingItemId) {
      const updatedData = data.map((country) =>
        country.id === editingItemId
          ? { id: editingItemId, name, capital, population, area }
          : country
      );
      setData(updatedData);
      setEditingItemId(null);
    } else {
      const newCountry = {
        id: Date.now(),
        name,
        capital,
        population,
        area,
      };
      setData([...data, newCountry]);
    }

    setName("");
    setCapital("");
    setPopulation("");
    setArea("");
  };

  const handleDelete = (id) => {
    setData(data.filter((country) => country.id !== id));
  };

  const handleUpdate = (country) => {
    setName(country.name);
    setCapital(country.capital);
    setPopulation(country.population);
    setArea(country.area);
    setEditingItemId(country.id);
  };

  return (
    <div className="bg-gray-100 p-8 min-h-screen">
      <div className="container mx-auto">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 bg-white p-6 rounded shadow"
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Country name"
            className="p-2 border border-gray-300 rounded"
            required
          />
          <input
            value={capital}
            onChange={(e) => setCapital(e.target.value)}
            type="text"
            placeholder="Capital"
            className="p-2 border border-gray-300 rounded"
            required
          />
          <input
            value={population}
            onChange={(e) => setPopulation(e.target.value)}
            type="number"
            placeholder="Population"
            className="p-2 border border-gray-300 rounded"
            required
            min={0}
          />
          <input
            value={area}
            onChange={(e) => setArea(e.target.value)}
            type="number"
            placeholder="Area"
            className="p-2 border border-gray-300 rounded"
            required
            min={0}
          />
          <button className="col-span-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
            {editingItemId ? "Update" : "Submit"}
          </button>
        </form>

        <div className="flex flex-wrap gap-6 justify-center">
          {data.map((country) => (
            <div key={country.id} className="bg-white p-4 rounded shadow w-[240px]">
              <h2 className="font-semibold">Name: {country.name}</h2>
              <p>Capital: {country.capital}</p>
              <p>Population: {country.population} mln</p>
              <p>Area: {country.area} km²</p>
              <div className="mt-2 flex justify-between">
                <button
                  onClick={() => handleDelete(country.id)}
                  className="text-red-500 hover:underline"
                >
                  Delete
                </button>
                <button
                  onClick={() => handleUpdate(country)}
                  className="text-blue-500 hover:underline"
                >
                  Update
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Function;
