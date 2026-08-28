import React, { useEffect, useState } from "react";
import {
  get_Messages,
  single_users,
  delete_Message,
} from "../Services/Messages/messages";
import { useParams } from "react-router-dom";
import { current_login_user } from "../Services/User/userService";

function Messages() {
  const [messages, setmessages] = useState([]);
  const [singleUser, setsingleUser] = useState({});
  const [CURRENTDATA, setcurrentUserdata] = useState({});
  const [deletingId, setDeletingId] = useState(null);
  const [hoveredMessageId, setHoveredMessageId] = useState(null);

  const { id } = useParams();

  useEffect(() => {
    if (id) {
      Messagesdata(id);
      navbarImg(id);
    }

    currentuserdata();
  }, [id]);

  // Get all messages
  async function Messagesdata(id) {
    try {
      const data = await get_Messages(id);
      console.log("get messages data:", data);
      setmessages(Array.isArray(data?.data) ? data.data : []);
    } catch (error) {
      console.log("messages error:", error);
      setmessages([]);
    }
  }

  // Get receiver/user data
  async function navbarImg(id) {
    try {
      const data = await single_users(id);
      console.log("single user:", data);
      setsingleUser(data?.data || {});
    } catch (error) {
      console.log("single data error:", error);
      setsingleUser({});
    }
  }

  // Get current logged-in user
  async function currentuserdata() {
    try {
      const data = await current_login_user();
      console.log("CURRENT LOGIN USER:", data);
      setcurrentUserdata(data?.data || {});
    } catch (error) {
      console.log("current user error:", error);
      setcurrentUserdata({});
    }
  }

  // Delete message handler
  const handleDeleteMessage = async (messageId) => {
    if (!window.confirm("Are you sure you want to delete this message?")) {
      return;
    }

    setDeletingId(messageId);

    try {
      await delete_Message(messageId);

      setmessages((prevMessages) =>
        prevMessages.filter((msg) => msg._id !== messageId),
      );

      console.log("Message deleted successfully");
    } catch (error) {
      console.log("Delete message error:", error);
      alert("Failed to delete message. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-col gap-4 p-5">
        {messages.map((msg) => {
          const isCurrentUser = String(msg.senderId) === String(CURRENTDATA?._id);
          const isHovered = hoveredMessageId === msg._id;

          return (
            <div
              key={msg._id}
              className={`flex items-end gap-2 max-w-[75%] relative ${
                isCurrentUser ? "self-end" : "self-start"
              }`}
              onMouseEnter={() => setHoveredMessageId(msg._id)}
              onMouseLeave={() => setHoveredMessageId(null)}
            >
              {!isCurrentUser &&
                (singleUser?.userImg ? (
                  <img
                    src={singleUser.userImg}
                    className="w-7 h-7 rounded-full object-cover flex-shrink-0"
                    alt="User"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-slate-600 flex items-center justify-center text-white flex-shrink-0">
                    U
                  </div>
                ))}

              <div className={isCurrentUser ? "text-right" : "text-left"}>
                <div
                  className={`text-white px-3 py-2 shadow-lg relative ${
                    isCurrentUser
                      ? "bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-2xl rounded-br-sm"
                      : "bg-slate-700 rounded-2xl rounded-bl-sm"
                  }`}
                >
                  {msg.userImg && (
                    <img
                      src={msg.userImg}
                      alt="Message attachment"
                      className="max-w-[250px] max-h-[250px] w-auto h-auto rounded-lg object-cover mb-2"
                    />
                  )}

                  {msg.message && (
                    <p className="text-sm break-words">{msg.message}</p>
                  )}

                  {/* Delete button - only visible on hover for current user's messages */}
                  {isCurrentUser && isHovered && (
                    <button
                      onClick={() => handleDeleteMessage(msg._id)}
                      disabled={deletingId === msg._id}
                      className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 rounded-full p-1.5 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Delete message"
                    >
                      {deletingId === msg._id ? (
                        <svg
                          className="animate-spin h-3 w-3 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                      ) : (
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      )}
                    </button>
                  )}
                </div>

                <p
                  className={`text-[10px] text-slate-400 mt-1 ${
                    isCurrentUser ? "mr-1" : "ml-1"
                  }`}
                >
                  {new Date(msg.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>

              {isCurrentUser &&
                (CURRENTDATA?.userImg ? (
                  <img
                    src={CURRENTDATA.userImg}
                    className="w-7 h-7 rounded-full object-cover flex-shrink-0"
                    alt="You"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-slate-600 flex items-center justify-center text-white flex-shrink-0">
                    C
                  </div>
                ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Messages;