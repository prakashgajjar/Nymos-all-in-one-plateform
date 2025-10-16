"use client";
import { ArrowLeft, FileIcon, UploadCloud, X, Scissors } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";

import handleSplitService from "@/services/organize-pdf/handleSplitService";

export const SplitPdfPage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [pageRange, setPageRange] = useState("");
  const [rangeError, setRangeError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);
  const router = useRouter();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
      setUploadMessage(""); // Clear previous messages
      setRangeError(""); // Clear previous errors
    }
    event.target.value = ""; // Reset input
  };

  const handleFileDrop = (event) => {
    event.preventDefault();
    setIsDragOver(false);
    const file = Array.from(event.dataTransfer.files).find(
      (f) => f.type === "application/pdf"
    );
    if (file) {
      setSelectedFile(file);
      setUploadMessage("");
      setRangeError("");
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPageRange("");
    setUploadMessage("");
    setRangeError("");
  };

  const validateRange = () => {
    const rangeRegex = /^\d+-\d+$/;
    if (!rangeRegex.test(pageRange)) {
      setRangeError("Please enter a valid range, e.g., '4-8'.");
      return false;
    }

    const [start, end] = pageRange.split("-").map(Number);
    if (start === 0) {
      setRangeError("Page numbers must start from 1.");
      return false;
    }
    if (start > end) {
      setRangeError("The start page cannot be greater than the end page.");
      return false;
    }

    setRangeError("");
    return true;
  };

  const handleSplit = async () => {
    if (!selectedFile) {
      setUploadMessage("Please select a PDF file.");
      return;
    }
    if (!validateRange()) {
      return;
    }

    setIsUploading(true);
    setUploadMessage("Uploading and splitting your PDF...");

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("range", pageRange); // Send the range to the backend

    // Assumes handleSplitService returns a promise that resolves on success
    handleSplitService(formData)
      .then(() => {
        setUploadMessage("PDF split successfully! Check your downloads.");
        // Optionally reset state after success
        // removeFile(); 
      })
      .catch((error) => {
        setUploadMessage(`An error occurred: ${error.message}`);
      })
      .finally(() => {
        setIsUploading(false);
      });
  };

  return (
    <div className="w-full flex-grow flex flex-col items-center justify-center p-4">
      <button
        onClick={() => router.push("/")}
        className="absolute top-4 left-4 flex items-center text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft size={20} className="mr-2" /> Back to tools
      </button>
      <div className="text-center mb-8 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          Split PDF file
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Extract a range of pages from your PDF. We will generate two files for
          you: one with the selected pages and one with the rest.
        </p>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleFileDrop}
        className={`w-full max-w-4xl p-8 border-2 border-dashed rounded-xl transition-colors duration-300 ${
          isDragOver ? "border-red-500 bg-red-50" : "border-gray-300 bg-white"
        }`}
      >
        {!selectedFile ? (
          <div className="flex flex-col items-center justify-center space-y-4">
            <UploadCloud size={64} className="text-red-500" />
            <button
              onClick={() => fileInputRef.current.click()}
              className="px-8 py-4 text-xl font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
            >
              Select PDF file
            </button>
            <p className="text-gray-500">or drop a PDF here</p>
          </div>
        ) : (
          <div className="w-full">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">
              Selected File:
            </h3>
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-md shadow-sm mb-6">
              <div className="flex items-center">
                <FileIcon className="text-red-500 mr-3" size={24} />
                <span className="text-md text-gray-800">{selectedFile.name}</span>
              </div>
              <button
                onClick={removeFile}
                className="p-1 text-gray-400 hover:text-red-600 rounded-full"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="mb-6">
              <label htmlFor="pageRange" className="block text-md font-medium text-gray-700 mb-2">
                Enter pages to extract (e.g., 4-8)
              </label>
              <input
                type="text"
                id="pageRange"
                value={pageRange}
                onChange={(e) => setPageRange(e.target.value)}
                placeholder="e.g., 2-5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
              />
              {rangeError && <p className="text-red-600 text-sm mt-2">{rangeError}</p>}
            </div>

            <div className="flex justify-center items-center space-x-4 mt-6">
              <button
                onClick={() => fileInputRef.current.click()}
                className="px-6 py-2 font-semibold text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Change file
              </button>
              <button
                onClick={handleSplit}
                disabled={isUploading}
                className="px-8 py-3 font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 disabled:bg-red-300 flex items-center"
              >
                <Scissors size={20} className="mr-2"/>
                {isUploading ? "Splitting..." : "Split PDF"}
              </button>
            </div>
          </div>
        )}
      </div>

      <input
        type="file"
        accept=".pdf"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      {uploadMessage && (
        <p className="mt-4 text-center font-semibold text-gray-700">{uploadMessage}</p>
      )}
    </div>
  );
};