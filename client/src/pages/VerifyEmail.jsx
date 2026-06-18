// src/pages/VerifyEmail.jsx
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import api from "../utils/api";

export default function VerifyEmail() {
  const [params]            = useSearchParams();
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = params.get("token");
    if (!token) { setStatus("error"); setMessage("Verification token is missing."); return; }

    api.get(`/auth/verify-email?token=${token}`)
      .then((res) => { setStatus("success"); setMessage(res.data.message); })
      .catch((err) => {
        setStatus("error");
        setMessage(err.response?.data?.message || "Verification failed.");
      });
  }, []);

  const icons = {
    loading: (
      <div className="w-12 h-12 rounded-full border-2 border-ink border-t-transparent animate-spin mx-auto" />
    ),
    success: (
      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
        <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
    ),
    error: (
      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto">
        <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
    ),
  };

  return (
    <div className="min-h-screen bg-paper flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="font-serif text-3xl text-ink">The Blog</span>
        </div>

        <div className="card text-center space-y-4">
          {icons[status]}
          <h2 className="font-semibold text-ink text-lg">
            {status === "loading" && "Verifying your email…"}
            {status === "success" && "Email verified!"}
            {status === "error"   && "Verification failed"}
          </h2>
          <p className="text-muted text-sm">{message}</p>

          {status !== "loading" && (
            <Link to="/login" className="btn-primary block mt-4 text-center">
              Go to login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}