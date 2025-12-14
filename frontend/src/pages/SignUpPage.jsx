import React, { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  MessageSquare,
  User,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";

const ModernAuthPattern = ({ title, subtitle }) => {
  return (
    <div className="hidden lg:flex items-center justify-center relative overflow-hidden bg-base-200">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent animate-gradient"></div>
      </div>

      <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float-delayed"></div>

      <div className="relative z-10 max-w-md text-center px-8">
        <div className="mb-12 space-y-4">
          <div className="backdrop-blur-xl bg-base-100/40 border border-base-content/10 rounded-3xl p-6 shadow-2xl animate-slide-in">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-content font-bold">
                A
              </div>
              <div className="flex-1 text-left">
                <p className="text-base-content font-medium mb-1">
                  Alex Turner
                </p>
                <p className="text-base-content/70 text-sm">
                  Just joined! This is amazing 🎉
                </p>
              </div>
            </div>
          </div>

          <div className="backdrop-blur-xl bg-base-100/40 border border-base-content/10 rounded-3xl p-6 shadow-2xl animate-slide-in-delayed ml-8">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-content font-bold">
                E
              </div>
              <div className="flex-1 text-left">
                <p className="text-base-content font-medium mb-1">
                  Emma Wilson
                </p>
                <p className="text-base-content/70 text-sm">
                  Welcome to the community! 👋
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="backdrop-blur-xl bg-base-100/50 border border-base-content/10 rounded-3xl p-8 shadow-2xl">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-6 h-6 text-primary-content" />
          </div>
          <h2 className="text-3xl font-bold text-base-content mb-4">{title}</h2>
          <p className="text-base-content/70 text-lg">{subtitle}</p>
        </div>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-20px) scale(1.1); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(20px) scale(0.9); }
        }
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-in-delayed {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 15s ease infinite;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        .animate-slide-in {
          animation: slide-in 0.8s ease-out;
        }
        .animate-slide-in-delayed {
          animation: slide-in-delayed 0.8s ease-out 0.2s both;
        }
      `}</style>
    </div>
  );
};

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const { isSigningUp, signup } = useAuthStore();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    if (!formData.fullName) return toast.error("Full Name is required");
    if (!formData.email) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(formData.email))
      return toast.error("Invalid email format");
    if (!formData.password) return toast.error("Password is required");
    if (formData.password.length < 6)
      return toast.error("Password must be at least 6 characters");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = validateForm();
    if (isValid === true) return signup(formData);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="flex flex-col justify-center items-center p-6 sm:p-12 bg-base-200">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-xl mb-6 transform hover:scale-110 transition-transform duration-300">
              <MessageSquare className="w-8 h-8 text-primary-content" />
            </div>
            <h1 className="text-4xl font-bold text-base-content mb-2">
              Create Account
            </h1>
            <p className="text-base-content/60">
              Get started with your free account
            </p>
          </div>

          <div className="backdrop-blur-xl bg-base-100/70 border border-base-content/10 rounded-3xl shadow-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name Input */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-base-content">
                  Full Name
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-base-content/40 group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    type="text"
                    className="input input-bordered w-full pl-12 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300"
                    placeholder="John Doe"
                    value={formData.fullName}
                    name="fullName"
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-base-content">
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-base-content/40 group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    type="email"
                    className="input input-bordered w-full pl-12 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300"
                    placeholder="you@example.com"
                    value={formData.email}
                    name="email"
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-base-content">
                  Password
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-base-content/40 group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="input input-bordered w-full pl-12 pr-12 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
                    name="password"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-4 flex items-center hover:scale-110 transition-transform"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-base-content/40 hover:text-base-content/60" />
                    ) : (
                      <Eye className="h-5 w-5 text-base-content/40 hover:text-base-content/60" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                disabled={isSigningUp}
              >
                {isSigningUp ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Creating account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>
          </div>

          <div className="text-center mt-6">
            <p className="text-base-content/60">
              Already have an account?{" "}
              <Link
                to="/login"
                className="link link-primary font-semibold hover:link-hover transition-all"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      <ModernAuthPattern
        title="Join our community"
        subtitle="Connect with friends, share moments, and stay in touch with your loved ones."
      />
    </div>
  );
};

export default SignUpPage;
