import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Settings as SettingsIcon, Shield, Bell, User as UserIcon, Lock, 
    Save, Loader2, ChevronRight, Check
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Settings = () => {
    const { user, login } = useAuth();
    const [activeTab, setActiveTab] = useState('account');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const [usernameForm, setUsernameForm] = useState({
        username: ''
    });

    const [passwordForm, setPasswordForm] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    useEffect(() => {
        if (user) {
            setUsernameForm({
                username: user.displayName || ''
            });
        }
    }, [user]);

    const handleUsernameUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (usernameForm.username === user?.displayName) return;
        
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const token = localStorage.getItem('ink-echo-token');
            const resp = await axios.put(`${import.meta.env.VITE_API_URL}/api/users/${user?.uid}/username`, {
                username: usernameForm.username
            });
            
            // Update context with new username
            login({
                token: token!,
                user: {
                    ...user!,
                    displayName: resp.data.username
                }
            });
            setSuccess('Username updated successfully!');
        } catch (err: any) {
            setError(err.response?.data?.error || 'Username update failed');
        } finally {
            setLoading(false);
        }
    };

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            return setError('New passwords do not match');
        }
        setLoading(true);
        setError('');
        setSuccess('');
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/api/change-password`, {
                userId: user?.uid,
                oldPassword: passwordForm.oldPassword,
                newPassword: passwordForm.newPassword
            });
            setSuccess('Password changed successfully!');
            setPasswordForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err: any) {
            setError(err.response?.data?.error || 'Password change failed');
        } finally {
            setLoading(false);
        }
    };

    const tabs = [
        { id: 'account', label: 'Account Settings', icon: UserIcon },
        { id: 'security', label: 'Security & Password', icon: Lock },
        { id: 'notifications', label: 'Notifications', icon: Bell },
    ];

    return (
        <div className="max-w-6xl mx-auto py-12 px-4 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row gap-12">
                {/* Sidebar Nav */}
                <div className="w-full md:w-72 space-y-4">
                    <h1 className="text-4xl font-serif mb-8 flex items-center gap-3">
                        <SettingsIcon size={32} className="text-muted" /> Settings
                    </h1>
                    <nav className="space-y-1">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    setError('');
                                    setSuccess('');
                                }}
                                className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all group ${activeTab === tab.id ? 'bg-foreground text-background shadow-xl' : 'hover:bg-accent text-muted hover:text-foreground'}`}
                            >
                                <div className="flex items-center gap-4">
                                    <tab.icon size={20} />
                                    <span className="font-medium">{tab.label}</span>
                                </div>
                                <ChevronRight size={16} className={`${activeTab === tab.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0'} transition-all`} />
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Content Area */}
                <div className="flex-1 bg-accent/10 border border-border/50 rounded-[2.5rem] p-8 md:p-12">
                    <AnimatePresence mode="wait">
                        {success && (
                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-6 p-4 bg-green-500/10 border border-green-500/20 text-green-500 rounded-xl text-sm font-medium">
                                {success}
                            </motion.div>
                        )}
                        {error && (
                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-sm font-medium">
                                {error}
                            </motion.div>
                        )}

                        {activeTab === 'account' && (
                            <motion.div key="account" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <div className="flex justify-between items-center mb-8">
                                    <h2 className="text-2xl font-serif">Account Information</h2>
                                </div>

                                <form onSubmit={handleUsernameUpdate} className="space-y-8 max-w-md">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted">Username</label>
                                        <div className="relative">
                                            <input
                                                className="w-full bg-background border border-border rounded-xl py-3 px-4 focus:outline-none focus:border-foreground transition-all"
                                                value={usernameForm.username}
                                                onChange={e => setUsernameForm({ username: e.target.value.replace(/\s+/g, '').toLowerCase() })}
                                            />
                                            {usernameForm.username === user?.displayName && (
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-muted/30">
                                                    <Check size={18} />
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-[10px] text-muted italic">This changes your profile URL. Be careful!</p>
                                    </div>

                                    <button
                                        disabled={loading || usernameForm.username === user?.displayName}
                                        className="flex items-center gap-2 px-10 py-4 bg-foreground text-background rounded-full font-bold hover:scale-[1.02] transition-transform disabled:opacity-50 shadow-xl"
                                    >
                                        {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                                        Update Username
                                    </button>
                                </form>
                            </motion.div>
                        )}

                        {activeTab === 'security' && (
                            <motion.div key="security" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <h2 className="text-2xl font-serif mb-8 flex items-center gap-3">
                                    <Shield size={24} className="text-muted" /> Password Management
                                </h2>
                                <form onSubmit={handleChangePassword} className="max-w-md space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted">Current Password</label>
                                        <input
                                            required
                                            type="password"
                                            className="w-full bg-background border border-border rounded-xl py-3 px-4 focus:outline-none focus:border-foreground transition-all"
                                            value={passwordForm.oldPassword}
                                            onChange={e => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted">New Password</label>
                                        <input
                                            required
                                            type="password"
                                            className="w-full bg-background border border-border rounded-xl py-3 px-4 focus:outline-none focus:border-foreground transition-all"
                                            value={passwordForm.newPassword}
                                            onChange={e => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted">Confirm New Password</label>
                                        <input
                                            required
                                            type="password"
                                            className="w-full bg-background border border-border rounded-xl py-3 px-4 focus:outline-none focus:border-foreground transition-all"
                                            value={passwordForm.confirmPassword}
                                            onChange={e => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                                        />
                                    </div>
                                    <button
                                        disabled={loading}
                                        className="flex items-center gap-2 px-8 py-3 bg-foreground text-background rounded-full font-bold hover:scale-[1.02] transition-transform disabled:opacity-50"
                                    >
                                        {loading ? <Loader2 className="animate-spin" size={20} /> : <Lock size={20} />}
                                        Update Password
                                    </button>
                                </form>
                            </motion.div>
                        )}

                        {activeTab === 'notifications' && (
                            <motion.div key="notifications" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <div className="text-center py-20 space-y-4">
                                    <Bell size={48} className="mx-auto text-muted/30" />
                                    <h2 className="text-2xl font-serif">Stay in the loop.</h2>
                                    <p className="text-muted">Notification preferences coming soon.</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Settings;
