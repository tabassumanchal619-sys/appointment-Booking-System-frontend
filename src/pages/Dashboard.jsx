import { Link } from "react-router-dom";

function Dashboard() {
  const userName = localStorage.getItem("userName") || "User";

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold text-center text-pink-500">
        Welcome, {userName} 👋
      </h1>

      <p className="text-center text-gray-500 mt-3 mb-10">
        Manage your appointments from one place.
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        <Link
          to="/services"
          className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-xl transition"
        >
          <h2 className="text-2xl font-bold text-pink-500">
            Browse Services
          </h2>

          <p className="mt-3 text-gray-500">
            View all available services.
          </p>
        </Link>

        <Link
          to="/my-appointments"
          className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-xl transition"
        >
          <h2 className="text-2xl font-bold text-pink-500">
            My Appointments
          </h2>

          <p className="mt-3 text-gray-500">
            View and manage your appointments.
          </p>
        </Link>

        <Link
          to="/profile"
          className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-xl transition"
        >
          <h2 className="text-2xl font-bold text-pink-500">
            My Profile
          </h2>

          <p className="mt-3 text-gray-500">
            View your account information.
          </p>
        </Link>

        <Link
          to="/"
          className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-xl transition"
        >
          <h2 className="text-2xl font-bold text-pink-500">
            Home
          </h2>

          <p className="mt-3 text-gray-500">
            Return to the home page.
          </p>
        </Link>

      </div>
    </div>
  );
}

export default Dashboard;