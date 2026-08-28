const BASE_URL = "http://localhost:8000/api/v1/webSocket";

export const single_users = async (id) => {
  const response = await fetch(`${BASE_URL}/singleUser/${id}`);

  console.log("singleUser status:", response.status);
  console.log("singleUser content-type:", response.headers.get("content-type"));

  const data = await response.json();

  return data;
};

export const get_Messages = async (id) => {
  const url = `${BASE_URL}/get-messages/${id}`;
  console.log("Messages URL:", url);
  const response = await fetch(url, {
    method: "GET",
    credentials: "include",
  });
  const data = await response.json();
  console.log("Messages API response:", data);
  return data;
};

export const send_Messages = async (receiverId, message, image) => {
  const url = `${BASE_URL}/create-messages/${receiverId}`;

  console.log("Messages URL:", url);

  const formData = new FormData();

  formData.append("message", message);

  if (image) {
    formData.append("userImg", image);
  }

  const response = await fetch(url, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  const data = await response.json();

  console.log("Send Message Response:", data);

  if (!response.ok) {
    throw new Error(data?.message || "Message send failed");
  }

  return data;
};

// Add this to your existing service file
  
export const delete_Message = async (messageId) => {
  const url = `${BASE_URL}/Delete_Message/${messageId}`;

  console.log("Delete Message URL:", url);

  const response = await fetch(url, {
    method: "DELETE",
    credentials: "include",
  });

  const contentType = response.headers.get("content-type");

  let data;

  if (contentType?.includes("application/json")) {
    data = await response.json();
  } else {
    const text = await response.text();
    console.log("Non-JSON response:", text);
    throw new Error(`Server returned ${response.status}`);
  }

  console.log("Delete Message Response:", data);

  if (!response.ok) {
    throw new Error(data?.message || "Message deletion failed");
  }

  return data;
};
