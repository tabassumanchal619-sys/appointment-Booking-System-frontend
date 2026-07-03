function About() {
  return (
    <div className="max-w-5xl mx-auto p-6">

      <h1 className="text-4xl font-bold text-pink-500">
        About Us
      </h1>

      <p className="text-gray-600 mt-4 leading-relaxed">
        Welcome to our Appointment Booking System.  
        This platform allows users to easily book appointments for different services in a fast and organized way.
      </p>

      <div className="mt-8 grid md:grid-cols-2 gap-6">

        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold text-pink-500">
            Our Mission
          </h2>

          <p className="text-gray-600 mt-2">
            To simplify appointment scheduling and make service booking easier for everyone using modern web technology.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold text-pink-500">
            Our Vision
          </h2>

          <p className="text-gray-600 mt-2">
            To build a smart, scalable booking system that can be used in real-world businesses like salons, clinics, and offices.
          </p>
        </div>

      </div>
    </div>
  );
}

export default About;