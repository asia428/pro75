export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-6 bg-red-500 text-white shadow-md">
        <h1 className="text-2xl font-extrabold tracking-tight">FoodExpress</h1>
        <nav className="hidden md:flex space-x-6 font-medium">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Menu</a>
          <a href="#" className="hover:underline">Offers</a>
          <a href="#" className="hover:underline">Contact</a>
        </nav>
        <button className="px-4 py-2 bg-yellow-400 text-red-600 rounded-lg font-semibold hover:bg-yellow-300">
          Order Now
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-10 py-16 bg-gradient-to-r from-red-500 to-yellow-400 text-white">
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Hot & Fresh Food <br /> Delivered <span className="text-yellow-200">Fast!</span>
          </h2>
          <p className="text-lg max-w-md">
            Order your favorite meals from top restaurants and get them delivered in minutes.
          </p>
          <div className="flex space-x-4">
            <button className="px-6 py-3 bg-white text-red-600 font-bold rounded-lg hover:bg-gray-100">
              Explore Menu
            </button>
            <button className="px-6 py-3 border-2 border-white rounded-lg font-semibold hover:bg-white hover:text-red-600">
              Learn More
            </button>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
          <img 
            src="pic 1.jfif" 
            alt="Burger Delivery"
            className="w-80 md:w-96 rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Curved Divider */}
      <div className="bg-yellow-400 h-16 rounded-b-[50%]"></div>

      {/* Features Section */}
      <section className="px-10 py-20 bg-yellow-50 text-center">
        <h3 className="text-3xl font-bold text-red-600 mb-10">Why Choose FoodExpress?</h3>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Feature 1 */}
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h4 className="text-xl font-bold text-red-500">Fast Delivery</h4>
            <p className="text-gray-600 mt-2">Get your food delivered hot and fresh in just minutes.</p>
          </div>
          {/* Feature 2 */}
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h4 className="text-xl font-bold text-red-500">Best Restaurants</h4>
            <p className="text-gray-600 mt-2">Order from the most popular restaurants in your city.</p>
          </div>
          {/* Feature 3 */}
          <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h4 className="text-xl font-bold text-red-500">Exclusive Offers</h4>
            <p className="text-gray-600 mt-2">Enjoy amazing discounts and deals every day.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-red-500 py-6 text-center text-white mt-10">
        <p>&copy; {new Date().getFullYear()} FoodExpress. All rights reserved.</p>
      </footer>
    </div>
  );
}
