"use client";
import { ArrowLeft, FileIcon, UploadCloud, X, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";

// You'll need to create this service function to call your backend
import handleCompressService from "@/services/organize-pdf/handelCompress";

const compressionOptions = [
  {
    level: "low",
    title: "Low Compression",
    description: "Best quality, larger file size.",
  },
  {
    level: "medium",
    title: "Recommended Compression",
    description: "Good balance between quality and file size.",
  },
  {
    level: "high",
    title: "High Compression",
    description: "Smallest file size, reduced quality.",
  },
];

export const CompressPdfPage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [compressionLevel, setCompressionLevel] = useState("medium"); // Default level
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
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setUploadMessage("");
  };

  const handleCompress = async () => {
    if (!selectedFile) {
      setUploadMessage("Please select a PDF file to compress.");
      return;
    }

    setIsUploading(true);
    setUploadMessage("Uploading and compressing your PDF...");

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("level", compressionLevel);

    handleCompressService(formData)
      .then(() => {
        setUploadMessage("PDF compressed successfully! Check your downloads.");
        // Optionally reset the view after success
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
          Compress PDF File
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Reduce the file size of your PDF while optimizing for maximal quality.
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
            <p className="text-gray-500">or drop PDF here</p>
          </div>
        ) : (
          <div className="w-full">
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-md shadow-sm mb-6">
              <div className="flex items-center overflow-hidden">
                <FileIcon className="text-red-500 mr-3 flex-shrink-0" size={24} />
                <span className="text-md text-gray-800 truncate">{selectedFile.name}</span>
              </div>
              <button
                onClick={removeFile}
                className="p-1 text-gray-400 hover:text-red-600 rounded-full"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Compression Options */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-700 text-center">
                Select Compression Level
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {compressionOptions.map((option) => (
                  <label
                    key={option.level}
                    className={`relative flex flex-col items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                      compressionLevel === option.level
                        ? "border-red-500 bg-red-50 shadow-md"
                        : "border-gray-300 bg-white hover:border-red-400"
                    }`}
                  >
                    <input
                      type="radio"
                      name="compression"
                      value={option.level}
                      checked={compressionLevel === option.level}
                      onChange={() => setCompressionLevel(option.level)}
                      className="absolute opacity-0 w-0 h-0"
                    />
                    <h4 className="text-md font-semibold text-gray-800">{option.title}</h4>
                    <p className="text-sm text-gray-600 text-center mt-1">{option.description}</p>
                    {compressionLevel === option.level && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center">
                        ✓
                      </div>
                    )}
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-center items-center space-x-4 mt-8">
               <button
                onClick={() => fileInputRef.current.click()}
                className="px-6 py-2 font-semibold text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Change file
              </button>
              <button
                onClick={handleCompress}
                disabled={isUploading}
                className="px-8 py-3 font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 disabled:bg-red-300 flex items-center"
              >
                <Zap size={20} className="mr-2"/>
                {isUploading ? "Compressing..." : "Compress PDF"}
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