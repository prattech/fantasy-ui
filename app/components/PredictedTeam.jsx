import React, { useState } from "react";
import ExcelJS from "exceljs";

export default function TeamPredictor() {
  const [players, setPlayers] = useState([]);

  // 14 data points for Team Predictor
  const predictorFields = [
    "Name",
    "Team",
    "Category",
    "SubCategory",
    "Credit",
    "Rank",
    "PickPercentage",
    "MatchesPlayed",
    "Runs",
    "Wickets",
    "BattingAvg",
    "BowlingAvg",
    "StrikeRate",
    "EconomyRate"
  ];

  // Handle Excel upload
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Security check: limit size to ~2MB
    if (file.size > 2 * 1024 * 1024) {
      alert("File is too large. Limit is 2MB.");
      return;
    }

    const workbook = new ExcelJS.Workbook();
    const arrayBuffer = await file.arrayBuffer();
    await workbook.xlsx.load(arrayBuffer);

    const worksheet = workbook.worksheets[0]; // first sheet
    const data = [];

    // Get header row
    const headerRow = worksheet.getRow(1).values.slice(1);
    const valid = predictorFields.every((field) => headerRow.includes(field));
    if (!valid) {
      alert("Excel file columns do not match required fields");
      return;
    }

    // Loop through rows (starting from row 2)
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return; // skip header
      const player = {};
      headerRow.forEach((field, i) => {
        player[field] = row.values[i + 1] || "";
      });
      data.push(player);
    });

    setPlayers(data);
  };

  // Handle manual change
  const handleChange = (index, field, value) => {
    const updated = [...players];
    updated[index][field] = value;
    setPlayers(updated);
  };

  // Add a new player row
  const addPlayer = () => {
    setPlayers([...players, Object.fromEntries(predictorFields.map(f => [f, ""]))]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Team Predictor</h1>

      <input
        type="file"
        accept=".xlsx"
        onChange={handleFileUpload}
      />

      <button onClick={addPlayer} style={{ marginLeft: "10px" }}>
        Add Player
      </button>

      <table border="1" cellPadding="5" style={{ marginTop: "20px", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {predictorFields.map((field) => (
              <th key={field}>{field}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {players.map((player, i) => (
            <tr key={i}>
              {predictorFields.map((field) => (
                <td key={field}>
                  <input
                    type="text"
                    value={player[field]}
                    onChange={(e) => handleChange(i, field, e.target.value)}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
