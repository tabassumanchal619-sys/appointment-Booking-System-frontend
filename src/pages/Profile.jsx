import { useEffect, useState } from "react";
import { getProfile } from "../services/profileService";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await getProfile();
      setUser(response.user);
    } catch (error) {
      console.error("Failed to load profile:", error);
    }
  };

  if (!user) {
    return (
      <div className="text-center py-20 text-gray-500">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <div className="bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-4xl font-bold text-pink-500 text-center mb-8">
          My Profile
        </h1>

        <div className="space-y-6">
          <div>
            <h2 className="text-gray-500 font-semibold">Name</h2>
            <p className="text-lg">{user.name}</p>
          </div>

          <div>
            <h2 className="text-gray-500 font-semibold">Email</h2>
            <p className="text-lg">{user.email}</p>
          </div>

          <div>
            <h2 className="text-gray-500 font-semibold">Role</h2>
            <p className="text-lg capitalize">{user.role}</p>
          </div>

          <div>
            <h2 className="text-gray-500 font-semibold">Member Since</h2>
            <p className="text-lg">
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;