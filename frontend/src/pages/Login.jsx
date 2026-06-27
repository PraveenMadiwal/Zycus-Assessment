import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Truck, LogIn, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      if (email && password) {
        // Store user session
        localStorage.setItem("user", JSON.stringify({ email, role: "operations_admin" }));
        toast.success("Login successful!");
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      toast.error("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl mb-4 shadow-lg">
            <Truck className="text-blue-600" size={36} />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Delivery AI</h1>
          <p className="text-blue-100">Reassignment Engine</p>
        </div>

        {/* Login Form Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome Back</h2>
          <p className="text-slate-600 mb-6">Sign in to manage delivery operations</p>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@delivery.ai"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300" />
                <span className="text-slate-700">Remember me</span>
              </label>
              <a href="#" className="text-blue-600 font-semibold hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-white font-semibold shadow-lg transition hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed mt-6"
            >
              <LogIn size={20} />
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 pt-6 border-t border-slate-200">
            <p className="text-xs text-slate-600 mb-3 font-semibold">Demo Credentials:</p>
            <div className="space-y-2 text-xs">
              <p className="text-slate-600">
                <span className="font-semibold text-slate-700">Email:</span> admin@delivery.ai
              </p>
              <p className="text-slate-600">
                <span className="font-semibold text-slate-700">Password:</span> Any password
              </p>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="space-y-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-white">
            <p className="text-sm font-semibold mb-1">🚚 Manage Agents</p>
            <p className="text-xs text-blue-100">
              Monitor 5 delivery partners and track their real-time status
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-white">
            <p className="text-sm font-semibold mb-1">📦 Track Orders</p>
            <p className="text-xs text-blue-100">
              Monitor 8 active orders and view delivery progress
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-white">
            <p className="text-sm font-semibold mb-1">🤖 AI Suggestions</p>
            <p className="text-xs text-blue-100">
              Get AI-powered reassignment recommendations automatically
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-blue-100 text-xs">
          <p>Spring Boot 3 | AI Enabled Routing Engine</p>
          <p className="mt-1">© 2026 Delivery AI. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
