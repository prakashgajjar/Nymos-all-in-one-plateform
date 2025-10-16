"use client";
import React, { useState } from "react";
import PDFTools from "@/components/PDFTool";
import ToolCard from "@/components/ToolCard";

export default function Home() {
  const [activeTab, setActiveTab] = useState("All");
  const categories = ["All", ...PDFTools.map((p) => p.category)];

  const displayedTools =
    activeTab === "All"
      ? PDFTools.flatMap((category) => category.tools)
      : PDFTools.find((category) => category.category === activeTab)?.tools ||
        [];

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <main className="container mx-auto px-4 sm:px-6 py-12">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Every tool you need to work with PDFs in one place
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Every tool you need to use PDFs, at your fingertips. All are 100%
            FREE and easy to use! Merge, split, compress, convert, rotate,
            unlock and watermark PDFs with just a few clicks.
          </p>
        </div>

        <div className="flex justify-center my-10 overflow-x-auto">
          <div className="flex space-x-2 border border-gray-200 rounded-lg p-1 bg-white">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 whitespace-nowrap ${
                  activeTab === category
                    ? "bg-gray-800 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {displayedTools.map((tool) => (
            <ToolCard key={tool.name} {...tool} />
          ))}
        </div>
      </main>
    </div>
  );
}
