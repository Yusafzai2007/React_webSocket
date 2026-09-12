import React, { useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { send_Messages } from "../Services/Messages/messages";

function SendMessage() {
  const [message, setMessage] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  const { id: receiverId } = useParams();

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // Image only
    if (!file.type.startsWith("image/")) {
      alert("Please select an image");
      return;
    }

    setImage(file);

    // Preview
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
  };

  const removeImage = () => {
    setImage(null);

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImagePreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSend = async () => {
    if (!message.trim() && !image) return;

    try {
      console.log("Receiver ID:", receiverId);
      console.log("Message:", message);
      console.log("Image:", image);

      const data = await send_Messages(
        receiverId,
        message.trim(),
        image
      );

      console.log("Message sent:", data);

      setMessage("");
      removeImage();

      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    } catch (error) {
      console.log("Send message error:", error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChange = (e) => {
    setMessage(e.target.value);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";

      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  };

  return (
    <div className="shrink-0 bg-[#1F2C33] px-4 py-2.5 border-t border-[#2B3945]">

      {/* IMAGE PREVIEW */}
      {imagePreview && (
        <div className="mb-2 relative w-fit">

          <img
            src={imagePreview}
            alt="Preview"
            className="w-24 h-24 object-cover rounded-lg"
          />

          <button
            type="button"
            onClick={removeImage}
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center"
          >
            ×
          </button>

        </div>
      )}

      <div className="flex items-center gap-2 max-w-full">

        {/* EMOJI */}
        <button
          type="button"
          className="text-[#AEBAC1] hover:text-white p-1.5 rounded-full hover:bg-[#2B3945] transition-colors flex-shrink-0"
        >
          😊
        </button>

        {/* ATTACHMENT */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="text-[#AEBAC1] hover:text-white p-1.5 rounded-full hover:bg-[#2B3945] transition-colors flex-shrink-0"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
            />
          </svg>
        </button>

        {/* HIDDEN FILE INPUT */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />

        {/* INPUT */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            rows="1"
            placeholder="Type a message"
            value={message}
            onChange={handleChange}
            onKeyDown={handleKeyPress}
            className="w-full resize-none bg-[#2B3945] text-[#E9EDEF] placeholder:text-[#AEBAC1] rounded-lg px-4 py-2.5 outline-none focus:ring-1 focus:ring-[#00A884] transition-all duration-300 text-sm max-h-32 leading-relaxed"
            style={{ minHeight: "44px" }}
          />
        </div>

        {/* SEND / VOICE */}
        {message.trim() || image ? (
          <button
            type="button"
            onClick={handleSend}
            className="bg-[#00A884] hover:bg-[#008F72] text-white p-2.5 rounded-full cursor-pointer transition-all duration-300 flex-shrink-0 shadow-lg"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        ) : (
          <button
            type="button"
            className="bg-[#00A884] cursor-pointer hover:bg-[#008F72] text-white p-2.5 rounded-full transition-all duration-300 flex-shrink-0"
          >
            🎤
          </button>
        )}

      </div>
    </div>
  );
}

export default SendMessage;