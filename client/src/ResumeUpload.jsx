import React, { useState, useCallback } from "react";
import { Upload, FileText, X } from "lucide-react";
import { useDropzone } from "react-dropzone";
import api from "./services/api.js";
import ResumeAnalysis from "./ResumeAnalysis.jsx";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState({});
  const [check, setCheck] = useState(true);

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
    },
  });

  const removeFile = () => {
    setFile(null);
  };

  const handleUpload = async () => {
    if (!file) return;

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("resume", file);

      const res = await api.post("/resumes/upload", formData);

      setCheck(false);
      console.log(res.data);
  console.log(res.data.resume.analysis);
      setAnalysisResult(res.data.resume.analysis);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
   {check &&
    <div className="max-w-3xl mx-auto">
      <div className="bg-[#1f2937] border border-gray-700 rounded-2xl p-8 shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-2">
          Upload Resume
        </h2>

        <p className="text-gray-400 mb-8">
          Upload your latest resume to receive AI-powered analysis,
          ATS score, missing skills, and improvement suggestions.
        </p>

        {/* Drag & Drop Area */}
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-xl h-58
            flex flex-col justify-center items-center
            cursor-pointer transition
            ${
              isDragActive
                ? "border-blue-500 bg-blue-900/20"
                : "border-gray-600 bg-[#111827] hover:border-blue-500"
            }
          `}
        >
          <input {...getInputProps()} />

          <Upload size={50} className="text-blue-500 mb-4" />

          <h3 className="text-white text-lg font-semibold">
            {isDragActive
              ? "Drop your resume here"
              : "Drag & Drop Resume"}
          </h3>

          <p className="text-gray-400 mt-2">
            or click to browse files
          </p>

          <p className="text-gray-500 text-sm mt-4">
            PDF • DOC • DOCX
          </p>
        </div>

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
      }
      {
        !check && <ResumeAnalysis analysisResult={analysisResult} setCheck={setCheck} />
      }
    </>
  );

}

export default ResumeUpload;