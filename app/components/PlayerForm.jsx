"use client";
import React, { useState } from "react";

export default function PlayerForm({ addPlayer }) {
  const [formData, setFormData] = useState({
    category: "",
    subCategory: "",
    matchId: "",
    venue: "",
    name: "",
    team: "",
    teamType: "",
    type: "",
    subType: "",
    order: "",
    position: "",
    percentage: "",
    ranking: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addPlayer(formData);
    setFormData({
      category: "",
      subCategory: "",
      matchId: "",
      venue: "",
      name: "",
      team: "",
      teamType: "",
      type: "",
      subType: "",
      order: "",
      position: "",
      percentage: "",
      ranking: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full max-w-[130%] mx-auto p-4 bg-beige rounded shadow-md">
      <input name="category" value={formData.category} onChange={handleChange} placeholder="Category" className="p-2 border rounded" />
      <input name="subCategory" value={formData.subCategory} onChange={handleChange} placeholder="Sub-Category" className="p-2 border rounded" />
      <input name="matchId" value={formData.matchId} onChange={handleChange} placeholder="Match ID" className="p-2 border rounded" />
      <input name="venue" value={formData.venue} onChange={handleChange} placeholder="Venue" className="p-2 border rounded" />
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Player Name" className="p-2 border rounded" />
      <input name="team" value={formData.team} onChange={handleChange} placeholder="Team" className="p-2 border rounded" />
      <input name="teamType" value={formData.teamType} onChange={handleChange} placeholder="Team Type" className="p-2 border rounded" />
      <input name="type" value={formData.type} onChange={handleChange} placeholder="Type" className="p-2 border rounded" />
      <input name="subType" value={formData.subType} onChange={handleChange} placeholder="Sub Type (Bowler)" className="p-2 border rounded" />
      <input name="order" value={formData.order} onChange={handleChange} placeholder="Order" className="p-2 border rounded" />
      <input name="position" value={formData.position} onChange={handleChange} placeholder="Position" className="p-2 border rounded" />
      <input name="percentage" value={formData.percentage} onChange={handleChange} placeholder="Percentage" className="p-2 border rounded" />
      <input name="ranking" value={formData.ranking} onChange={handleChange} placeholder="Ranking" className="p-2 border rounded" />

      <div className="flex gap-2">
        <button type="submit" className="bg-warmGolden text-navy p-2 rounded flex-1">Add Player</button>
        <button type="button" onClick={() => setFormData({
          category: "",
          subCategory: "",
          matchId: "",
          venue: "",
          name: "",
          team: "",
          teamType: "",
          type: "",
          subType: "",
          order: "",
          position: "",
          percentage: "",
          ranking: "",
        })} className="bg-turquoise text-navy p-2 rounded flex-1">Reset</button>
      </div>
    </form>
  );
}
