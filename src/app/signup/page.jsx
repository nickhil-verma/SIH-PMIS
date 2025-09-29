'use client';

import { useState, useEffect } from 'react';
import { Mail, Lock, User, AlertTriangle, Loader, Home, UserPlus, KeyRound, AtSign } from 'lucide-react';

// =================================================================
// 1. LANGUAGE TRANSLATIONS AND DATA
// =================================================================

const signupTranslations = {
    en: {
        signupTitle: "PMIS Youth Registration",
        fullNameLabel: "Full Name",
        usernameLabel: "Username (for Login)",
        emailLabel: "Email Address",
        passwordLabel: "Password",
        confirmPasswordLabel: "Confirm Password",
        signupButton: "Register Account",
        hasAccount: "Already have an account?",
        signIn: "Sign In",
        loading: "Registering...",
        signupSuccess: "Registration successful! Redirecting to Login...",
        signupError: "Registration failed. Please try again.",
        passwordMismatch: "Error: Passwords do not match.",
        formInstruction: "Create your PMIS account to start your internship journey.",
        backToHome: "Back to Home",
    },
    hi: {
        signupTitle: "पीएमआईएस युवा पंजीकरण",
        fullNameLabel: "पूरा नाम",
        usernameLabel: "उपयोगकर्ता नाम (लॉगिन के लिए)",
        emailLabel: "ईमेल पता",
        passwordLabel: "पासवर्ड",
        confirmPasswordLabel: "पासवर्ड की पुष्टि करें",
        signupButton: "खाता पंजीकृत करें",
        hasAccount: "पहले से ही एक खाता है?",
        signIn: "साइन इन करें",
        loading: "पंजीकरण हो रहा है...",
        signupSuccess: "पंजीकरण सफल! लॉगिन पर पुनर्निर्देशित हो रहा है...",
        signupError: "पंजीकरण विफल। कृपया पुनः प्रयास करें।",
        passwordMismatch: "त्रुटि: पासवर्ड मेल नहीं खाते।",
        formInstruction: "अपनी इंटर्नशिप यात्रा शुरू करने के लिए अपना पीएमआईएस खाता बनाएं।",
        backToHome: "होम पर वापस जाएं",
    },
    ta: {
        signupTitle: "PMIS இளைஞர் பதிவு",
        fullNameLabel: "முழுப் பெயர்",
        usernameLabel: "பயனர் பெயர் (உள்நுழைவுக்கு)",
        emailLabel: "மின்னஞ்சல் முகவரி",
        passwordLabel: "கடவுச்சொல்",
        confirmPasswordLabel: "கடவுச்சொல்லை உறுதிப்படுத்து",
        signupButton: "கணக்கை பதிவு செய்யவும்",
        hasAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
        signIn: "உள்நுழைக",
        loading: "பதிவு செய்யப்படுகிறது...",
        signupSuccess: "பதிவு வெற்றிகரமாக! உள்நுழைவுக்கு திசைதிருப்பப்படுகிறது...",
        signupError: "பதிவு தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.",
        passwordMismatch: "பிழை: கடவுச்சொற்கள் பொருந்தவில்லை.",
        formInstruction: "உங்கள் பயிற்சிப் பயணத்தைத் தொடங்க உங்கள் PMIS கணக்கை உருவாக்கவும்.",
        backToHome: "முகப்புக்கு திரும்பு",
    }
};

const SIGNUP_API_URL = "https://auth-universal-repo.vercel.app/api/auth/signup";

// =================================================================
// 2. MAIN SIGNUP COMPONENT
// =================================================================

