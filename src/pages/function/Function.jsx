import React, { useState } from "react";

const Function = () => {
  const [name, setName] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRatig] = useState("");
  const [data, setData] = useState([]);
  const [editingItemId, setEditingItemId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingItemId) {
      const updatedData = data.map((movie) =>
        movie.id === editingItemId
          ? { id: editingItemId, name, genre, rating }
          : movie
      );
      setData(updatedData);
      setEditingItemId(null);
    } else {
      const newMovie = {
        id: Date.now(),
        name,
        genre,
        rating,
      };
      setData([...data, newMovie]);
    }

    setName("");
    setGenre("");
    setRatig("");
  };

  const handleDelete = (id) => {
    setData(data.filter((movie) => movie.id !== id));
  };

  const handleUpdate = (movie) => {
    setName(movie.name);
    setGenre(movie.genre);
    setRatig(movie.rating);
    setEditingItemId(movie.id);
  };

  return (
    <div className="bg-gray-100 p-8 min-h-screen">
      <div className="bg-gradient-to-tr container ">
        <div className="max-w-4xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-3 gap-4 mb-10"
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Movie name"
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
            <input
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              type="text"
              placeholder="Genre"
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
            <input
              value={rating}
              onChange={(e) => setRatig(e.target.value)}
              type="number"
              placeholder="Raring"
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
              min={0}
            />
            <button className="md:col-span-3 bg-indigo-600 hover:bg-indigo-700 transition text-white font-medium py-2 rounded-lg mt-2">
              {editingItemId ? "Update" : "Submit"}
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {data.map((movie) => (
              <div
                key={movie.id}
                className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300"
              >
                <h2 className="text-lg font-bold text-gray-800">
                  Name: {movie.name}
                </h2>
                <p className="text-gray-600">Genre: {movie.genre}</p>
                <p className="text-gray-600">Rating: {movie.rating}</p>
                <div className="flex justify-between mt-4 text-sm font-medium">
                  <button
                    onClick={() => handleDelete(movie.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleUpdate(movie)}
                    className="text-indigo-600 hover:underline"
                  >
                    Update
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Function;
