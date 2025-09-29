'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Footer from '../../components/Footer';
import { Mail, Lock, LogIn, User, AlertTriangle, Loader, Home } from 'lucide-react';

// =================================================================
// 1. LANGUAGE TRANSLATIONS AND DATA
// =================================================================

const loginTranslations = {
    en: {
        loginTitle: "PMIS User Login",
        identifierLabel: "Username or Email",
        passwordLabel: "Password",
        loginButton: "Sign In Securely",
        forgotPassword: "Forgot Password?",
        noAccount: "Don't have an account?",
        registerNow: "Register Now",
        loading: "Authenticating...",
        loginSuccess: "Success! Redirecting to Dashboard...",
        loginError: "Login failed. Please check your credentials.",
        formInstruction: "Access the PM Internship Dashboard using your credentials.",
        welcome: "Welcome to PMIS",
        backToHome: "Back to Home",
    },
    hi: {
        loginTitle: "पीएमआईएस उपयोगकर्ता लॉगिन",
        identifierLabel: "उपयोगकर्ता नाम या ईमेल",
        passwordLabel: "पासवर्ड",
        loginButton: "सुरक्षित रूप से साइन इन करें",
        forgotPassword: "पासवर्ड भूल गए?",
        noAccount: "खाता नहीं है?",
        registerNow: "अभी पंजीकरण करें",
        loading: "प्रमाणीकरण हो रहा है...",
        loginSuccess: "सफल! डैशबोर्ड पर पुनर्निर्देशित हो रहा है...",
        loginError: "लॉगिन विफल। कृपया अपने क्रेडेंशियल्स की जांच करें।",
        formInstruction: "अपने क्रेडेंशियल्स का उपयोग करके पीएम इंटर्नशिप डैशबोर्ड तक पहुंचें।",
        welcome: "पीएमआईएस में आपका स्वागत है",
        backToHome: "होम पर वापस जाएं",
    },
    ta: {
        loginTitle: "PMIS பயனர் உள்நுழைவு",
        identifierLabel: "பயனர் பெயர் அல்லது மின்னஞ்சல்",
        passwordLabel: "கடவுச்சொல்",
        loginButton: "பாதுகாப்பாக உள்நுழையவும்",
        forgotPassword: "கடவுச்சொல்லை மறந்துவிட்டீர்களா?",
        noAccount: "உங்களுக்கு கணக்கு இல்லையா?",
        registerNow: "இப்போது பதிவு செய்யவும்",
        loading: "அங்கீகரிக்கப்படுகிறது...",
        loginSuccess: "வெற்றி! டாஷ்போர்டுக்கு திசைதிருப்பப்படுகிறது...",
        loginError: "உள்நுழைவு தோல்வியடைந்தது. உங்கள் சான்றுகளைச் சரிபார்க்கவும்.",
        formInstruction: "உங்கள் சான்றுகளைப் பயன்படுத்தி PM பயிற்சி டாஷ்போர்டை அணுகவும்.",
        welcome: "PMIS-க்கு வரவேற்கிறோம்",
        backToHome: "முகப்புக்கு திரும்பு",
    }
};

const LOGIN_API_URL = "https://auth-universal-repo.vercel.app/api/auth/login";

// =================================================================
// 2. MAIN LOGIN COMPONENT
// =================================================================

