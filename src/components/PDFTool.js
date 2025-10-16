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
  Youtube,
  Music,
  Instagram,
  Film,
  Facebook,
} from "lucide-react";
const PDFTools = [
  {
    category: "Organize PDF",
    tools: [
      {
        name: "Merge PDF",
        icon: <Combine size={32} className="text-red-500" />,
        description: "Combine PDFs in the order you want with the easiest PDF merger available."
      },
      { name: "Split PDF", icon: <Split size={32} className="text-red-500" />, description: "Separate one page or a whole set for easy conversion into independent PDF files." },
      {
        name: "Remove pages",
        icon: <Scissors size={32} className="text-red-500" />,
        description: "Remove one or multiple pages from your PDF."
      },
      {
        name: "Extract pages",
        icon: <Layers size={32} className="text-orange-500" />,
        description: "Extract specific pages from a PDF file."
      },
      {
        name: "Organize PDF",
        icon: <FileText size={32} className="text-orange-500" />,
        description: "Sort, add, and remove PDF pages."
      },
      {
        name: "Scan to PDF",
        icon: <ScanLine size={32} className="text-red-500" />,
        description: "Scan documents directly to PDF format."
      },
    ],
  },
  {
    category: "Optimize PDF",
    tools: [
      {
        name: "Compress PDF",
        icon: <FileArchive size={32} className="text-green-500" />,
        description: "Reduce file size while optimizing for maximal PDF quality."
      },
      {
        name: "Repair PDF",
        icon: <Settings size={32} className="text-green-500" />,
        description: "Repair a damaged or corrupt PDF."
      },
      {
        name: "OCR PDF",
        icon: <Search size={32} className="text-green-500" />,
        description: "Recognize text in a scanned PDF."
      },
    ],
  },
  {
    category: "Convert to PDF",
    tools: [
      {
        name: "JPG to PDF",
        icon: <FileImage size={32} className="text-yellow-500" />,
        description: "Convert JPG images to PDF."
      },
      {
        name: "WORD to PDF",
        icon: <FileText size={32} className="text-blue-500" />,
        description: "Convert WORD documents to PDF."
      },
      {
        name: "POWERPOINT to PDF",
        icon: <Presentation size={32} className="text-orange-500" />,
        description: "Convert POWERPOINT presentations to PDF."
      },
      {
        name: "EXCEL to PDF",
        icon: <FileSpreadsheet size={32} className="text-green-500" />,
        description: "Convert EXCEL spreadsheets to PDF."
      },
      {
        name: "HTML to PDF",
        icon: <Copy size={32} className="text-purple-500" />,
        description: "Convert webpages in HTML to PDF."
      },
    ],
  },
  {
    category: "Convert from PDF",
    tools: [
      {
        name: "PDF to JPG",
        icon: <ImageIcon size={32} className="text-yellow-500" />,
        description: "Convert each PDF page into a JPG."
      },
      {
        name: "PDF to WORD",
        icon: <FileText size={32} className="text-blue-500" />,
        description: "Easily convert your PDF files into easy to edit DOC and DOCX documents."
      },
      {
        name: "PDF to POWERPOINT",
        icon: <Presentation size={32} className="text-orange-500" />,
        description: "Turn your PDF files into easy to edit PPT and PPTX slideshows."
      },
      {
        name: "PDF to EXCEL",
        icon: <FileSpreadsheet size={32} className="text-green-500" />,
        description: "Pull data straight from PDFs into EXCEL spreadsheets."
      },
      {
        name: "PDF to PDF/A",
        icon: <FileKey2 size={32} className="text-red-500" />,
        description: "Transform your PDF to an ISO-standardized version for long-term archiving."
      },
    ],
  },
  {
    category: "Edit PDF",
    tools: [
      {
        name: "Rotate PDF",
        icon: <RefreshCw size={32} className="text-purple-500" />,
        description: "Rotate your PDFs the way you need them."
      },
      {
        name: "Add page numbers",
        icon: <PlusSquare size={32} className="text-purple-500" />,
        description: "Easily insert page numbers into your PDF."
      },
      {
        name: "Add watermark",
        icon: <Shield size={32} className="text-purple-500" />,
        description: "Stamp an image or text over your PDF in seconds."
      },
      {
        name: "Crop PDF",
        icon: <Scissors size={32} className="text-purple-500" />,
        description: "Select an area and crop your PDF pages."
      },
      {
        name: "Edit PDF",
        icon: <PenSquare size={32} className="text-purple-500" />,
        description: "Add text, images, shapes or freehand annotations to a PDF.",
        isNew: true
      },
    ],
  },
  {
    category: "PDF Security",
    tools: [
      {
        name: "Unlock PDF",
        icon: <Unlock size={32} className="text-blue-500" />,
        description: "Remove PDF password security."
      },
      {
        name: "Protect PDF",
        icon: <Lock size={32} className="text-blue-500" />,
        description: "Protect PDF files with a password."
      },
      {
        name: "Sign PDF",
        icon: <PenSquare size={32} className="text-blue-500" />,
        description: "Sign your PDF documents with a digital signature."
      },
      { name: "Redact PDF", icon: <Eye size={32} className="text-blue-500" />, description: "Permanently remove sensitive information from PDFs." },
      {
        name: "Compare PDF",
        icon: <ArrowRightLeft size={32} className="text-blue-500" />,
        description: "Compare two PDF files to see the differences."
      },
    ],
  },
  {
    category: "Media Downloader",
    tools: [
      {
        name: "YouTube Downloader",
        icon: <Youtube size={32} className="text-red-600" />,
        description: "Download videos from YouTube in various formats."
      },
      {
        name: "Spotify Downloader",
        icon: <Music size={32} className="text-green-500" />,
        description: "Download tracks and playlists from Spotify."
      },
      {
        name: "Instagram Downloader",
        icon: <Instagram size={32} className="text-pink-500" />,
        description: "Save posts, stories, and reels from Instagram."
      },
      {
        name: "TikTok Downloader",
        icon: <Film size={32} className="text-black" />,
        description: "Download TikTok videos without watermarks."
      },
      {
        name: "Facebook Downloader",
        icon: <Facebook size={32} className="text-blue-600" />,
        description: "Save videos and stories from Facebook."
      }
    ]
  },
];

export default PDFTools;