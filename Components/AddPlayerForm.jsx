'use client';

import { useState } from 'react';

export default function AddPlayerForm({ onAddPlayer }) {
  const [name, setName] = useState('');
  const [team, setTeam] = useState('');
  const [role, setRole] = useState('');
  const [subRole, setSubRole] = useState('');
  const [credit, setCredit] = useState('');
  const [percentage, setPercentage] = useState('');

  const calculateRank = (percentage) => {
    const percent = parseFloat(percentage);
    if (percent >= 90) return 'H1';
    if (percent >= 80) return 'H2';
    if (percent >= 70) return 'H3';
    if (percent >= 60) return 'H4';
    if (percent >= 50) return 'H5';
    if (percent >= 40) return 'H6';
    if (percent >= 30) return 'H7';
    if (percent >= 20) return 'H8';
    if (percent >= 10) return 'H9';
    if (percent >= 5) return 'H10';
    return 'H11';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const rank = calculateRank(percentage);
    onAddPlayer({ name, team, role, subRole, credit: parseFloat(credit), percentage, rank });
    setName('');
    setTeam('');
    setRole('');
    setSubRole('');
    setCredit('');
    setPercentage('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
      <input value={team} onChange={(e) => setTeam(e.target.value)} placeholder="Team" required />
      <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role (WK/BAT/AR/BOWL)" required />
      <input value={subRole} onChange={(e) => setSubRole(e.target.value)} placeholder="Sub-Category" required />
      <input type="number" value={credit} onChange={(e) => setCredit(e.target.value)} placeholder="Credit" required />
      <input type="number" value={percentage} onChange={(e) => setPercentage(e.target.value)} placeholder="Pick %" required />
      <button type="submit">Add Player</button>
    </form>
  );
}
