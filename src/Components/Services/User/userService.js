const BASE_URL = "http://localhost:8000/api/v1/webSocket";

export const signupUser = async (userdata) => {
  const response = await fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userdata),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Signup failed");
  }
  return data;
};

export const loginUser = async (userdata) => {
  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(userdata),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Signup failed");
  }
  return data;
};

export const otp_data = async (userdata) => {
  try {
    const response = await fetch(`${BASE_URL}/verifyotp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userdata),
    });

    const data = await response.json();

    if (!response.ok) {
      // Throw with status code for better error handling
      throw new Error(
        data.message || `Error ${response.status}: ${response.statusText}`,
      );
    }
    return data;
  } catch (error) {
    // Handle network errors
    if (error.name === "TypeError" && error.message === "Failed to fetch") {
      throw new Error("Network error. Please check your connection.");
    }
    throw error;
  }
};

export const get_Users = async () => {
  const url = `${BASE_URL}/get_user`
  
  const response=await fetch(url,{
    credentials:"include"
  })

  if (!response.ok) {
    throw new Error("failed to fetch data");
  }

  const data = await response.json();
  return data;
};

export const current_login_user = async () => {
  const response = await fetch(`${BASE_URL}/current_user`, {
    method: "GET",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to get current user");
  }

  const data = await response.json();
  return data;
};

// UserService.js mein yeh function add karo

export const logoutUser = async () => {
  try {
    const response = await fetch(`${BASE_URL}/logout`, {
      method: "POST",
      credentials: "include", // Important: cookies clear karne ke liye
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Logout failed");
    }

    return data;
  } catch (error) {
    if (error.name === "TypeError" && error.message === "Failed to fetch") {
      throw new Error("Network error. Please check your connection.");
    }
    throw error;
  }
};


