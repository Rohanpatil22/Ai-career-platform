import React from "react";
import { useState } from "react";
import { Upload, FileText, X } from "lucide-react";
import api from "./services/api.js";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    setFile(selectedFile);
  };

  const removeFile = () => {
    setFile(null);
  };

  const handleUpload = async () => {

    console.log(file);
    if (!file) return;

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("resume", file);

      const res = await api.post("/resumes/upload", formData);

      console.log(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">

      <div className="bg-[#1f2937] border border-gray-700 rounded-2xl p-8 shadow-xl">

        <h2 className="text-2xl font-bold text-white mb-2">
          Upload Resume
        </h2>

        <p className="text-gray-400 mb-8">
          Upload your latest resume to receive AI-powered analysis,
          ATS score, missing skills, and improvement suggestions.
        </p>

        {/* Upload Area */}

        <label
          className="
          border-2
          border-dashed
          border-gray-600
          hover:border-blue-500
          transition
          rounded-xl
          h-58
          flex
          flex-col
          justify-center
          items-center
          cursor-pointer
          bg-[#111827]
        "
        >
          <Upload size={50} className="text-blue-500 mb-4" />

          <h3 className="text-white text-lg font-semibold">
            Drag & Drop Resume
          </h3>

          <p className="text-gray-400 mt-2">
            or click to browse files
          </p>

          <p className="text-gray-500 text-sm mt-4">
            PDF • DOC • DOCX
          </p>

          <input
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>

        {/* Selected File */}

        {file && (
          <div className="mt-6 bg-[#111827] border border-gray-700 rounded-xl p-4 flex justify-between items-center">

            <div className="flex items-center gap-3">

              <FileText className="text-green-400" />

              <div>
                <p className="text-white">{file.name}</p>

                <p className="text-sm text-gray-400">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>

            </div>

            <button onClick={removeFile}>
              <X className="text-red-400 hover:text-red-600" />
            </button>

          </div>
        )}

        {/* Upload Button */}

        <button
          disabled={!file || loading}
          onClick={handleUpload}
          className="
          mt-8
          w-full
          bg-[#2681B2FF]
          disabled:bg-gray-600
          disabled:cursor-not-allowed
          text-white
          py-3
          rounded-xl
          font-semibold
          transition
          cursor-pointer
        "
        >
          {loading ? "Uploading..." : "Analyze Resume"}
        </button>

      </div>

    </div>
  );
}

export default ResumeUpload;