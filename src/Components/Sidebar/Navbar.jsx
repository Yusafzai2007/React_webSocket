import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { single_users } from "../Services/Messages/messages";
import SendMessage from "./SendMessage";
import Messages from "./Messages";

function Navbar() {
  const [singleUser, setsingleUser] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      singledata(id);
    }
  }, [id]);

  async function singledata(id) {
    try {
      const data = await single_users(id);
      setsingleUser(data.data);
    } catch (error) {
      console.log("single data error", error);
    }
  }

  const getInitials = (name) => {
    if (!name) return "?";
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  };

  return (
    <div className="h-screen flex flex-col bg-[#0B141A]">
      {/* Header */}
      <header className="px-4 py-3 bg-[#202C33] flex items-center justify-between shrink-0 border-b border-[#2B3945]">
        <div className="flex items-center gap-3 min-w-0">
          <button 
            onClick={() => navigate(-1)}
            className="lg:hidden text-[#AEBAC1] hover:text-white p-1 rounded-full hover:bg-[#2B3945] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>

          <div className="relative w-10 h-10 flex-shrink-0">
            {singleUser?.userImg ? (
              <img src={singleUser.userImg} className="w-full h-full rounded-full object-cover" alt="User" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-[#00A884] flex items-center justify-center text-white font-semibold text-sm">
                {getInitials(singleUser.userName)}
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-medium text-[#E9EDEF] truncate text-base">{singleUser?.userName || "Unknown User"}</p>
            <p className="text-xs text-[#00A884] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full inline-block bg-[#00A884]"></span>
              Online
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button className="text-[#AEBAC1] hover:text-white p-2 rounded-full hover:bg-[#2B3945] transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button className="text-[#AEBAC1] hover:text-white p-2 rounded-full hover:bg-[#2B3945] transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </button>
          <button className="text-[#AEBAC1] hover:text-white p-2 rounded-full hover:bg-[#2B3945] transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-[#0B141A]">
        <Messages />
      </div>

      {/* Send Message */}
      <SendMessage />
    </div>
  );
}

export default Navbar;