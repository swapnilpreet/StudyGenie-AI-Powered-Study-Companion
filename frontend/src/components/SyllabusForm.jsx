import React, { useEffect, useState } from "react";

const SyllabusForm = () => {
  const [syllabus, setSyllabus] = useState("");
  const [deadline, setDeadlin] = useState("");
  const [savedData, setSaveData] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("studyplan")) || [];
    setSaveData(data);
  }, []);

  const handlesubmit = (e) => {
    e.preventDefault();

    if (!syllabus || !deadline) {
      return alert("Please fill All fields");
    }
    const newEntry = { syllabus, deadline, id: Date.now() };
    const updateData = [...savedData, newEntry];
    setSaveData(updateData);
    localStorage.setItem("studyplan", JSON.stringify(updateData));
    setDeadlin("");
    setSyllabus("");
  };
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center mb-4 text-indigo-600">
          Add Study Plan
        </h2>
        <form onSubmit={handlesubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Syllabus
            </label>
            <textarea
              placeholder="Enter your Syllabus..."
              rows="4"
              value={syllabus}
              onChange={(e) => setSyllabus(e.target.value)}
            ></textarea>
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              DeadLine
            </label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadlin(e.target.value)}
              placeholder="Enter your Deadline"
            />
          </div>

          <button type="submit">Save Syllabus</button>
        </form>
      </div>

      {savedData.length > 0 && (
        <div className="mt-6 w-full max-w-md">
          <h3 className="text-lg font-semibold mb-2">📋 Saved Plans</h3>
          <ul className="space-y-2">
            {savedData.map((item) => (
              <li
                key={item.id}
                className="p-3 bg-white shadow rounded-lg flex justify-between items-center"
              >
                <div>
                  <p className="font-medium text-gray-800">{item.syllabus}</p>
                  <p className="text-sm text-gray-500">
                    Deadline: {item.deadline}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SyllabusForm;
