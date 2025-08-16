import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken"); // from login
    if (!token) {
      window.location.href = "/login";
      return;
    }

    axios.get("http://localhost:5000/api/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`
      },
      withCredentials: true
    })
    .then(res => setUser(res.data))
    .catch(err => {
      console.error(err);
      window.location.href = "/login";
    });
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Welcome, {user.username} 👋</h1>
      <p>Email: {user.email}</p>
    </div>
  );
}
// frontend/src/utils/axiosInstance.js