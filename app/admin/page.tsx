"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Mock data - in a real app, this would come from a database
const menuItems = [
  {
    id: 1,
    name: "Classic Cappuccino",
    description: "Rich espresso topped with foamy milk and a sprinkle of cocoa",
    price: "$4.50",
    category: "Coffee",
    image: "☕",
    available: true,
  },
  {
    id: 2,
    name: "Caramel Latte",
    description: "Smooth espresso with steamed milk and caramel syrup",
    price: "$5.00",
    category: "Coffee",
    image: "🥤",
    available: true,
  },
  {
    id: 3,
    name: "Chocolate Croissant",
    description: "Buttery croissant filled with rich chocolate",
    price: "$3.50",
    category: "Pastries",
    image: "🥐",
    available: false,
  },
];

const games = [
  {
    id: 1,
    name: "Coffee Quiz",
    description: "Test your coffee knowledge and earn points!",
    points: 50,
    difficulty: "Easy",
    active: true,
    dailyLimit: 1,
  },
  {
    id: 2,
    name: "Memory Match",
    description: "Match coffee-related cards to win rewards",
    points: 75,
    difficulty: "Medium",
    active: true,
    dailyLimit: 1,
  },
  {
    id: 3,
    name: "Word Scramble",
    description: "Unscramble coffee-related words",
    points: 100,
    difficulty: "Hard",
    active: false,
    dailyLimit: 1,
  },
];

