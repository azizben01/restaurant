"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface UserProfile {
  username: string;
  name: string;
  phone: string;
  email: string;
  points: number;
  coupons: number;
  memberSince: string;
}

export default function RewardsPage() {
  const [profile, setProfile] = useState<UserProfile>({
    username: "",
    name: "John Doe",
    phone: "+1 (555) 123-4567",
    email: "john.doe@example.com",
    points: 1250,
    coupons: 3,
    memberSince: "2024-01-15",
  });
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
  }, [router]);

  const handleConvertPoints = () => {
    if (profile.points >= 100) {
      const newCoupons = Math.floor(profile.points / 100);
      const remainingPoints = profile.points % 100;

      setProfile((prev) => ({
        ...prev,
        points: remainingPoints,
        coupons: prev.coupons + newCoupons,
      }));
    }
  };

  if (!profile.username) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-amber-700">Loading rewards...</p>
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
                className="text-amber-700 hover:text-amber-900 font-medium border-b-2 border-amber-600"
              >
                Rewards
              </Link>
              <Link
                href="/profile"
                className="text-amber-700 hover:text-amber-900 font-medium"
              >
                Profile
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-amber-800 mb-4">
            Rewards & Coupons
          </h1>
          <p className="text-xl text-amber-700">
            Convert your points to exclusive rewards and advantages
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">
              {profile.points}
            </div>
            <div className="text-amber-700">Available Points</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">
              {profile.coupons}
            </div>
            <div className="text-amber-700">Active Coupons</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">
              {Math.floor(profile.points / 100)}
            </div>
            <div className="text-amber-700">Coupons to Earn</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">
              {Math.floor(profile.points / 100) * 100}
            </div>
            <div className="text-amber-700">Points to Convert</div>
          </div>
        </div>

        {/* Points Conversion */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-amber-800 mb-6">
            Convert Points to Coupons
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-amber-800 mb-4">
                Conversion Rate
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-amber-50 rounded-lg">
                  <span className="text-amber-700">100 Points</span>
                  <span className="text-amber-600 font-semibold">
                    = 1 Coupon
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-amber-50 rounded-lg">
                  <span className="text-amber-700">500 Points</span>
                  <span className="text-amber-600 font-semibold">
                    = 5 Coupons
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-amber-50 rounded-lg">
                  <span className="text-amber-700">1000 Points</span>
                  <span className="text-amber-600 font-semibold">
                    = 10 Coupons
                  </span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-amber-800 mb-4">
                Quick Convert
              </h3>
              <div className="bg-amber-50 rounded-lg p-6">
                <p className="text-amber-700 mb-4">
                  You can convert {Math.floor(profile.points / 100)} coupons
                  right now!
                </p>
                <button
                  onClick={handleConvertPoints}
                  disabled={profile.points < 100}
                  className="w-full bg-amber-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-amber-700 disabled:bg-amber-400 disabled:cursor-not-allowed transition-colors"
                >
                  Convert {Math.floor(profile.points / 100)} Coupons
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Available Coupons */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-amber-800 mb-6">
            Your Coupons
          </h2>
          {profile.coupons > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: profile.coupons }, (_, i) => (
                <div
                  key={i}
                  className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200"
                >
                  <div className="text-4xl mb-4 text-center">🎫</div>
                  <h3 className="text-xl font-bold text-amber-800 mb-2">
                    Free Coffee
                  </h3>
                  <p className="text-amber-700 mb-4">
                    Any coffee drink of your choice, up to $6.00 value
                  </p>
                  <div className="text-center">
                    <button className="bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors">
                      Use Coupon
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎫</div>
              <h3 className="text-xl font-semibold text-amber-800 mb-2">
                No Coupons Yet
              </h3>
              <p className="text-amber-700 mb-6">
                Play games to earn points and convert them to coupons!
              </p>
              <Link
                href="/user"
                className="bg-amber-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors"
              >
                Play Games
              </Link>
            </div>
          )}
        </div>

        {/* Special Offers */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-amber-800 mb-6">
            Special Member Offers
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-xl p-6 border-2 border-amber-300">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-xl font-bold text-amber-800 mb-2">
                Happy Hour Special
              </h3>
              <p className="text-amber-700 mb-4">
                50% off all coffee drinks from 2-5 PM daily for members
              </p>
              <span className="inline-block bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                Active
              </span>
            </div>
            <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-xl p-6 border-2 border-amber-300">
              <div className="text-4xl mb-4">🎵</div>
              <h3 className="text-xl font-bold text-amber-800 mb-2">
                Weekend Brunch
              </h3>
              <p className="text-amber-700 mb-4">
                Special brunch menu with live music every weekend
              </p>
              <span className="inline-block bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="text-center">
          <Link
            href="/user"
            className="inline-block bg-amber-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors mr-4"
          >
            Play Games
          </Link>
          <Link
            href="/profile"
            className="inline-block bg-white text-amber-700 px-6 py-3 rounded-lg font-medium border-2 border-amber-600 hover:bg-amber-50 transition-colors mr-4"
          >
            View Profile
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
