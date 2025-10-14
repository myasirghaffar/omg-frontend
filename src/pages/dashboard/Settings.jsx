import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { CiLogin } from "react-icons/ci";

const Settings = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Input styling constants (matching Contact.jsx)
  const inputBase =
    "w-full rounded-xl bg-transparent text-gray-200 placeholder-gray-500 border border-primary-500/20 focus:outline-none focus:ring-1 focus:ring-primary-500/40 focus:border-primary-500/40 px-4 py-2.5 font-['Poppins']";
  const inputGradient =
    "linear-gradient(135deg, rgba(255, 217, 0, 0.11) 50%, rgba(0, 0, 0, 0.24) 90%)";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    alert("Profile updated! (This is a demo)");
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert("Password updated! (This is a demo)");
    setFormData({
      ...formData,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#0A0E17] p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-primary-500 font-['Poppins']">Settings</h1>
        <p className="text-gray-300 mt-2 font-['Poppins']">Manage your account settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Settings */}
        <div 
          className="relative overflow-hidden rounded-xl border border-primary-500/30 bg-black/30 backdrop-blur-sm p-6 md:p-8 shadow-lg"
          style={{
            background: "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.1) 0%, rgba(0, 0, 0, 0.8) 100%)",
          }}
        >
          <h2 className="text-lg md:text-xl font-semibold text-primary-500 mb-6 font-['Poppins']">
            Profile Information
          </h2>
          <form onSubmit={handleProfileSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2 font-['Poppins']">Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={inputBase}
                style={{ background: inputGradient }}
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2 font-['Poppins']">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={inputBase}
                style={{ background: inputGradient }}
                placeholder="Enter your email"
              />
            </div>
            <div className="pt-2">
              <button
                type="submit"
                className="bg-primary-500 text-black px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-primary-500/90 transition font-['Poppins'] font-medium"
              >
                Update Profile
                <CiLogin className="ml-2 h-5 w-5" />
              </button>
            </div>
          </form>
        </div>

        {/* Password Settings */}
        <div 
          className="relative overflow-hidden rounded-xl border border-primary-500/30 bg-black/30 backdrop-blur-sm p-6 md:p-8 shadow-lg"
          style={{
            background: "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.1) 0%, rgba(0, 0, 0, 0.8) 100%)",
          }}
        >
          <h2 className="text-lg md:text-xl font-semibold text-primary-500 mb-6 font-['Poppins']">
            Change Password
          </h2>
          <form onSubmit={handlePasswordSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2 font-['Poppins']">Current Password</label>
              <input
                type="password"
                name="currentPassword"
                value={formData.currentPassword}
                onChange={handleChange}
                className={inputBase}
                style={{ background: inputGradient }}
                placeholder="Enter current password"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2 font-['Poppins']">New Password</label>
              <input
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                className={inputBase}
                style={{ background: inputGradient }}
                placeholder="Enter new password"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2 font-['Poppins']">Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={inputBase}
                style={{ background: inputGradient }}
                placeholder="Confirm new password"
              />
            </div>
            <div className="pt-2">
              <button
                type="submit"
                className="bg-primary-500 text-black px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-primary-500/90 transition font-['Poppins'] font-medium"
              >
                Update Password
                <CiLogin className="ml-2 h-5 w-5" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Account Settings */}
      <div 
        className="mt-8 relative overflow-hidden rounded-xl border border-primary-500/30 bg-black/30 backdrop-blur-sm p-6 md:p-8 shadow-lg"
        style={{
          background: "linear-gradient(125.6deg,rgba(0, 0, 0, 0.8) 0%, rgba(255, 215, 0, 0.1) 0%, rgba(0, 0, 0, 0.8) 100%)",
        }}
      >
        <h2 className="text-lg md:text-xl font-semibold text-primary-500 mb-6 font-['Poppins']">
          Account Settings
        </h2>
        <div className="space-y-6">
          <div className="flex items-center justify-between py-4 border-b border-gray-700/50">
            <div>
              <h3 className="font-medium text-gray-200 font-['Poppins']">Email Notifications</h3>
              <p className="text-sm text-gray-400 font-['Poppins']">
                Receive email updates about your account
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>

          <div className="flex items-center justify-between py-4 border-b border-gray-700/50">
            <div>
              <h3 className="font-medium text-gray-200 font-['Poppins']">
                Two-Factor Authentication
              </h3>
              <p className="text-sm text-gray-400 font-['Poppins']">
                Add an extra layer of security to your account
              </p>
            </div>
            <button className="bg-transparent text-white border border-white px-4 py-2 rounded-lg hover:bg-white hover:text-[#0A0E17] transition font-['Poppins'] font-medium">
              Enable
            </button>
          </div>

          <div className="flex items-center justify-between py-4">
            <div>
              <h3 className="font-medium text-red-400 font-['Poppins']">Delete Account</h3>
              <p className="text-sm text-gray-400 font-['Poppins']">
                Permanently delete your account and all data
              </p>
            </div>
            <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition font-['Poppins'] font-medium">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
