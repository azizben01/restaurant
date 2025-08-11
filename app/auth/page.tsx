"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AuthPage() {
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    setIsLoading(true);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Store username in localStorage (in a real app, this would be a proper session)
    localStorage.setItem("cappuccino_username", username.trim());

    // Redirect to main user page
    router.push("/user");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-6">
            <h1 className="text-4xl font-bold text-amber-800">
              ☕ The Cappuccino
            </h1>
          </Link>
          <h2 className="text-2xl font-bold text-amber-800 mb-2">
            Get Started
          </h2>
          <p className="text-amber-700">
            Create your profile to start earning rewards!
          </p>
        </div>

        {/* Auth Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-amber-800 mb-2"
              >
                Choose a Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-colors"
                required
                minLength={3}
                maxLength={20}
              />
              <p className="text-sm text-amber-600 mt-2">
                You can change this username later in your profile settings.
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading || !username.trim()}
              className="w-full bg-amber-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-amber-700 disabled:bg-amber-400 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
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
                  Creating Profile...
                </span>
              ) : (
                "Create Profile & Continue"
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-amber-600 hover:text-amber-800 text-sm font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 text-center">
          <div className="bg-amber-100 rounded-lg p-4">
            <h3 className="font-semibold text-amber-800 mb-2">
              What happens next?
            </h3>
            <p className="text-sm text-amber-700">
              After creating your profile, you'll be able to play games, earn
              points, and convert them into exclusive coupons and advantages at
              The Cappuccino!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
