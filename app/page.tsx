import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-orange-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-5">
            <h1 className="text-3xl font-extrabold text-amber-800 tracking-tight flex items-center gap-2">
              ☕ <span>The Cappuccino</span>
            </h1>
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="/restaurant"
                className="text-amber-700 hover:text-amber-900 font-medium transition-colors"
              >
                Restaurant
              </Link>
              <Link
                href="/auth"
                className="text-amber-700 hover:text-amber-900 font-medium transition-colors"
              >
                Get Started
              </Link>
              <Link
                href="/admin-auth"
                className="text-amber-700 hover:text-amber-900 font-medium text-xs opacity-50 hover:opacity-100 transition-opacity"
              >
                Admin
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center animate-fadeIn">
          <h1 className="text-4xl md:text-6xl font-extrabold text-amber-900 leading-tight mb-6">
            Welcome to{" "}
            <span className="bg-amber-100 px-3 rounded-lg">The Cappuccino</span>
          </h1>
          <p className="text-lg md:text-xl text-amber-700 max-w-3xl mx-auto mb-10">
            Experience the perfect blend of{" "}
            <span className="font-semibold">delicious food</span>, exciting{" "}
            <span className="font-semibold">games</span>, and amazing rewards.
            Play, earn, and enjoy exclusive perks at our cafe.
          </p>

          {/* Get Started Button */}
          <div className="mb-16">
            <Link
              href="/auth"
              className="inline-block bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-amber-700 transition-all transform hover:scale-105 shadow-xl"
            >
              🚀 Get Started Now
            </Link>
            <p className="text-amber-600 mt-4 text-base md:text-lg">
              Create your profile today & start earning rewards instantly.
            </p>
          </div>

          {/* Features Section */}
          <section className="mt-20">
            <h2 className="text-3xl font-bold text-amber-900 mb-12">
              Why Choose The Cappuccino?
            </h2>
            <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
              {[
                {
                  icon: "☕",
                  title: "Premium Coffee",
                  desc: "Handcrafted beverages made with the finest beans.",
                },
                {
                  icon: "🎯",
                  title: "Daily Games",
                  desc: "Fun games to play and earn rewards.",
                },
                {
                  icon: "🎁",
                  title: "Exclusive Rewards",
                  desc: "Convert points to coupons & VIP perks.",
                },
                {
                  icon: "🌟",
                  title: "Great Experience",
                  desc: "Warm atmosphere & excellent service.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-semibold text-amber-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-amber-700 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* How It Works Section */}
          <section className="mt-24">
            <h2 className="text-3xl font-bold text-amber-900 mb-12">
              How It Works
            </h2>
            <div className="grid gap-10 md:grid-cols-3">
              {[
                {
                  step: "Step 1",
                  icon: "👤",
                  title: "Create Profile",
                  desc: "Provide a username to get started — change anytime!",
                },
                {
                  step: "Step 2",
                  icon: "🎮",
                  title: "Play Games",
                  desc: "Complete daily games to earn points & rewards.",
                },
                {
                  step: "Step 3",
                  icon: "🎁",
                  title: "Enjoy Rewards",
                  desc: "Convert points into coupons & exclusive advantages.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-semibold text-amber-800 mb-1">
                    {item.step}: {item.title}
                  </h3>
                  <p className="text-amber-700 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
