import React, { useState } from "react";
import ExcelJS from "exceljs";

export default function ResultCapture() {
  const [results, setResults] = useState([]);

  // 15 data points for Result Capture
  const resultFields = [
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
    "EconomyRate",
    "Result" // extra field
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
    const valid = resultFields.every((field) => headerRow.includes(field));
    if (!valid) {
      alert("Excel file columns do not match required fields");
      return;
    }

    // Loop through rows (starting from row 2)
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return; // skip header
      const result = {};
      headerRow.forEach((field, i) => {
        result[field] = row.values[i + 1] || "";
      });
      data.push(result);
    });

    setResults(data);
  };

  // Handle manual change
  const handleChange = (index, field, value) => {
    const updated = [...results];
    updated[index][field] = value;
    setResults(updated);
  };

  // Add a new result row
  const addResult = () => {
    setResults([...results, Object.fromEntries(resultFields.map(f => [f, ""]))]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Result Capture</h1>

      <input
        type="file"
        accept=".xlsx"
        onChange={handleFileUpload}
      />

      <button onClick={addResult} style={{ marginLeft: "10px" }}>
        Add Result
      </button>

      <table border="1" cellPadding="5" style={{ marginTop: "20px", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {resultFields.map((field) => (
              <th key={field}>{field}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {results.map((result, i) => (
            <tr key={i}>
              {resultFields.map((field) => (
                <td key={field}>
                  <input
                    type="text"
                    value={result[field]}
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
