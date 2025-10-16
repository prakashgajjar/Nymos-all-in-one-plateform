import { Facebook, Globe, Linkedin, Twitter } from 'lucide-react';
import React from 'react'

const Footer = () => (
    <footer className="bg-white border-t border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-4">
                     <div className="flex items-center space-x-2">
                        {/* <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">N</span>
                        </div> */}
                        <span className="text-2xl font-bold text-gray-800">Nymos</span>
                    </div>
                    <p className="text-gray-600 text-sm">All your tools in one place.</p>
                </div>
                <div>
                    <h3 className="font-semibold text-gray-800 mb-4">Nymos</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-600 hover:text-red-500 text-sm">Home</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-red-500 text-sm">Features</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-red-500 text-sm">Pricing</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-red-500 text-sm">Tools</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-gray-800 mb-4">Solutions</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-600 hover:text-red-500 text-sm">Business</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-red-500 text-sm">Education</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-gray-800 mb-4">Company</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-600 hover:text-red-500 text-sm">About us</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-red-500 text-sm">Contact</a></li>
                        <li><a href="#" className="text-gray-600 hover:text-red-500 text-sm">Privacy Policy</a></li>
                    </ul>
                </div>
            </div>
            <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center">
                <div className="flex space-x-4 mb-4 sm:mb-0">
                    <a href="#" className="text-gray-500 hover:text-red-500"><Twitter /></a>
                    <a href="#" className="text-gray-500 hover:text-red-500"><Facebook /></a>
                    <a href="#" className="text-gray-500 hover:text-red-500"><Linkedin /></a>
                </div>
                 <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Globe size={16} />
                    <span>English</span>
                </div>
                 <p className="text-sm text-gray-600 mt-4 sm:mt-0">&copy; {new Date().getFullYear()} Nymos - All rights reserved.</p>
            </div>
        </div>
    </footer>
);

export default Footer