export default function LoginPage() {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [currentLang, setCurrentLang] = useState('en');
    const router = useRouter();

    // 1. Determine language from localStorage on mount
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedLang = localStorage.getItem('language');
            if (storedLang && loginTranslations[storedLang]) {
                setCurrentLang(storedLang);
            }

            // ✅ Auto-redirect if already logged in
            const token = localStorage.getItem("token");
            if (token) {
                router.push("/dashboard");
            }
        }
    }, [router]);

    const t = loginTranslations[currentLang] || loginTranslations.en;

    // Simplified exponential backoff retry logic for API call
    const fetchWithRetry = async (url, options, retries = 3) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await fetch(url, options);
                if (response.ok) return response;

                if (response.status >= 500 && i < retries - 1) {
                    const delay = Math.pow(2, i) * 1000; // 1s, 2s, 4s delay
                    await new Promise(resolve => setTimeout(resolve, delay));
                    continue;
                }
                throw new Error(t.loginError);
            } catch (err) {
                if (i === retries - 1) {
                    throw new Error(t.loginError);
                }
            }
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const payload = { identifier, password };

        const options = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        };

        try {
            const response = await fetchWithRetry(LOGIN_API_URL, options);
            const data = await response.json();

            if (!response.ok) {
                setError(data.message || t.loginError);
                return;
            }

            // ✅ Store token, username, and email in localStorage
            if (typeof window !== "undefined") {
                localStorage.setItem("token", data.token);
                localStorage.setItem("username", data.username);
                localStorage.setItem("email", data.email);
            }

            console.log("Stored in localStorage:", data);

            setTimeout(() => {
                router.push('/dashboard');
            }, 1200);

        } catch (err) {
            setError(err.message || t.loginError);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Animated gradient blobs */}
            <div className="absolute top-0 left-0 w-80 h-80 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full opacity-30 blur-3xl animate-blob"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tr from-blue-500 to-indigo-700 rounded-full opacity-30 blur-3xl animate-blob animation-delay-4000"></div>
            <div className="absolute inset-0 z-0 bg-[url('https://pminternship.mca.gov.in/assets/img/PM-India-1.png')] bg-cover bg-center opacity-10 blur-[1px]"></div>

            {/* Login Card - glassmorphism */}
            <div className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 sm:p-12 z-10 transform transition-all duration-500 hover:shadow-3xl border border-white/30">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-orange-600 to-pink-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                        <User size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-extrabold text-gray-900 drop-shadow-lg">{t.loginTitle}</h1>
                    <p className="text-sm text-gray-500 mt-1">{t.formInstruction}</p>
                </div>

                {/* Status Message */}
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-6 flex items-center space-x-3 animate-shake">
                        <AlertTriangle size={20} />
                        <p className="font-medium text-sm">{error}</p>
                    </div>
                )}
                {loading && (
                    <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-700 p-4 rounded-lg mb-6 flex items-center justify-center space-x-3 animate-pulse">
                        <Loader size={20} className="animate-spin" />
                        <p className="font-medium text-sm">{t.loading}</p>
                    </div>
                )}

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label htmlFor="identifier" className="block text-sm font-semibold text-gray-700 mb-1">
                            {t.identifierLabel}
                        </label>
                        <div className="relative">
                            <input
                                id="identifier"
                                type="text"
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                required
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-150 bg-white/70 backdrop-blur"
                                placeholder="john.doe@gov.in"
                                disabled={loading}
                            />
                            <Mail size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-400" />
                        </div>
                    </div>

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
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition duration-150 bg-white/70 backdrop-blur"
                                placeholder="••••••••"
                                disabled={loading}
                            />
                            <Lock size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-pink-400" />
                        </div>
                    </div>

                    {/* Links */}
                    <div className="flex items-center justify-between">
                        <a href="#" className="text-sm font-medium text-orange-600 hover:text-pink-500 transition-colors">
                            {t.forgotPassword}
                        </a>
                        <button 
                            type="button" 
                            className="text-xs text-gray-500 flex items-center space-x-1 hover:text-gray-700 transition-colors"
                            onClick={() => router.push('/')}
                        >
                            <Home size={16} />
                            <span>{t.backToHome}</span>
                        </button>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-2.5 rounded-lg text-white font-bold transition-all duration-300 shadow-md flex items-center justify-center space-x-2 
                            ${loading 
                                ? 'bg-gray-400 cursor-not-allowed' 
                                : 'bg-gradient-to-r from-orange-600 via-pink-500 to-purple-600 hover:from-orange-700 hover:to-pink-600 hover:shadow-lg transform hover:scale-[1.01]'
                            } animate-gradient`}
                    >
                        {loading ? <Loader size={20} className="animate-spin" /> : <LogIn size={20} />}
                        <span>{loading ? t.loading : t.loginButton}</span>
                    </button>
                </form>

                {/* Footer Link */}
                <div className="mt-8 text-center text-sm text-gray-600">
                    {t.noAccount}
                    <a href="#" className="font-bold text-pink-600 hover:text-orange-600 ml-1 transition-colors">
                        {t.registerNow}
                    </a>
                </div>
            </div>
            {/* Modern Footer */}
            <div className="w-full mt-12">
                <Footer />
            </div>
        </div>
    );
}
