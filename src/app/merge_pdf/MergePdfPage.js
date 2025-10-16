"use client";
import { ArrowLeft, FileIcon, UploadCloud, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import handleMerge from "@/services/organize-pdf/handleMerge";

export const MergePdfPage = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);
  const router = useRouter();

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    if (files.length > 0) {
      setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
    }
    // Reset input so selecting the same file again will trigger the change
    event.target.value = "";
  };

  const handleFileDrop = (event) => {
    event.preventDefault();
    setIsDragOver(false);
    const files = Array.from(event.dataTransfer.files);
    setSelectedFiles((prevFiles) => [
      ...prevFiles,
      ...files.filter((f) => f.type === "application/pdf"),
    ]);
  };

  const removeFile = (fileName) => {
    setSelectedFiles(selectedFiles.filter((f) => f.name !== fileName));
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) {
      setUploadMessage("Please select files to merge.");
      return;
    }
    setIsUploading(true);
    setUploadMessage("Uploading and merging files...");

    const formData = new FormData();
    selectedFiles.forEach((file) => {
      formData.append("files", file);
    });

    handleMerge(formData).then(() => {
      setIsUploading(false);
      setUploadMessage("Files merged successfully.");
    });
  };

  return (
    <div className="w-full flex-grow flex flex-col items-center justify-center p-4">
      <button
        onClick={() => {
          router.push("/");
        }}
        className="absolute top-4 left-4 flex items-center text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft size={20} className="mr-2" /> Back to tools
      </button>
      <div className="text-center mb-8 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          Merge PDF files
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Combine PDFs in the order you want with the easiest PDF merger
          available.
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
        {selectedFiles.length === 0 ? (
          <div className="flex flex-col items-center justify-center space-y-4">
            <UploadCloud size={64} className="text-red-500" />
            <button
              onClick={() => fileInputRef.current.click()}
              className="px-8 py-4 text-xl font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
            >
              Select PDF files
            </button>
            <p className="text-gray-500">or drop PDFs here</p>
          </div>
        ) : (
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-700">
              Selected Files:
            </h3>
            <div className="space-y-2 max-h-60 overflow-y-auto mb-4 p-2 bg-gray-50 rounded-lg">
              {selectedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-white p-2 rounded-md shadow-sm"
                >
                  <div className="flex items-center">
                    <FileIcon className="text-red-500 mr-2" size={20} />
                    <span className="text-sm text-gray-800">{file.name}</span>
                  </div>
                  <button
                    onClick={() => removeFile(file.name)}
                    className="p-1 text-gray-400 hover:text-red-600 rounded-full"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex justify-center items-center space-x-4 mt-6">
              <button
                onClick={() => fileInputRef.current.click()}
                className="px-6 py-2 font-semibold text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Add more files
              </button>
              <button
                onClick={handleUpload}
                disabled={isUploading}
                className="px-8 py-3 font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 disabled:bg-red-300"
              >
                {isUploading ? "Merging..." : "Merge PDF"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* The input is now outside the conditional, so it's always available */}
      <input
        type="file"
        multiple
        accept=".pdf"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      {uploadMessage && (
        <p className="mt-4 text-center text-gray-700">{uploadMessage}</p>
      )}
    </div>
  );
};