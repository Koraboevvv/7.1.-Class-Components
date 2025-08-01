import React, { Component } from "react";

export default class Crud extends Component {
  constructor() {
    super();
    this.state = {
      name: "",
      capital: "",
      population: "",
      area: "",
      data: [],
      editingItemId: null
    };
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const { editingItemId, name, capital, population, area, data } = this.state;

    if (editingItemId) {
      this.setState({
        data: data.map((country) =>
          country.id === editingItemId
            ? { id: editingItemId, name, capital, population, area }
            : country
        ),
        editingItemId: null,
        name: "",
        capital: "",
        population: "",
        area: ""
      });
    } else {
      const country = {
        id: Date.now(),
        name,
        capital,
        population,
        area
      };
      this.setState({
        data: [...data, country],
        name: "",
        capital: "",
        population: "",
        area: ""
      });
    }
  };

  handleDelete = (id) => {
    this.setState({
      data: this.state.data.filter((country) => country.id !== id)
    });
  };

  handleUpdate = (country) => {
    this.setState({
      name: country.name,
      capital: country.capital,
      population: country.population,
      area: country.area,
      editingItemId: country.id
    });
  };

  render() {
    const { data, name, capital, population, area } = this.state;

    return (
      <div className="bg-gray-100 p-8 min-h-screen">
        <div className="container mx-auto">
          <form
            onSubmit={this.handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 bg-white p-6 rounded shadow"
          >
            <input
              value={name}
              onChange={(e) => this.setState({ name: e.target.value })}
              type="text"
              placeholder="Country name"
              className="p-2 border border-gray-300 rounded"
              required
            />
            <input
              value={capital}
              onChange={(e) => this.setState({ capital: e.target.value })}
              type="text"
              placeholder="Capital"
              className="p-2 border border-gray-300 rounded"
              required
            />
            <input
              value={population}
              onChange={(e) => this.setState({ population: e.target.value })}
              type="number"
              placeholder="Population"
              className="p-2 border border-gray-300 rounded"
              required
            />
            <input
              value={area}
              onChange={(e) => this.setState({ area: e.target.value })}
              type="number"
              placeholder="Area"
              className="p-2 border border-gray-300 rounded"
              required
            />
            <button className="col-span-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
              {this.state.editingItemId ? "Update" : "Submit"}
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
                    onClick={() => this.handleDelete(country.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => this.handleUpdate(country)}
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
  }
}
