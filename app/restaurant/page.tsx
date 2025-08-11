import Link from "next/link";

// Mock data - in a real app, this would come from a database
const menuItems = [
  {
    id: 1,
    name: "Classic Cappuccino",
    description: "Rich espresso topped with foamy milk and a sprinkle of cocoa",
    price: "$4.50",
    category: "Coffee",
    image: "☕",
  },
  {
    id: 2,
    name: "Caramel Latte",
    description: "Smooth espresso with steamed milk and caramel syrup",
    price: "$5.00",
    category: "Coffee",
    image: "🥤",
  },
  {
    id: 3,
    name: "Chocolate Croissant",
    description: "Buttery croissant filled with rich chocolate",
    price: "$3.50",
    category: "Pastries",
    image: "🥐",
  },
  {
    id: 4,
    name: "Avocado Toast",
    description:
      "Sourdough toast with fresh avocado, cherry tomatoes, and microgreens",
    price: "$8.50",
    category: "Breakfast",
    image: "🥑",
  },
  {
    id: 5,
    name: "Caesar Salad",
    description: "Fresh romaine lettuce with parmesan cheese and croutons",
    price: "$12.00",
    category: "Salads",
    image: "🥗",
  },
  {
    id: 6,
    name: "Grilled Chicken Panini",
    description:
      "Grilled chicken with mozzarella, pesto, and sun-dried tomatoes",
    price: "$14.00",
    category: "Sandwiches",
    image: "🥪",
  },
];

const advertisements = [
  {
    id: 1,
    title: "Happy Hour Special!",
    description: "50% off all coffee drinks from 2-5 PM daily",
    image: "🎉",
    validUntil: "2024-12-31",
  },
  {
    id: 2,
    title: "Weekend Brunch",
    description:
      "Join us every weekend for our special brunch menu with live music",
    image: "🎵",
    validUntil: "2024-12-31",
  },
  {
    id: 3,
    title: "Student Discount",
    description: "20% off for students with valid ID",
    image: "🎓",
    validUntil: "2024-12-31",
  },
];

export default function RestaurantPage() {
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
                className="text-amber-700 hover:text-amber-900 font-medium border-b-2 border-amber-600"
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
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-800 mb-4">
            Welcome to The Cappuccino
          </h1>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto">
            Discover our delicious menu, exciting promotions, and warm
            atmosphere. Every visit is a new adventure!
          </p>
        </div>

        {/* Advertisements Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-amber-800 mb-8 text-center">
            Current Promotions
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {advertisements.map((ad) => (
              <div
                key={ad.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="text-4xl mb-4 text-center">{ad.image}</div>
                <h3 className="text-xl font-bold text-amber-800 mb-2">
                  {ad.title}
                </h3>
                <p className="text-amber-700 mb-4">{ad.description}</p>
                <div className="text-sm text-amber-600">
                  Valid until: {new Date(ad.validUntil).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Menu Section */}
        <section>
          <h2 className="text-3xl font-bold text-amber-800 mb-8 text-center">
            Our Menu
          </h2>

          {/* Menu Categories */}
          <div className="mb-8">
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "All",
                "Coffee",
                "Pastries",
                "Breakfast",
                "Salads",
                "Sandwiches",
              ].map((category) => (
                <button
                  key={category}
                  className="px-6 py-2 rounded-full bg-amber-600 text-white font-medium hover:bg-amber-700 transition-colors"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="text-4xl mb-4 text-center">{item.image}</div>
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
                  <button className="bg-amber-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors">
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="mt-20 text-center">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-amber-800 mb-4">
              Ready to Play and Earn?
            </h2>
            <p className="text-amber-700 mb-6">
              Join our games and rewards program to earn exclusive coupons and
              advantages!
            </p>
            <Link
              href="/user"
              className="inline-block bg-amber-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-amber-700 transition-colors"
            >
              Start Playing Games
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-amber-800 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">The Cappuccino</h3>
            <p className="text-amber-200">
              Where great food meets great fun! ☕🎮
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
