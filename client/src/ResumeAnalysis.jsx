import react from "react";
import { useState, useEffect } from "react";

function ResumeAnalysis({ analysisResult, setCheck }) {

    console.log(analysisResult);
return (
    <>
{analysisResult && (
    <div className="mt-8 space-y-6">

        <div className="grid grid-cols-2 gap-6">

            <div className="bg-white rounded-xl shadow p-6 text-center">
                <p className="text-gray-500">
                    Resume Score
                </p>

                <p className="text-5xl font-bold text-blue-600">
                    {analysisResult.resumeScore}
                </p>

                <p>/100</p>
            </div>

            <div className="bg-white rounded-xl shadow p-6 text-center">
                <p className="text-gray-500">
                    ATS Score
                </p>

                <p className="text-5xl font-bold text-green-600">
                    {analysisResult.atsScore}
                </p>

                <p>/100</p>
            </div>

        </div>

        <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
                💪 Strengths
            </h2>

            {analysisResult.strengths.map((item, index) => (
                <p key={index} className="mb-2 text-green-600">
                    ✅ {item}
                </p>
            ))}
        </div>

        <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
                ⚠️ Weaknesses
            </h2>

            {analysisResult.weaknesses.map((item, index) => (
                <p key={index} className="mb-2 text-red-600">
                    • {item}
                </p>
            ))}
        </div>

        <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
                🛠️ Missing Skills
            </h2>

            <div className="flex flex-wrap gap-2">
                {analysisResult.missingSkills.map((skill, index) => (
                    <span
                        key={index}
                        className="px-3 py-2 bg-red-100 text-red-700 rounded-full"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
                💡 Suggestions
            </h2>

            {analysisResult.suggestions.map((item, index) => (
                <p key={index} className="mb-3 text-blue-600">
                    {index + 1}. {item}
                </p>
            ))}
        </div>

    </div>
   
)}

 </>
);

}

export default ResumeAnalysis;