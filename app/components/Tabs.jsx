"use client";
import React, { useState } from "react";
import PlayerForm from "./components/PlayerForm";
import ResultForm from "./components/ResultForm";
import PredictedTeam from "./components/PredictedTeam";
import ResultList from "./components/ResultList";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("teamPredictor"); // 'teamPredictor' or 'resultCapture'
  const [predictedTeam, setPredictedTeam] = useState([]);
  const [resultData, setResultData] = useState({});
  const [resultsList, setResultsList] = useState([]);

  // Add player to predicted team
  const addPlayer = (player) => {
    setPredictedTeam((prev) => [...prev, player]);
  };

  // Delete player from predicted team
  const deletePlayer = (idx) => {
    setPredictedTeam((prev) => prev.filter((_, i) => i !== idx));
  };

  // Submit result data
  const handleResultSubmit = (e) => {
    e.preventDefault();
    setResultsList((prev) => [...prev, resultData]);
    setResultData({});
  };

  return (
    <div className="p-4 bg-lightGreen min-h-screen">
      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setActiveTab("teamPredictor")}
          className={`flex-1 p-2 rounded font-bold ${
            activeTab === "teamPredictor" ? "bg-turquoise text-navy" : "bg-beige text-navy"
          }`}
        >
          Team Predictor
        </button>
        <button
          onClick={() => setActiveTab("resultCapture")}
          className={`flex-1 p-2 rounded font-bold ${
            activeTab === "resultCapture" ? "bg-turquoise text-navy" : "bg-beige text-navy"
          }`}
        >
          Result Capture
        </button>
      </div>

      {/* Active Tab Content */}
      {activeTab === "teamPredictor" && (
        <div>
          <PlayerForm addPlayer={addPlayer} />
          <PredictedTeam predictedTeam={predictedTeam} deletePlayer={deletePlayer} />
        </div>
      )}

      {activeTab === "resultCapture" && (
        <div>
          <ResultForm
            resultData={resultData}
            setResultData={setResultData}
            handleResultSubmit={handleResultSubmit}
          />
          <ResultList resultsList={resultsList} />
        </div>
      )}
    </div>
  );
}
