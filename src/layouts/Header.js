"use client";
import React, { useState } from "react";
import Link from 'next/link';
import {
  FileText,
  FileImage,
  FileSpreadsheet,
  Presentation,
  Combine,
  Split,
  Scissors,
  FileArchive,
  ArrowRightLeft,
  RefreshCw,
  Lock,
  Unlock,
  PenSquare,
  Eye,
  PlusSquare,
  Image as ImageIcon,
  Shield,
  FileLock,
  Layers,
  ScanLine,
  Search,
  Copy,
  CheckSquare,
  Settings,
  FileKey2,
  ChevronDown,
  Menu,
  X,
  Grid3x3,
} from "lucide-react";
import Image from "next/image";

const pdfTools = [
  {
    category: "Organize PDF",
    tools: [
      {
        name: "Merge PDF",
        icon: <Combine size={20} className="text-red-500" />,
      },
      { name: "Split PDF", icon: <Split size={20} className="text-red-500" /> },
      {
        name: "Remove pages",
        icon: <Scissors size={20} className="text-red-500" />,
      },
      {
        name: "Extract pages",
        icon: <Layers size={20} className="text-orange-500" />,
      },
      {
        name: "Organize PDF",
        icon: <FileText size={20} className="text-orange-500" />,
      },
      {
        name: "Scan to PDF",
        icon: <ScanLine size={20} className="text-red-500" />,
      },
    ],
  },
  {
    category: "Optimize PDF",
    tools: [
      {
        name: "Compress PDF",
        icon: <FileArchive size={20} className="text-green-500" />,
      },
      {
        name: "Repair PDF",
        icon: <Settings size={20} className="text-green-500" />,
      },
      {
        name: "OCR PDF",
        icon: <Search size={20} className="text-green-500" />,
      },
    ],
  },
  {
    category: "Convert to PDF",
    tools: [
      {
        name: "JPG to PDF",
        icon: <FileImage size={20} className="text-yellow-500" />,
      },
      {
        name: "WORD to PDF",
        icon: <FileText size={20} className="text-blue-500" />,
      },
      {
        name: "POWERPOINT to PDF",
        icon: <Presentation size={20} className="text-orange-500" />,
      },
      {
        name: "EXCEL to PDF",
        icon: <FileSpreadsheet size={20} className="text-green-500" />,
      },
      {
        name: "HTML to PDF",
        icon: <Copy size={20} className="text-purple-500" />,
      },
    ],
  },
  {
    category: "Convert from PDF",
    tools: [
      {
        name: "PDF to JPG",
        icon: <ImageIcon size={20} className="text-yellow-500" />,
      },
      {
        name: "PDF to WORD",
        icon: <FileText size={20} className="text-blue-500" />,
      },
      {
        name: "PDF to POWERPOINT",
        icon: <Presentation size={20} className="text-orange-500" />,
      },
      {
        name: "PDF to EXCEL",
        icon: <FileSpreadsheet size={20} className="text-green-500" />,
      },
      {
        name: "PDF to PDF/A",
        icon: <FileKey2 size={20} className="text-red-500" />,
      },
    ],
  },
  {
    category: "Edit PDF",
    tools: [
      {
        name: "Rotate PDF",
        icon: <RefreshCw size={20} className="text-purple-500" />,
      },
      {
        name: "Add page numbers",
        icon: <PlusSquare size={20} className="text-purple-500" />,
      },
      {
        name: "Add watermark",
        icon: <Shield size={20} className="text-purple-500" />,
      },
      {
        name: "Crop PDF",
        icon: <Scissors size={20} className="text-purple-500" />,
      },
      {
        name: "Edit PDF",
        icon: <PenSquare size={20} className="text-purple-500" />,
      },
    ],
  },
  {
    category: "PDF Security",
    tools: [
      {
        name: "Unlock PDF",
        icon: <Unlock size={20} className="text-blue-500" />,
      },
      {
        name: "Protect PDF",
        icon: <Lock size={20} className="text-blue-500" />,
      },
      {
        name: "Sign PDF",
        icon: <PenSquare size={20} className="text-blue-500" />,
      },
      { name: "Redact PDF", icon: <Eye size={20} className="text-blue-500" /> },
      {
        name: "Compare PDF",
        icon: <ArrowRightLeft size={20} className="text-blue-500" />,
      },
    ],
  },
];

// A single tool item component for the dropdown
const ToolItem = ({ icon, name }) => (
  <Link
    href="#"
    className="flex items-center p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
  >
    <span className="mr-3">{icon}</span>
    <span className="text-sm font-medium text-gray-700">{name}</span>
  </Link>
);

