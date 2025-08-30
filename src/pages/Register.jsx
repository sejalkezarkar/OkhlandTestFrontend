import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    dateOfBirth: "",   // ✅ matches backend field name
    gender: "",
    address: "",
    city: "",
    state: "",
    loginId: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("✅ Employee registered successfully!");
        navigate("/");
      } else {
        const errorData = await response.json();
        alert("❌ Error: " + (errorData.message || "Registration failed"));
      }
    } catch (error) {
      console.error("Error:", error);
      alert("❌ Failed to connect to backend");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-black">
      <div className="w-full max-w-md bg-gray-900 rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-center text-indigo-400">
          Employee Registration
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Full Name"
            value={formData.name} onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700 focus:ring focus:ring-indigo-500" />

          <input type="date" name="dateOfBirth"
            value={formData.dateOfBirth} onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700 focus:ring focus:ring-indigo-500" />

          <select name="gender" value={formData.gender} onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700">
            <option value="">Select Gender</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>

          <textarea name="address" placeholder="Address"
            value={formData.address} onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700" />

          <input type="text" name="city" placeholder="City"
            value={formData.city} onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700" />

          <input type="text" name="state" placeholder="State"
            value={formData.state} onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700" />

          <input type="text" name="loginId" placeholder="Login ID"
            value={formData.loginId} onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700" />

          <input type="password" name="password" placeholder="Password"
            value={formData.password} onChange={handleChange}
            className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700" />

          <button type="submit"
            className="w-full py-2 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-bold">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
