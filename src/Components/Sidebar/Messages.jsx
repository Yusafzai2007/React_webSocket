import React, { useEffect, useState } from "react";
import { get_Messages, single_users } from "../Services/Messages/messages";
import { useParams } from "react-router-dom";
import { current_login_user } from "../Services/User/userService";

function Messages() {
  const [messages, setmessages] = useState([]);
  const [singleUser, setsingleUser] = useState({});
  const [CURRENTDATA, setcurrentUserdata] = useState({});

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

  return (
    <div className="w-full">
      <div className="flex flex-col gap-4 p-5">
        {messages.map((msg) => {
          // Check current logged-in user
          const isCurrentUser =
            String(msg.senderId) === String(CURRENTDATA?._id);

          return (
            <div
              key={msg._id}
              className={`flex items-end gap-2 max-w-[75%] ${
                isCurrentUser ? "self-end" : "self-start"
              }`}
            >
              {/* =========================
                  OTHER USER IMAGE - LEFT
              ========================== */}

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

              {/* =========================
                  MESSAGE CONTENT
              ========================== */}

              <div className={isCurrentUser ? "text-right" : "text-left"}>
                {/* MESSAGE BUBBLE */}

                <div
                  className={`text-white px-3 py-2 shadow-lg ${
                    isCurrentUser
                      ? "bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-2xl rounded-br-sm"
                      : "bg-slate-700 rounded-2xl rounded-bl-sm"
                  }`}
                >
                  {/* =========================
                      MESSAGE IMAGE
                  ========================== */}

                  {msg.userImg && (
                    <img
                      src={msg.userImg}
                      alt="Message attachment"
                      className="max-w-[250px] max-h-[250px] w-auto h-auto rounded-lg object-cover mb-2"
                    />
                  )}

                  {/* =========================
                      MESSAGE TEXT
                  ========================== */}

                  {msg.message && (
                    <p className="text-sm break-words">{msg.message}</p>
                  )}
                </div>

                {/* =========================
                    MESSAGE TIME
                ========================== */}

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

              {/* =========================
                  CURRENT USER IMAGE - RIGHT
              ========================== */}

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
