import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, Calendar, ArrowRight, Check, X } from 'lucide-react';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';

const Join = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    age: ''
  });
  const [isUsernameAvailable, setIsUsernameAvailable] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [checkingUsername, setCheckingUsername] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const checkUsername = async (username: string) => {
    if (username.length < 3) {
      setIsUsernameAvailable(null);
      return;
    }
    setCheckingUsername(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/check-username/${username}`);
      setIsUsernameAvailable(response.data.available);
    } catch (error) {
      console.error("Error checking username:", error);
    } finally {
      setCheckingUsername(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (formData.username) {
        checkUsername(formData.username);
      } else {
        setIsUsernameAvailable(null);
      }
    }, 800); 
    return () => clearTimeout(timer);
  }, [formData.username]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let sanitizedValue = value;
    if (name === 'username') {
      sanitizedValue = value.replace(/\s+/g, '').toLowerCase();
    }
    setFormData(prev => ({ ...prev, [name]: sanitizedValue }));
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/google`, {
        idToken: credentialResponse.credential
      });
      login(response.data);
      setIsSuccess(true);
      setTimeout(() => navigate('/'), 2000);
    } catch (error) {
      console.error("Google login failed", error);
      alert("Google login failed. Please try again.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isUsernameAvailable) return;
    setLoading(true);
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/signup`, formData);
      login(response.data); 
      setIsSuccess(true);
      setTimeout(() => navigate('/'), 2000);
    } catch (error: any) {
      alert(error.response?.data?.error || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center space-y-6"
        >
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-500/20">
            <motion.div
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Check className="text-white" size={48} strokeWidth={3} />
            </motion.div>
          </div>
          <h2 className="text-3xl font-serif">Welcome aboard!</h2>
          <p className="text-muted italic">Setting up your personalized echo space...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-accent/30 border border-border p-8 rounded-3xl backdrop-blur-sm shadow-xl"
      >
        <div className="text-center mb-10">
          <h1 className="text-4xl font-serif mb-3">Join Ink & Echo</h1>
          <p className="text-muted">Create your account to start sharing your thoughts.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted">Username</label>
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input
                required
                name="username"
                type="text"
                placeholder="johndoe"
                className="w-full bg-background border border-border rounded-xl py-3 pl-11 pr-10 focus:outline-none focus:border-foreground transition-colors"
                value={formData.username}
                onChange={handleInputChange}
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                {checkingUsername ? (
                  <div className="w-4 h-4 border-2 border-muted border-t-transparent rounded-full animate-spin" />
                ) : isUsernameAvailable === true ? (
                  <Check className="text-green-500" size={18} />
                ) : isUsernameAvailable === false ? (
                  <X className="text-red-500" size={18} />
                ) : null}
              </div>
            </div>
            <p className="text-[10px] text-muted italic ml-1">Spaces are automatically removed for profile safety.</p>
            {isUsernameAvailable === true && (
              <p className="text-xs text-green-500 mt-1">Username is available</p>
            )}
            {isUsernameAvailable === false && (
              <p className="text-xs text-red-500 mt-1">Oops choose another username since it has been taken.</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input
                required
                name="email"
                type="email"
                placeholder="john@example.com"
                className="w-full bg-background border border-border rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-foreground transition-colors"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input
                  required
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-background border border-border rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-foreground transition-colors"
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted">Age</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                <input
                  required
                  name="age"
                  type="number"
                  placeholder="21"
                  className="w-full bg-background border border-border rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-foreground transition-colors"
                  value={formData.age}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>

          <button
            disabled={loading || isUsernameAvailable === false}
            type="submit"
            className="w-full py-4 bg-foreground text-background rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:scale-100"
          >
            {loading ? "Creating account..." : "Create Account"}
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-8">
          <div className="relative flex items-center justify-center mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <span className="relative px-4 bg-accent/0 text-xs font-bold uppercase tracking-widest text-muted bg-black">Or continue with</span>
          </div>

          <div className="flex justify-center">
            <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => console.log('Login Failed')}
                useOneTap
                theme="filled_black"
                shape="pill"
            />
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          Already have an account? <Link to="/login" className="text-foreground font-bold hover:underline">Log in</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Join;
