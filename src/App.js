import React, { useState } from 'react';
import { MessageSquare, Users, Phone, Settings, ArrowLeft, Image } from 'lucide-react';

export default function App() {
  const [name, setName] = useState('Shreyansh shah');
  const [about, setAbout] = useState('Hey there, I am learning from coding monk');
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#111] p-4">
      {/* Main Container mirroring the rounded UI layout */}
      <div className="flex flex-col md:flex-row w-full max-w-full md:max-w-[1200px] max-h-screen md:h-[800px] bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
        
        {/* =========================================================
            1. FAR LEFT SIDEBAR 
           ========================================================= */}
        <div className="w-full md:w-20 bg-[#f4f7fe] flex flex-row md:flex-col items-center md:justify-between py-4 md:py-6 border-b md:border-b-0 md:border-r border-gray-200">
          
          {/* Top Logo Icon */}
          <div className="flex flex-col items-center gap-8 w-full">
            <div className="w-12 h-12 bg-[#b4c6ff] rounded-xl flex items-center justify-center text-[#2563eb] font-bold text-xl cursor-pointer">
              🦜
            </div>
            
            {/* Nav Links */}
            <nav className="flex flex-col gap-6 w-full items-center">
              <button className="p-3 bg-[#3b82f6] text-white rounded-xl shadow-md transition-all">
                <MessageSquare size={22} />
              </button>
              <button className="p-3 text-gray-500 hover:bg-gray-200 rounded-xl transition-all">
                <Users size={22} />
              </button>
              <button className="p-3 text-gray-500 hover:bg-gray-200 rounded-xl transition-all">
                <Phone size={22} />
              </button>
              <div className="w-10 h-[1px] bg-gray-300 my-2"></div>
              <button className="p-3 text-gray-500 hover:bg-gray-200 rounded-xl transition-all">
                <Settings size={22} />
              </button>
            </nav>
          </div>

          {/* Bottom Controls (Toggle & Profile Avatar) */}
          <div className="flex flex-col items-center gap-5 w-full">
            {/* Toggle Switch Container */}
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${isDarkMode ? 'bg-[#3b82f6]' : 'bg-gray-300'}`}
            >
              <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
            
            {/* Left Column Bottom Small Avatar */}
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" 
              alt="User view" 
              className="w-10 h-10 rounded-full object-cover border border-gray-300 cursor-pointer"
            />
          </div>
        </div>

        {/* =========================================================
            2. MIDDLE PANEL (PROFILE MANAGEMENT)
           ========================================================= */}
        <div className="w-full md:w-[320px] bg-[#f8fafc] flex flex-col border-b md:border-b-0 md:border-r border-gray-200 p-4 md:p-6">
          {/* Header Row */}
          <div className="flex items-center gap-4 mb-8">
            <button className="text-gray-600 hover:bg-gray-200 p-1.5 rounded-lg transition-colors">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">Profile</h1>
          </div>

          {/* Profile Circle Avatar Display */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200" 
                alt="Main profile picture" 
                className="w-28 h-28 rounded-full object-cover shadow-md border-2 border-white ring-4 ring-blue-50/50"
              />
            </div>
          </div>

          {/* Input Fields Form block */}
          <div className="flex flex-col gap-6 flex-1">
            
            {/* Input Name field setup */}
            <div className="relative">
              <label className="absolute -top-2.5 left-3 bg-[#f8fafc] px-1 text-xs font-medium text-blue-500">
                Name
              </label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border border-blue-400 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 font-medium"
              />
              <p className="text-[11px] text-gray-400 mt-1.5 ml-1">
                This name is visible to your contacts
              </p>
            </div>

            {/* Input About description field setup */}
            <div className="relative">
              <label className="absolute -top-2.5 left-3 bg-[#f8fafc] px-1 text-xs font-medium text-gray-400">
                About
              </label>
              <textarea 
                rows="4"
                value={about} 
                onChange={(e) => setAbout(e.target.value)}
                className="w-full bg-transparent border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-blue-400 resize-none"
              />
            </div>

            {/* Form Save Button (below About, right-aligned) */}
            <button className="mt-2 py-2.5 px-4 bg-[#f0f4ff] hover:bg-[#e0e9ff] text-blue-600 font-medium rounded-xl text-sm transition-colors border border-blue-100 shadow-sm self-end">
              Save
            </button>
          </div>
        </div>

        {/* =========================================================
            3. RIGHT HERO EMPTY CONVERSATION WINDOW
           ========================================================= */}
        <div className="flex-1 bg-white flex flex-col items-center justify-center relative p-8">
          
          {/* Main graphic component setup */}
          <div className="relative w-64 h-64 flex items-center justify-center mb-6">
            {/* Large Cog/Gear illustration abstraction */}
            <div className="absolute inset-0 text-blue-500 opacity-80 animate-spin-slow">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l-.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/>
              </svg>
            </div>
            
            {/* Center Inner illustration line-art overlay placement dummy */}
            <div className="absolute z-10 w-28 h-28 bg-white rounded-full shadow-inner flex items-center justify-center text-gray-300">
              <Image size={40} className="stroke-1 text-blue-400" />
            </div>
          </div>

          {/* Action Context Info String text items */}
          <p className="text-gray-600 font-medium text-center text-sm tracking-wide">
            Select a conversation or start a{' '}
            <span className="text-blue-600 font-semibold cursor-pointer hover:underline">
              new one
            </span>
          </p>

          {/* Bottom Accent aesthetic thin strip */}
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-400 to-blue-600" />
        </div>

      </div>
    </div>
  );
}