export default function SignupPage() {
    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState(''); // New state for username
    const [email, setEmail] = useState('');       // New state for email
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [currentLang, setCurrentLang] = useState('en');

    // 1. Determine language from localStorage on mount
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedLang = localStorage.getItem('appLang'); // Changed key back to 'appLang' for consistency
            if (storedLang && signupTranslations[storedLang]) {
                setCurrentLang(storedLang);
            }
        }
    }, []);

    const t = signupTranslations[currentLang] || signupTranslations.en;

    // Simplified exponential backoff retry logic for API call (reused from Login)
    const fetchWithRetry = async (url, options, retries = 3) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await fetch(url, options);
                if (response.ok) return response;
                
                if (response.status >= 500 && i < retries - 1) {
                    const delay = Math.pow(2, i) * 1000;
                    await new Promise(resolve => setTimeout(resolve, delay));
                    continue;
                }

                // Attempt to get a specific error message from the response body
                const data = await response.json();
                throw new Error(data.message || t.signupError);

            } catch (err) {
                if (i === retries - 1) {
                    throw new Error(err.message || t.signupError);
                }
            }
        }
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        setError(null);

        if (password !== confirmPassword) {
            setError(t.passwordMismatch);
            return;
        }

        setLoading(true);

        // API Body requirement: { username, email, password }
        const payload = { 
            username, 
            email, 
            password 
        };

        const options = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        };

        try {
            const response = await fetchWithRetry(SIGNUP_API_URL, options);
            
            if (!response.ok) {
                // Error handled in fetchWithRetry
                return;
            }

            console.log(t.signupSuccess);

            // 🔑 Redirect to Login page upon successful registration
            setTimeout(() => {
                window.location.href = '/login'; 
            }, 1500);

        } catch (err) {
            setError(err.message || t.signupError);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            {/* Background pattern/gradient for aesthetics */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-orange-600 to-red-700 opacity-90"></div>
            <div className="absolute inset-0 z-0 bg-[url('https://pminternship.mca.gov.in/assets/img/PM-India-1.png')] bg-cover bg-center opacity-10 blur-[1px]"></div>

            {/* Signup Card */}
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6 sm:p-10 z-10 transform transition-all duration-500 hover:shadow-3xl">
                
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 mx-auto mb-3 bg-blue-700 rounded-full flex items-center justify-center shadow-lg">
                        <UserPlus size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-extrabold text-gray-900">{t.signupTitle}</h1>
                    <p className="text-sm text-gray-500 mt-1">{t.formInstruction}</p>
                </div>

                {/* Status Message */}
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-6 flex items-center space-x-3">
                        <AlertTriangle size={20} />
                        <p className="font-medium text-sm">{error}</p>
                    </div>
                )}
                {loading && (
                    <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-700 p-4 rounded-lg mb-6 flex items-center justify-center space-x-3">
                        <Loader size={20} className="animate-spin" />
                        <p className="font-medium text-sm">{t.loading}</p>
                    </div>
                )}

                {/* Signup Form */}
                <form onSubmit={handleSignup} className="space-y-4">
                    
                    {/* Full Name */}
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-1">
                            {t.fullNameLabel}
                        </label>
                        <div className="relative">
                            <input
                                id="fullName"
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                                placeholder="Priya Sharma"
                                disabled={loading}
                            />
                            <User size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        </div>
                    </div>
                    
                    {/* Username */}
                    <div>
                        <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-1">
                            {t.usernameLabel}
                        </label>
                        <div className="relative">
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                                placeholder="priya_sharma"
                                disabled={loading}
                            />
                            <AtSign size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        </div>
                    </div>

                    {/* Email Address */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                            {t.emailLabel}
                        </label>
                        <div className="relative">
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                                placeholder="priya.sharma@gov.in"
                                disabled={loading}
                            />
                            <Mail size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1">
                            {t.passwordLabel}
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                                placeholder="••••••••"
                                disabled={loading}
                            />
                            <Lock size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-1">
                            {t.confirmPasswordLabel}
                        </label>
                        <div className="relative">
                            <input
                                id="confirmPassword"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                                placeholder="••••••••"
                                disabled={loading}
                            />
                            <KeyRound size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-2.5 rounded-lg text-white font-bold transition-all duration-300 shadow-md flex items-center justify-center space-x-2 mt-6
                            ${loading 
                                ? 'bg-gray-400 cursor-not-allowed' 
                                : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg transform hover:scale-[1.01]'
                            }`}
                    >
                        {loading ? <Loader size={20} className="animate-spin" /> : <UserPlus size={20} />}
                        <span>{loading ? t.loading : t.signupButton}</span>
                    </button>
                </form>

                {/* Footer Link */}
                <div className="mt-8 text-center text-sm text-gray-600">
                    {t.hasAccount}
                    <a href="/login" className="font-bold text-orange-600 hover:text-orange-700 ml-1 transition-colors">
                        {t.signIn}
                    </a>
                </div>
                
                {/* Back to Home Link */}
                <div className="mt-4 text-center">
                    <a 
                        href="/" 
                        className="text-xs text-gray-500 flex items-center justify-center space-x-1 hover:text-gray-700 transition-colors"
                    >
                        <Home size={16} />
                        <span>{t.backToHome}</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
