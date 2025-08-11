"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface UserProfile {
  username: string;
  name: string;
  phone: string;
  email: string;
  points: number;
  coupons: number;
  memberSince: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>({
    username: "",
    name: "John Doe",
    phone: "+1 (555) 123-4567",
    email: "john.doe@example.com",
    points: 1250,
    coupons: 3,
    memberSince: "2024-01-15",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<UserProfile>(profile);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated
    const username = localStorage.getItem("cappuccino_username");
    if (!username) {
      router.push("/auth");
      return;
    }

    // Update profile with stored username
    setProfile((prev) => ({ ...prev, username }));
    setEditedProfile((prev) => ({ ...prev, username }));
  }, [router]);

  const handleEdit = () => {
    setIsEditing(true);
    setEditedProfile(profile);
  };

  const handleSave = async () => {
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setProfile(editedProfile);
    setIsEditing(false);
    setIsLoading(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedProfile(profile);
  };

  const handleInputChange = (field: keyof UserProfile, value: string) => {
    setEditedProfile((prev) => ({ ...prev, [field]: value }));
  };

  if (!profile.username) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-amber-700">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/" className="flex-shrink-0">
                <h1 className="text-3xl font-bold text-amber-800">
                  ☕ The Cappuccino
                </h1>
              </Link>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link
                href="/restaurant"
                className="text-amber-700 hover:text-amber-900 font-medium"
              >
                Restaurant
              </Link>
              <Link
                href="/user"
                className="text-amber-700 hover:text-amber-900 font-medium"
              >
                Games
              </Link>
              <Link
                href="/rewards"
                className="text-amber-700 hover:text-amber-900 font-medium"
              >
                Rewards
              </Link>
              <Link
                href="/profile"
                className="text-amber-700 hover:text-amber-900 font-medium border-b-2 border-amber-600"
              >
                Profile
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-amber-800 mb-4">My Profile</h1>
          <p className="text-xl text-amber-700">
            Manage your account and view your progress
          </p>
        </div>

        {/* Profile Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">
              {profile.points}
            </div>
            <div className="text-amber-700">Total Points</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">
              {profile.coupons}
            </div>
            <div className="text-amber-700">Available Coupons</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">
              {Math.floor(profile.points / 100)}
            </div>
            <div className="text-amber-700">Coupons to Earn</div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-amber-800">
              Profile Information
            </h2>
            {!isEditing && (
              <button
                onClick={handleEdit}
                className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors"
              >
                Edit Profile
              </button>
            )}
          </div>

          <div className="space-y-6">
            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-amber-800 mb-2">
                Username
              </label>
              <input
                type="text"
                value={editedProfile.username}
                onChange={(e) => handleInputChange("username", e.target.value)}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors"
              />
              <p className="text-sm text-amber-600 mt-1">
                This is how other users will see you
              </p>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-amber-800 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={editedProfile.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-amber-800 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={editedProfile.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-amber-800 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={editedProfile.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-colors"
              />
            </div>

            {/* Member Since */}
            <div>
              <label className="block text-sm font-medium text-amber-800 mb-2">
                Member Since
              </label>
              <input
                type="text"
                value={editedProfile.memberSince}
                disabled
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
              />
            </div>

            {/* Action Buttons */}
            {isEditing && (
              <div className="flex space-x-4 pt-4">
                <button
                  onClick={handleSave}
                  disabled={isLoading}
                  className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 disabled:bg-amber-400 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? "Saving..." : "Save Changes"}
                </button>
                <button
                  onClick={handleCancel}
                  className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 text-center">
          <Link
            href="/user"
            className="inline-block bg-amber-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors mr-4"
          >
            Play Games
          </Link>
          <Link
            href="/restaurant"
            className="inline-block bg-white text-amber-700 px-6 py-3 rounded-lg font-medium border-2 border-amber-600 hover:bg-amber-50 transition-colors"
          >
            Visit Restaurant
          </Link>
        </div>
      </main>
    </div>
  );
}
