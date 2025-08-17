"use client";
import React from "react";

export default function ResultList({ resultsList = [] }) {
  if (!resultsList || resultsList.length === 0)
    return <p className="text-center text-navy mt-4">No results yet.</p>;

  return (
    <div className="max-w-3xl mx-auto mt-4 overflow-x-auto">
      <table className="w-full border-collapse">
        <thead className="bg-turquoise text-navy">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Team</th>
            <th className="border p-2">Type</th>
            <th className="border p-2">Captain</th>
            <th className="border p-2">Vice-Captain</th>
            <th className="border p-2">Position</th>
            <th className="border p-2">Percentage</th>
            <th className="border p-2">Ranking</th>
          </tr>
        </thead>
        <tbody>
          {resultsList.map((player, idx) => (
            <tr key={idx}>
              <td className="border p-2">{player.name}</td>
              <td className="border p-2">{player.team}</td>
              <td className="border p-2">{player.type}</td>
              <td className="border p-2">{player.captain}</td>
              <td className="border p-2">{player.viceCaptain}</td>
              <td className="border p-2">{player.position}</td>
              <td className="border p-2">{player.percentage}</td>
              <td className="border p-2">{player.ranking}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