const advertisements = [
  {
    id: 1,
    title: "Happy Hour Special!",
    description: "50% off all coffee drinks from 2-5 PM daily",
    image: "🎉",
    active: true,
    startDate: "2024-01-01",
    endDate: "2024-12-31",
  },
  {
    id: 2,
    title: "Weekend Brunch",
    description:
      "Join us every weekend for our special brunch menu with live music",
    image: "🎵",
    active: true,
    startDate: "2024-01-01",
    endDate: "2024-12-31",
  },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [menuItemsData, setMenuItemsData] = useState(menuItems);
  const [gamesData, setGamesData] = useState(games);
  const [adsData, setAdsData] = useState(advertisements);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formType, setFormType] = useState("");
  const router = useRouter();

  useEffect(() => {
    // Check if user is admin authenticated
    const isAdmin = localStorage.getItem("cappuccino_admin");
    if (!isAdmin) {
      router.push("/admin-auth");
      return;
    }
  }, [router]);

  const handleToggleAvailability = (id: number, type: string) => {
    if (type === "menu") {
      setMenuItemsData(
        menuItemsData.map((item) =>
          item.id === id ? { ...item, available: !item.available } : item
        )
      );
    } else if (type === "game") {
      setGamesData(
        gamesData.map((game) =>
          game.id === id ? { ...game, active: !game.active } : game
        )
      );
    } else if (type === "ad") {
      setAdsData(
        adsData.map((ad) => (ad.id === id ? { ...ad, active: !ad.active } : ad))
      );
    }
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
                className="text-amber-700 hover:text-amber-900 font-medium"
              >
                Games & Rewards
              </Link>
              <Link
                href="/admin"
                className="text-amber-700 hover:text-amber-900 font-medium border-b-2 border-amber-600"
              >
                Admin
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-800 mb-4">
            Admin Dashboard
          </h1>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto">
            Manage your restaurant's menu, games, advertisements, and operations
            from one central location.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">
              {menuItemsData.length}
            </div>
            <div className="text-amber-700">Menu Items</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">
              {gamesData.length}
            </div>
            <div className="text-amber-700">Active Games</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">
              {adsData.length}
            </div>
            <div className="text-amber-700">Advertisements</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-amber-600 mb-2">1,250</div>
            <div className="text-amber-700">Total Users</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex flex-wrap space-x-4 mb-6">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === "dashboard"
                  ? "bg-amber-600 text-white"
                  : "text-amber-700 hover:bg-amber-100"
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab("menu")}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === "menu"
                  ? "bg-amber-600 text-white"
                  : "text-amber-700 hover:bg-amber-100"
              }`}
            >
              Menu Management
            </button>
            <button
              onClick={() => setActiveTab("games")}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === "games"
                  ? "bg-amber-600 text-white"
                  : "text-amber-700 hover:bg-amber-100"
              }`}
            >
              Games
            </button>
            <button
              onClick={() => setActiveTab("ads")}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                activeTab === "ads"
                  ? "bg-amber-600 text-white"
                  : "text-amber-700 hover:bg-amber-100"
              }`}
            >
              Advertisements
            </button>
          </div>

          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div>
              <h2 className="text-2xl font-bold text-amber-800 mb-6">
                Quick Overview
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-amber-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-amber-800 mb-4">
                    Recent Activity
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-amber-700">
                        New user registered
                      </span>
                      <span className="text-sm text-amber-600">2 min ago</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-amber-700">Game completed</span>
                      <span className="text-sm text-amber-600">5 min ago</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-amber-700">Coupon redeemed</span>
                      <span className="text-sm text-amber-600">10 min ago</span>
                    </div>
                  </div>
                </div>
                <div className="bg-amber-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-amber-800 mb-4">
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        setActiveTab("menu");
                        setShowAddForm(true);
                        setFormType("menu");
                      }}
                      className="w-full bg-amber-600 text-white py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                    >
                      Add Menu Item
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("games");
                        setShowAddForm(true);
                        setFormType("game");
                      }}
                      className="w-full bg-amber-600 text-white py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                    >
                      Add New Game
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab("ads");
                        setShowAddForm(true);
                        setFormType("ad");
                      }}
                      className="w-full bg-amber-600 text-white py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                    >
                      Create Advertisement
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Menu Management Tab */}
          {activeTab === "menu" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-amber-800">
                  Menu Management
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(true);
                    setFormType("menu");
                  }}
                  className="bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                >
                  Add Menu Item
                </button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuItemsData.map((item) => (
                  <div
                    key={item.id}
                    className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200"
                  >
                    <div className="text-4xl mb-4 text-center">
                      {item.image}
                    </div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-amber-800">
                        {item.name}
                      </h3>
                      <span className="text-lg font-bold text-amber-600">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-amber-700 mb-4">{item.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
                        {item.category}
                      </span>
                      <button
                        onClick={() =>
                          handleToggleAvailability(item.id, "menu")
                        }
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          item.available
                            ? "bg-green-600 text-white hover:bg-green-700"
                            : "bg-red-600 text-white hover:bg-red-700"
                        }`}
                      >
                        {item.available ? "Available" : "Unavailable"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Games Tab */}
          {activeTab === "games" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-amber-800">
                  Games Management
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(true);
                    setFormType("game");
                  }}
                  className="bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                >
                  Add New Game
                </button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gamesData.map((game) => (
                  <div
                    key={game.id}
                    className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200"
                  >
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
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-amber-600">
                        Daily Limit: {game.dailyLimit}
                      </span>
                      <button
                        onClick={() =>
                          handleToggleAvailability(game.id, "game")
                        }
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          game.active
                            ? "bg-green-600 text-white hover:bg-green-700"
                            : "bg-red-600 text-white hover:bg-red-700"
                        }`}
                      >
                        {game.active ? "Active" : "Inactive"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Advertisements Tab */}
          {activeTab === "ads" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-amber-800">
                  Advertisement Management
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(true);
                    setFormType("ad");
                  }}
                  className="bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                >
                  Create Advertisement
                </button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {adsData.map((ad) => (
                  <div
                    key={ad.id}
                    className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200"
                  >
                    <div className="text-4xl mb-4 text-center">{ad.image}</div>
                    <h3 className="text-xl font-bold text-amber-800 mb-2">
                      {ad.title}
                    </h3>
                    <p className="text-amber-700 mb-4">{ad.description}</p>
                    <div className="text-sm text-amber-600 mb-4">
                      <div>
                        Start: {new Date(ad.startDate).toLocaleDateString()}
                      </div>
                      <div>
                        End: {new Date(ad.endDate).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <button
                        onClick={() => handleToggleAvailability(ad.id, "ad")}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          ad.active
                            ? "bg-green-600 text-white hover:bg-green-700"
                            : "bg-red-600 text-white hover:bg-red-700"
                        }`}
                      >
                        {ad.active ? "Active" : "Inactive"}
                      </button>
                      <button className="bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors">
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-amber-800 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">The Cappuccino</h3>
            <p className="text-amber-200">
              Where great food meets great fun! ☕🎮
            </p>
            <div className="mt-6 text-amber-200">
              <p>&copy; 2024 The Cappuccino. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
