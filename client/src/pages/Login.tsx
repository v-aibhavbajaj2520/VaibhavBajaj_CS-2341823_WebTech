import { motion } from 'framer-motion';
import { Feather, Github, Mail, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';

const Login = () => {
    const { user, login } = useAuth();
    const navigate = useNavigate();
    const [showEmailForm, setShowEmailForm] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    const handleGoogleSuccess = async (credentialResponse: any) => {
        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}api/auth/google`, {
                idToken: credentialResponse.credential
            });
            login(response.data);
            navigate('/');
        } catch (error) {
            console.error("Google login failed", error);
            alert("Google login failed. Please try again.");
        }
    };

    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}api/login`, { email, password });
            login(response.data);
            navigate('/');
        } catch (error: any) {
            alert(error.response?.data?.error || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md p-10 border border-border rounded-[2.5rem] bg-accent/10 space-y-8"
            >
                <div className="flex flex-col items-center space-y-4">
                    <div className="w-16 h-16 bg-foreground text-background rounded-full flex items-center justify-center">
                        <Feather size={32} />
                    </div>
                    <h1 className="text-3xl font-serif text-center">Welcome Back.</h1>
                </div>

                {!showEmailForm ? (
                    <div className="space-y-4">
                        <div className="flex justify-center flex-col gap-4">
                            <div className="flex justify-center">
                                <GoogleLogin
                                    onSuccess={handleGoogleSuccess}
                                    onError={() => console.log('Login Failed')}
                                    useOneTap
                                    theme="filled_black"
                                    shape="pill"
                                />
                            </div>
                            
                            <button
                                onClick={() => alert("GitHub login coming soon!")}
                                className="w-full py-3 px-6 border border-border rounded-full flex items-center justify-center gap-3 hover:bg-foreground hover:text-background transition-all font-medium"
                            >
                                <Github size={20} /> Continue with GitHub
                            </button>
                            <button
                                onClick={() => setShowEmailForm(true)}
                                className="w-full py-3 px-6 border border-border rounded-full flex items-center justify-center gap-3 hover:bg-foreground hover:text-background transition-all font-medium"
                            >
                                <Mail size={20} /> Continue with Email
                            </button>
                        </div>
                    </div>
                ) : (
                    <form onSubmit={handleEmailLogin} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-muted">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                                <input
                                    required
                                    type="email"
                                    className="w-full bg-background border border-border rounded-xl py-3 pl-11 focus:outline-none focus:border-foreground"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-muted">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
                                <input
                                    required
                                    type="password"
                                    className="w-full bg-background border border-border rounded-xl py-3 pl-11 focus:outline-none focus:border-foreground"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>
                        <button
                            disabled={loading}
                            type="submit"
                            className="w-full py-4 bg-foreground text-background rounded-xl font-bold hover:scale-[1.02] transition-transform"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                        <button
                            type="button"
                            onClick={() => setShowEmailForm(false)}
                            className="w-full text-center text-sm text-muted hover:text-foreground underline"
                        >
                            Back to options
                        </button>
                    </form>
                )}

                <div className="text-center">
                    <p className="text-sm text-muted">
                        No account? <Link to="/join" className="text-foreground font-bold hover:underline">Create one</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
