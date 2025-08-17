"use client";
import React, { useState } from "react";
import readXlsxFile from "read-excel-file";

export default function Page() {
  const [activeTab, setActiveTab] = useState("prediction");
  const [predictionData, setPredictionData] = useState([]);
  const [matchCounter, setMatchCounter] = useState(1);

  const [predictionForm, setPredictionForm] = useState({
    category: "",
    subCategory: "",
    matchId: "",
    prediction: "",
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

  const [resultForm, setResultForm] = useState({
    category: "",
    subCategory: "",
    matchId: "",
    venue: "",
    name: "",
    captain: "",
    viceCaptain: "",
    team: "",
    teamType: "",
    type: "",
    subType: "",
    order: "",
    position: "",
    percentage: "",
    ranking: "",
  });

  // handle input change
  const handlePredictionChange = (e) => {
    const { name, value } = e.target;
    let newForm = { ...predictionForm, [name]: value };

    // Auto-generate match ID if category & subcategory filled
    if (name === "category" || name === "subCategory") {
      if (newForm.category && newForm.subCategory) {
        newForm.matchId = `${newForm.category}-${newForm.subCategory}-${matchCounter}`;
      }
    }

    setPredictionForm(newForm);
  };

  const handleResultChange = (e) => {
    const { name, value } = e.target;
    setResultForm({ ...resultForm, [name]: value });
  };

  // handle Excel upload
  const handleUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      readXlsxFile(file).then((rows) => {
        console.log("Excel Data:", rows);
        alert("Excel uploaded successfully!");
      });
    }
  };

  // handle submit prediction
  const handlePredictionSubmit = (e) => {
    e.preventDefault();
    setPredictionData([...predictionData, predictionForm]);
    setMatchCounter(matchCounter + 1); // increment match counter
    setPredictionForm({
      category: "",
      subCategory: "",
      matchId: "",
      prediction: "",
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

  // handle submit result
  const handleResultSubmit = (e) => {
    e.preventDefault();
    console.log("Result Saved:", resultForm);
    setResultForm({
      category: "",
      subCategory: "",
      matchId: "",
      venue: "",
      name: "",
      captain: "",
      viceCaptain: "",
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

  // reusable input field
  const InputField = ({ label, name, type = "text", value, onChange }) => (
    <div className="flex flex-col mb-3">
      <label className="text-sm font-medium text-blue-900">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="p-2 rounded border border-gray-300 bg-white text-blue-900"
      />
    </div>
  );

  return (
    <div className="min-h-screen p-6 bg-green-100">
      <h1 className="text-2xl font-bold text-center text-blue-900 mb-6">
        Team Predictor
      </h1>

      {/* Toggle Buttons */}
      <div className="flex justify-center mb-6 space-x-4">
        <button
          onClick={() => setActiveTab("prediction")}
          className={`px-4 py-2 rounded ${
            activeTab === "prediction"
              ? "bg-yellow-500 text-white"
              : "bg-gray-300 text-blue-900"
          }`}
        >
          Prediction
        </button>
        <button
          onClick={() => setActiveTab("result")}
          className={`px-4 py-2 rounded ${
            activeTab === "result"
              ? "bg-yellow-500 text-white"
              : "bg-gray-300 text-blue-900"
          }`}
        >
          Result
        </button>
      </div>

      {/* Prediction Form */}
      {activeTab === "prediction" && (
        <form
          onSubmit={handlePredictionSubmit}
          className="grid grid-cols-2 gap-6 bg-beige-100 p-6 rounded-xl shadow-lg"
        >
          <InputField
            label="Category"
            name="category"
            value={predictionForm.category}
            onChange={handlePredictionChange}
          />
          <InputField
            label="Sub-Category"
            name="subCategory"
            value={predictionForm.subCategory}
            onChange={handlePredictionChange}
          />
          <InputField
            label="Match ID (Auto)"
            name="matchId"
            value={predictionForm.matchId}
            onChange={handlePredictionChange}
            type="text"
          />
          <InputField
            label="Prediction (No. of Teams)"
            name="prediction"
            value={predictionForm.prediction}
            onChange={handlePredictionChange}
          />
          <InputField
            label="Venue"
            name="venue"
            value={predictionForm.venue}
            onChange={handlePredictionChange}
          />
          <InputField
            label="Player Name"
            name="name"
            value={predictionForm.name}
            onChange={handlePredictionChange}
          />
          <InputField
            label="Team Name"
            name="team"
            value={predictionForm.team}
            onChange={handlePredictionChange}
          />

          {/* Team Type dropdown */}
          <div className="flex flex-col mb-3">
            <label className="text-sm font-medium text-blue-900">Team Type</label>
            <select
              name="teamType"
              value={predictionForm.teamType}
              onChange={handlePredictionChange}
              className="p-2 rounded border border-gray-300 bg-white text-blue-900"
            >
              <option value="">Select</option>
              <option value="Favourite">Team 1 (Favourite)</option>
              <option value="Not Favourite">Team 2 (Not Favourite)</option>
            </select>
          </div>

          {/* Type dropdown */}
          <div className="flex flex-col mb-3">
            <label className="text-sm font-medium text-blue-900">Type</label>
            <select
              name="type"
              value={predictionForm.type}
              onChange={handlePredictionChange}
              className="p-2 rounded border border-gray-300 bg-white text-blue-900"
            >
              <option value="">Select</option>
              <option value="Batsmen">Batsmen</option>
              <option value="Wicket Keeper">Wicket Keeper</option>
              <option value="All Rounder">All Rounder</option>
              <option value="Bowler">Bowler</option>
            </select>
          </div>

          {/* Sub-Type only if Bowler */}
          {predictionForm.type === "Bowler" && (
            <div className="flex flex-col mb-3">
              <label className="text-sm font-medium text-blue-900">Sub-Type</label>
              <select
                name="subType"
                value={predictionForm.subType}
                onChange={handlePredictionChange}
                className="p-2 rounded border border-gray-300 bg-white text-blue-900"
              >
                <option value="">Select</option>
                <option value="Fast">Fast</option>
                <option value="Spinner">Spinner</option>
              </select>
            </div>
          )}

          <InputField
            label="Order"
            name="order"
            value={predictionForm.order}
            onChange={handlePredictionChange}
          />
          <InputField
            label="Position"
            name="position"
            value={predictionForm.position}
            onChange={handlePredictionChange}
            type="number"
          />
          <InputField
            label="Percentage"
            name="percentage"
            value={predictionForm.percentage}
            onChange={handlePredictionChange}
            type="number"
          />
          <InputField
            label="Ranking"
            name="ranking"
            value={predictionForm.ranking}
            onChange={handlePredictionChange}
          />

          <div className="col-span-2 flex space-x-4">
            <button
              type="submit"
              className="px-4 py-2 bg-yellow-500 text-white rounded shadow"
            >
              Save Prediction
            </button>
            <input type="file" onChange={handleUpload} />
          </div>
        </form>
      )}

      {/* Result Form */}
      {activeTab === "result" && (
        <form
          onSubmit={handleResultSubmit}
          className="grid grid-cols-2 gap-6 bg-beige-100 p-6 rounded-xl shadow-lg"
        >
          <InputField
            label="Category"
            name="category"
            value={resultForm.category}
            onChange={handleResultChange}
          />
          <InputField
            label="Sub-Category"
            name="subCategory"
            value={resultForm.subCategory}
            onChange={handleResultChange}
          />
          <InputField
            label="Match ID (Manual)"
            name="matchId"
            value={resultForm.matchId}
            onChange={handleResultChange}
          />
          <InputField
            label="Venue"
            name="venue"
            value={resultForm.venue}
            onChange={handleResultChange}
          />
          <InputField
            label="Player Name"
            name="name"
            value={resultForm.name}
            onChange={handleResultChange}
          />

          {/* Captain */}
          <div className="flex flex-col mb-3">
            <label className="text-sm font-medium text-blue-900">Captain</label>
            <select
              name="captain"
              value={resultForm.captain}
              onChange={handleResultChange}
              className="p-2 rounded border border-gray-300 bg-white text-blue-900"
            >
              <option value="">Select</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          {/* Vice-Captain */}
          <div className="flex flex-col mb-3">
            <label className="text-sm font-medium text-blue-900">Vice-Captain</label>
            <select
              name="viceCaptain"
              value={resultForm.viceCaptain}
              onChange={handleResultChange}
              className="p-2 rounded border border-gray-300 bg-white text-blue-900"
            >
              <option value="">Select</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <InputField
            label="Team Name"
            name="team"
            value={resultForm.team}
            onChange={handleResultChange}
          />

          {/* Team Type */}
          <div className="flex flex-col mb-3">
            <label className="text-sm font-medium text-blue-900">Team Type</label>
            <select
              name="teamType"
              value={resultForm.teamType}
              onChange={handleResultChange}
              className="p-2 rounded border border-gray-300 bg-white text-blue-900"
            >
              <option value="">Select</option>
              <option value="Favourite">Team 1 (Favourite)</option>
              <option value="Not Favourite">Team 2 (Not Favourite)</option>
            </select>
          </div>

          {/* Type */}
          <div className="flex flex-col mb-3">
            <label className="text-sm font-medium text-blue-900">Type</label>
            <select
              name="type"
              value={resultForm.type}
              onChange={handleResultChange}
              className="p-2 rounded border border-gray-300 bg-white text-blue-900"
            >
              <option value="">Select</option>
              <option value="Batsmen">Batsmen</option>
              <option value="Wicket Keeper">Wicket Keeper</option>
              <option value="All Rounder">All Rounder</option>
              <option value="Bowler">Bowler</option>
            </select>
          </div>

          {/* Sub-Type only if Bowler */}
          {resultForm.type === "Bowler" && (
            <div className="flex flex-col mb-3">
              <label className="text-sm font-medium text-blue-900">Sub-Type</label>
              <select
                name="subType"
                value={resultForm.subType}
                onChange={handleResultChange}
                className="p-2 rounded border border-gray-300 bg-white text-blue-900"
              >
                <option value="">Select</option>
                <option value="Fast">Fast</option>
                <option value="Spinner">Spinner</option>
              </select>
            </div>
          )}

          <InputField
            label="Order"
            name="order"
            value={resultForm.order}
            onChange={handleResultChange}
          />
          <InputField
            label="Position"
            name="position"
            value={resultForm.position}
            onChange={handleResultChange}
            type="number"
          />
          <InputField
            label="Percentage"
            name="percentage"
            value={resultForm.percentage}
            onChange={handleResultChange}
            type="number"
          />
          <InputField
            label="Ranking"
            name="ranking"
            value={resultForm.ranking}
            onChange={handleResultChange}
          />

          <div className="col-span-2 flex space-x-4">
            <button
              type="submit"
              className="px-4 py-2 bg-yellow-500 text-white rounded shadow"
            >
              Save Result
            </button>
            <input type="file" onChange={handleUpload} />
          </div>
        </form>
      )}
    </div>
  );
}
