import React, { useState, useEffect } from "react";
import "./Dashboard.css";

const DataTable = () => {
  // Sample mock data (replace with API data later)
  const mockData = [
    { Name: "John", Age: 25, City: "New York" },
    { Name: "Sara", Age: 30, City: "London" },
    { Name: "Amit", Age: 28, City: "Delhi" },
    { Name: "Maria", Age: 32, City: "Berlin" },
    { Name: "James", Age: 24, City: "Paris" },
  ];

  const [data, setData] = useState(mockData);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const filtered = mockData.filter((row) =>
      Object.values(row).some((val) =>
        val.toString().toLowerCase().includes(search.toLowerCase())
      )
    );
    setData(filtered);
  }, [search]);

  return (
    <div className="data-table">
      <h4>Uploaded Data Preview</h4>
      <input
        type="text"
        placeholder="Search..."
        className="search-box"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <table>
        <thead>
          <tr>
            {Object.keys(mockData[0]).map((col, index) => (
              <th key={index}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {Object.values(row).map((val, j) => (
                <td key={j}>{val}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
