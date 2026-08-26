import React from "react";

function CallsPanel() {

  return (
    <div className="flex-1 h-full flex flex-col bg-[#0B141A]">
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-[#1F2C33] flex items-center justify-center mb-5">
          <svg className="w-10 h-10 text-[#AEBAC1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </div>

        {/* Title */}
        <h2 className="text-[#E9EDEF] text-xl font-light mb-2">
          Voice and video calling is now available
        </h2>

        {/* Description */}
        <p className="text-[#AEBAC1] text-sm text-center max-w-md mb-6">
          Now you can make and join calls on WhatsApp Web.
        </p>

        {/* Go to Calls Button */}
        <button className="bg-[#00A884] hover:bg-[#008F72] text-white font-medium px-6 py-2.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl text-sm">
          Go to Calls
        </button>
      </div>

      {/* Bottom Actions Bar */}
      <div className="bg-[#1F2C33] border-t border-[#2B3945] px-4 py-3">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {/* Send Document */}
          <button className="flex flex-col items-center gap-1 text-[#AEBAC1] hover:text-white transition-colors group">
            <div className="p-2 rounded-full hover:bg-[#2B3945] transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-[10px]">Document</span>
          </button>

          {/* Add Contact */}
          <button className="flex flex-col items-center gap-1 text-[#AEBAC1] hover:text-white transition-colors group">
            <div className="p-2 rounded-full hover:bg-[#2B3945] transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <span className="text-[10px]">Add contact</span>
          </button>

          {/* New Call */}
          <button className="flex flex-col items-center gap-1 text-[#AEBAC1] hover:text-white transition-colors group">
            <div className="p-2 rounded-full hover:bg-[#2B3945] transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <span className="text-[10px]">New call</span>
          </button>

          {/* Ask Meta AI */}
          <button className="flex flex-col items-center gap-1 text-[#AEBAC1] hover:text-white transition-colors group">
            <div className="p-2 rounded-full hover:bg-[#2B3945] transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <span className="text-[10px]">Ask Meta AI</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CallsPanel;