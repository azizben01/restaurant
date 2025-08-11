"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Mock data - in a real app, this would come from a database
const dailyGames = [
  {
    id: 1,
    name: "Coffee Quiz",
    description: "Test your coffee knowledge and earn points!",
    points: 50,
    difficulty: "Easy",
    image: "☕",
    completed: false,
  },
  {
    id: 2,
    name: "Memory Match",
    description: "Match coffee-related cards to win rewards",
    points: 75,
    difficulty: "Medium",
    image: "🧠",
    completed: false,
  },
  {
    id: 3,
    name: "Word Scramble",
    description: "Unscramble coffee-related words",
    points: 100,
    difficulty: "Hard",
    image: "📝",
    completed: false,
  },
  {
    id: 4,
    name: "Daily Trivia",
    description: "Answer today's trivia question about coffee",
    points: 25,
    difficulty: "Easy",
    image: "❓",
    completed: false,
  },
];

const userProfile = {
  name: "John Doe",
  phone: "+1 (555) 123-4567",
  email: "john.doe@example.com",
  points: 1250,
  coupons: 3,
  memberSince: "2024-01-15",
};

export default function UserPage() {
  const [activeTab, setActiveTab] = useState("games");
  const [games, setGames] = useState(dailyGames);
  const [profile, setProfile] = useState(userProfile);
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated
    const username = localStorage.getItem("cappuccino_username");
    if (!username) {
      router.push("/auth");
      return;
    }
  }, [router]);

  const handleGameComplete = (gameId: number) => {
    setGames(
      games.map((game) =>
        game.id === gameId ? { ...game, completed: true } : game
      )
    );
    setProfile({
      ...profile,
      points: profile.points + games.find((g) => g.id === gameId)!.points,
    });
  };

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
                className="text-amber-700 hover:text-amber-900 font-medium border-b-2 border-amber-600"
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
                className="text-amber-700 hover:text-amber-900 font-medium"
              >
                Profile
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-800 mb-4">
            Games & Rewards
          </h1>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto">
            Play daily games, earn points, and convert them into exclusive
            coupons and advantages!
          </p>
        </div>

        {/* User Stats */}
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

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => setActiveTab("games")}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === "games"
                  ? "bg-amber-600 text-white"
                  : "text-amber-700 hover:bg-amber-100"
              }`}
            >
              Daily Games
            </button>
          </div>

          {/* Games Tab */}
          {activeTab === "games" && (
            <div>
              <h2 className="text-2xl font-bold text-amber-800 mb-6">
                Daily Games
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {games.map((game) => (
                  <div
                    key={game.id}
                    className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200"
                  >
                    <div className="text-4xl mb-4 text-center">
                      {game.image}
                    </div>
                    <h3 className="text-xl font-bold text-amber-800 mb-2">
                      {game.name}
                    </h3>
                    <p className="text-amber-700 mb-4">{game.description}</p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-sm text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
                        {game.difficulty}
                      </span>
                      <span className="text-lg font-bold text-amber-600">
                        {game.points} pts
                      </span>
                    </div>
                    {game.completed ? (
                      <div className="text-center">
                        <span className="text-green-600 font-medium">
                          ✓ Completed
                        </span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleGameComplete(game.id)}
                        className="w-full bg-amber-600 text-white py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                      >
                        Play Now
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="text-center">
          <Link
            href="/rewards"
            className="inline-block bg-amber-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors mr-4"
          >
            View Rewards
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
