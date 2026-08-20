import React from 'react'

function UserMessages() {
  return (
    <div>
<header
  className="px-5 sm:px-7 py-4 border-b border-slate-800/50 bg-gradient-to-r from-slate-800 to-slate-800 backdrop-blur-xl shadow-lg flex items-center justify-between flex-shrink-0"
>
  <div className="flex items-center gap-4">
    <div className="relative w-14 h-14">
      <img
        src="https://i.pravatar.cc/150?img=12"
        alt="Ahmed Khan"
        className="w-full h-full rounded-2xl object-cover shadow-lg border-2 border-slate-500/50"
      />
    </div>

    <div className="space-y-1">
      <p className="font-bold text-white text-xl sm:text-2xl tracking-tight">
        Ahmed Khan
      </p>

      <p className="text-sm flex items-center gap-2">
        <span className="w-2 h-2 rounded-full inline-block bg-emerald-400 animate-pulse"></span>
        <span className="text-emerald-400">Online</span>
      </p>
    </div>
  </div>

  <div className="flex items-center gap-5 text-slate-300">
    <button
      type="button"
      className="hover:text-white transition-colors duration-300 transform hover:scale-110"
    >
      <i className="fas fa-video text-lg"></i>
    </button>

    <button
      type="button"
      className="hover:text-white transition-colors duration-300 transform hover:scale-110"
    >
      <i className="fas fa-phone-alt text-lg"></i>
    </button>

    <button
      type="button"
      className="hover:text-white transition-colors duration-300 transform hover:scale-110"
    >
      <i className="fas fa-ellipsis-v text-lg"></i>
    </button>
  </div>
</header>    </div>
  )
}

export default UserMessages