// The main App component which is the Navbar
export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileSubMenu, setOpenMobileSubMenu] = useState(null);

  const convertToPdfTools = pdfTools.find(
    (section) => section.category === "Convert to PDF"
  ).tools;
  const convertFromPdfTools = pdfTools.find(
    (section) => section.category === "Convert from PDF"
  ).tools;

  const toggleMobileSubMenu = (menu) => {
    setOpenMobileSubMenu(openMobileSubMenu === menu ? null : menu);
  };

  return (
    <div className="bg-gray-50  font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Left Section: Logo */}
            <Link href="/" className="flex items-center space-x-2 cursor-pointer">
              {/* <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div> */}
              <span className="text-2xl font-bold text-gray-800">Nymos</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link
                href="#"
                className="text-sm font-semibold text-gray-600 hover:text-red-500"
              >
                MERGE PDF
              </Link>
              <Link
                href="#"
                className="text-sm font-semibold text-gray-600 hover:text-red-500"
              >
                SPLIT PDF
              </Link>
              <Link
                href="#"
                className="text-sm font-semibold text-gray-600 hover:text-red-500"
              >
                COMPRESS PDF
              </Link>
              <div className="relative group">
                <Link
                  href="#"
                  className="text-sm font-semibold text-gray-600 hover:text-red-500 flex items-center"
                >
                  CONVERT PDF <ChevronDown className="w-4 h-4 ml-1" />
                </Link>
                <div className="absolute z-10 hidden group-hover:block bg-white shadow-2xl rounded-xl mt-3 p-6 w-max left-1/2 -translate-x-1/2">
                  <div className="grid grid-cols-2 gap-x-12">
                    <div className="space-y-3">
                      <h3 className="text-xs font-bold uppercase text-gray-400 tracking-wider">
                        Convert to PDF
                      </h3>
                      <div className="space-y-2">
                        {convertToPdfTools.map((tool) => (
                          <ToolItem key={tool.name} {...tool} />
                        ))}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xs font-bold uppercase text-gray-400 tracking-wider">
                        Convert from PDF
                      </h3>
                      <div className="space-y-2">
                        {convertFromPdfTools.map((tool) => (
                          <ToolItem key={tool.name} {...tool} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <button className="text-sm font-semibold text-red-500 flex items-center">
                  ALL PDF TOOLS <ChevronDown className="w-4 h-4 ml-1" />
                </button>
                <div className="absolute z-20 left-1/2 -translate-x-1/2 mt-3 p-8 bg-white rounded-xl shadow-2xl w-max opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-opacity duration-300">
                  <div className="grid grid-cols-4 lg:grid-cols-6 gap-x-12 gap-y-6">
                    {pdfTools.map((section) => (
                      <div key={section.category} className="space-y-3">
                        <h3 className="text-xs font-bold uppercase text-gray-400 tracking-wider">
                          {section.category}
                        </h3>
                        <div className="space-y-2">
                          {section.tools.map((tool) => (
                            <ToolItem key={tool.name} {...tool} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </nav>

            {/* Right Section (Desktop): Auth and Other Icons */}
            <div className="hidden md:flex items-center space-x-4">
              <Link
                href="#"
                className="text-sm font-semibold text-gray-600 hover:text-red-500"
              >
                Log in
              </Link>
              <Link
                href="#"
                className="px-4 py-2 text-sm font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600"
              >
                Sign up
              </Link>

            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden bg-white shadow-lg border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link
                href="#"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-500 hover:bg-gray-50"
              >
                MERGE PDF
              </Link>
              <Link
                href="#"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-500 hover:bg-gray-50"
              >
                SPLIT PDF
              </Link>
              <Link
                href="#"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-red-500 hover:bg-gray-50"
              >
                COMPRESS PDF
              </Link>

              <div>
                <button
                  onClick={() => toggleMobileSubMenu("convert")}
                  className="w-full flex justify-between items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50"
                >
                  <span>CONVERT PDF</span>
                  <ChevronDown
                    className={`transform transition-transform ${
                      openMobileSubMenu === "convert" ? "rotate-180" : ""
                    }`}
                    size={20}
                  />
                </button>
                {openMobileSubMenu === "convert" && (
                  <div className="pl-4 pt-2 space-y-2">
                    <h3 className="px-3 text-sm font-bold uppercase text-gray-500 tracking-wider">
                      Convert to PDF
                    </h3>
                    {convertToPdfTools.map((tool) => (
                      <ToolItem key={tool.name} {...tool} />
                    ))}
                    <h3 className="px-3 pt-2 text-sm font-bold uppercase text-gray-500 tracking-wider">
                      Convert from PDF
                    </h3>
                    {convertFromPdfTools.map((tool) => (
                      <ToolItem key={tool.name} {...tool} />
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleMobileSubMenu("all")}
                  className="w-full flex justify-between items-center px-3 py-2 rounded-md text-base font-medium text-red-500 hover:bg-gray-50"
                >
                  <span>ALL PDF TOOLS</span>
                  <ChevronDown
                    className={`transform transition-transform ${
                      openMobileSubMenu === "all" ? "rotate-180" : ""
                    }`}
                    size={20}
                  />
                </button>
                {openMobileSubMenu === "all" && (
                  <div className="pl-4 pt-2 space-y-4">
                    {pdfTools.map((section) => (
                      <div key={section.category}>
                        <h3 className="px-3 text-sm font-bold uppercase text-gray-500 tracking-wider">
                          {section.category}
                        </h3>
                        <div className="mt-2 space-y-1">
                          {section.tools.map((tool) => (
                            <ToolItem key={tool.name} {...tool} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="pt-4 pb-3 border-t border-gray-200">
              <div className="px-5 flex items-center space-x-4">
                <Link
                  href="#"
                  className="flex-1 w-full text-center px-4 py-2 text-sm font-semibold text-gray-600 hover:text-red-500 border border-gray-300 rounded-lg"
                >
                  Log in
                </Link>
                <Link
                  href="#"
                  className="flex-1 w-full text-center px-4 py-2 text-sm font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600"
                >
                  Sign up
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}

