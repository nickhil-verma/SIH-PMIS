"use client";
import React, { useEffect, useState, useCallback } from "react";
import { 
  Bell, 
  User, 
  LogOut, 
  FileText, 
  Shield,
  CheckCircle,
  AlertCircle,
  Home,
  Book,
  Building,
  ChevronRight,
  Settings,
  HelpCircle,
  Search,
  Menu,
  X
} from "lucide-react";
import ResumeUpload from "@/components/ResumeUpload";
import RecommendedJob from "@/components/RecommendedJob";

// Constants for View Management
const VIEWS = {
  DASHBOARD: 'dashboard',
  RESUME: 'resume',
  JOBS: 'jobs',
};

// Mock setup function - creates default data if nothing exists
const setupMockUserIfNeeded = () => {
  if (!localStorage.getItem('username')) {
    const mockUser = {
      username: "Yrs Candidate",
      email: "yrs.candidate@example.com",
      language: "en"
    };
    localStorage.setItem('username', mockUser.username);
    localStorage.setItem('email', mockUser.email);
    localStorage.setItem('language', mockUser.language);
  }
};

// Language translations
const translations = {
  en: {
    candidateId: "Candidate ID",
    profileCompleted: "Profile Completed:",
    viewProfile: "View Profile / CV",
    changePassword: "Change Password",
    signOut: "Sign Out",
    fileGrievance: "File a Grievance",
    newGrievance: "New Grievance",
    grievanceStatus: "Grievance Status",
    pending: "Pending",
    myCurrentStatus: "My Current Status",
    internshipOpportunities: "Internship Opportunities",
    myInternship: "My Internship",
    newsEvents: "News & Events",
    referFriend: "Refer A Friend",
    notifications: "Notifications",
    myDashboard: "My Dashboard",
    uploadResume: "Upload Resume/CV",
    recommendedJobs: "Recommended Jobs",
    actionRequired: "Action Required",
    howToJoin: "How to Join after Accepting Your PM Internship",
    readMore: "Read More",
    howToAccept: "How to Accept Your PM Internship Offer",
    needHelp: "NEED HELP?",
    dos: "Do's",
    donts: "Don'ts",
    quickActions: "Quick Actions",
    recentActivity: "Recent Activity",
    welcome: "Welcome back",
    completeProfile: "Complete your profile to unlock opportunities"
  },
  hi: {
    candidateId: "उम्मीदवार आईडी",
    profileCompleted: "प्रोफ़ाइल पूर्ण:",
    viewProfile: "प्रोफ़ाइल / सीवी देखें",
    changePassword: "पासवर्ड बदलें",
    signOut: "साइन आउट",
    fileGrievance: "शिकायत दर्ज करें",
    newGrievance: "नई शिकायत",
    grievanceStatus: "शिकायत स्थिति",
    pending: "लंबित",
    myCurrentStatus: "मेरी वर्तमान स्थिति",
    internshipOpportunities: "इंटर्नशिप अवसर",
    myInternship: "मेरी इंटर्नशिप",
    newsEvents: "समाचार और घटनाएं",
    referFriend: "मित्र को रेफर करें",
    notifications: "सूचनाएं",
    myDashboard: "मेरा डैशबोर्ड",
    uploadResume: "रिज्यूमे/सीवी अपलोड करें",
    recommendedJobs: "अनुशंसित नौकरियाँ",
    actionRequired: "कार्रवाई आवश्यक",
    howToJoin: "पीएम इंटर्नशिप स्वीकार करने के बाद कैसे शामिल हों",
    readMore: "और पढ़ें",
    howToAccept: "अपना पीएम इंटर्नशिप प्रस्ताव कैसे स्वीकार करें",
    needHelp: "मदद चाहिए?",
    dos: "करें",
    donts: "न करें",
    quickActions: "त्वरित कार्रवाई",
    recentActivity: "हाल की गतिविधि",
    welcome: "वापसी पर स्वागत है",
    completeProfile: "अवसरों को अनलॉक करने के लिए अपनी प्रोफ़ाइल पूरी करें"
  }
};

// Sidebar Component
const Sidebar = ({ language, setLanguage, t, activeView, setActiveView, user, isMobileOpen, setIsMobileOpen }) => {
  const NavItem = ({ view, label, icon: Icon }) => (
    <button 
      onClick={() => {
        setActiveView(view);
        setIsMobileOpen(false);
      }}
      className={`flex items-center space-x-3 w-full p-3 rounded-xl transition-all duration-200 ${
        activeView === view
          ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg transform scale-105'
          : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeView === view ? 'animate-pulse' : ''}`} />
      <span className="text-sm font-medium">{label}</span>
      {activeView === view && <ChevronRight className="w-4 h-4 ml-auto" />}
    </button>
  );

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      
      <div className={`fixed lg:static inset-y-0 left-0 transform ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 transition-transform duration-300 ease-in-out z-50 w-80 bg-white border-r border-gray-200 flex flex-col h-full shadow-xl lg:shadow-none`}>
        
        {/* Mobile Close Button */}
        <button 
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        {/* Profile Section */}
        <div className="p-6 border-b border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="bg-gradient-to-r from-orange-400 to-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold mb-4 inline-flex items-center shadow-md">
            <Shield className="w-4 h-4 mr-2" />
            {t.candidateId}
          </div>
          
          <div className="flex items-center space-x-4 mb-4">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                <User className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <div className="flex-1">
              <div className="font-bold text-gray-900 text-lg">{user.username || 'Candidate Name'}</div>
              <div className="text-xs text-gray-600 truncate">{user.email || 'N/A'}</div>
              <div className="mt-1">
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{width: '0%'}}></div>
                  </div>
                  <span className="text-xs font-semibold text-orange-600">0%</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm font-medium hover:bg-white px-3 py-2 rounded-lg transition-all w-full">
              <User className="w-4 h-4" />
              <span>{t.viewProfile}</span>
            </button>
            <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm font-medium hover:bg-white px-3 py-2 rounded-lg transition-all w-full">
              <Shield className="w-4 h-4" />
              <span>{t.changePassword}</span>
            </button>
            <button className="flex items-center space-x-2 text-red-600 hover:text-red-700 text-sm font-medium hover:bg-red-50 px-3 py-2 rounded-lg transition-all w-full">
              <LogOut className="w-4 h-4" />
              <span>{t.signOut}</span>
            </button>
          </div>
        </div>

        {/* Dynamic Navigation */}
        <div className="p-6 border-b border-gray-200 space-y-2">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">{t.quickActions}</h3>
          <NavItem view={VIEWS.DASHBOARD} label={t.myDashboard} icon={Home} />
          <NavItem view={VIEWS.RESUME} label={t.uploadResume} icon={Book} />
          <NavItem view={VIEWS.JOBS} label={t.recommendedJobs} icon={Building} />
        </div>

        {/* Grievance Section */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-red-200 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-red-600" />
            </div>
            <h3 className="font-semibold text-gray-900">{t.fileGrievance}</h3>
          </div>
          
          <button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-3 px-4 rounded-xl font-semibold mb-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
            + {t.newGrievance}
          </button>
          
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="font-medium text-gray-900 mb-3 text-sm">{t.grievanceStatus}</h4>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 text-sm">{t.pending}</span>
              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">0</span>
            </div>
          </div>
        </div>

        {/* Language Selector */}
        <div className="p-6 mt-auto">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Language</label>
          <select 
            value={language} 
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all bg-white font-medium"
          >
            <option value="en">🇬🇧 English</option>
            <option value="hi">🇮🇳 हिंदी</option>
          </select>
        </div>
      </div>
    </>
  );
};

// Main Content Component
const MainContentArea = ({ t }) => {
  return (
    <div className="flex-1 p-8 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 mb-8 text-white shadow-xl">
          <h1 className="text-3xl font-bold mb-2">{t.welcome}! 👋</h1>
          <p className="text-blue-100">{t.completeProfile}</p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">Profile Status</h3>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">0%</div>
            <p className="text-sm text-gray-600">Complete your profile</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border-l-4 border-green-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">Applications</h3>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-green-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">0</div>
            <p className="text-sm text-gray-600">Active applications</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border-l-4 border-orange-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">Opportunities</h3>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Building className="w-5 h-5 text-orange-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">0</div>
            <p className="text-sm text-gray-600">Available positions</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t.recentActivity}</h2>
          <div className="text-center py-12 text-gray-500">
            <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No recent activity to display</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Resume Upload Component
 

// Recommended Jobs Component
 

// Right Sidebar Component
const RightSidebar = ({ t }) => {
  return (
    <div className="w-80 bg-white border-l border-gray-200 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-gray-900 text-lg">{t.notifications}</h3>
        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
          <span className="text-red-600 font-bold text-sm">2</span>
        </div>
      </div>
      
      <div className="space-y-4">
        {/* Notification 1 */}
        <div className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 border-l-4 border-yellow-500 rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="bg-yellow-200 text-yellow-800 text-xs px-2 py-1 rounded-full font-semibold">
                  {t.actionRequired}
                </span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                {t.howToJoin}
              </h4>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                How to Join, after you have accepted your offer letter: Follow the steps carefully...
              </p>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center">
                {t.readMore} <ChevronRight className="w-4 h-4 ml-1" />
              </button>
              <p className="text-xs text-gray-500 mt-3">June 2, 2025 at 14:45</p>
            </div>
          </div>
        </div>

        {/* Notification 2 */}
        <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-xl shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded-full font-semibold">
                  {t.actionRequired}
                </span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2 text-sm">
                {t.howToAccept}
              </h4>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                Dear Candidate, To accept your internship offer, please follow the instructions...
              </p>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center">
                {t.readMore} <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="mt-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <HelpCircle className="w-5 h-5 text-red-600" />
          <span className="font-bold text-gray-900">{t.needHelp}?</span>
        </div>
        
        <div className="space-y-2">
          <div className="bg-green-100 text-green-800 px-4 py-3 rounded-lg text-sm flex items-center font-medium">
            <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0" />
            {t.dos}
          </div>
          <div className="bg-red-100 text-red-800 px-4 py-3 rounded-lg text-sm flex items-center font-medium">
            <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
            {t.donts}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Dashboard Component
const PMInternshipDashboard = () => {
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState(VIEWS.DASHBOARD);
  const [user, setUser] = useState({ username: '', email: '' });
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const t = translations[language];

  useEffect(() => {
    setupMockUserIfNeeded();

    // Load user data from localStorage
    const username = localStorage.getItem('username') || 'Candidate Name';
    const email = localStorage.getItem('email') || 'N/A';
    const savedLanguage = localStorage.getItem('language') || 'en';

    setUser({ username, email });
    setLanguage(savedLanguage);

    setTimeout(() => {
      setLoading(false);
    }, 800);
  }, []);

  const renderMainContent = useCallback(() => {
    switch (activeView) {
      case VIEWS.RESUME:
        return <ResumeUpload t={t} />;
      case VIEWS.JOBS:
        return <RecommendedJob t={t} />;
      case VIEWS.DASHBOARD:
      default:
        return <MainContentArea t={t} />;
    }
  }, [activeView, t]);

  if (loading) {
    return (
      <div className="flex h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
            </div>
            <p className="text-gray-700 font-semibold text-lg">Loading Dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        language={language} 
        setLanguage={setLanguage} 
        t={t} 
        activeView={activeView}
        setActiveView={setActiveView}
        user={user}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-4 lg:px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsMobileOpen(true)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                <Menu className="w-6 h-6 text-gray-600" />
              </button>
              
              <div className="hidden lg:flex space-x-2 overflow-x-auto">
                {[
                  t.myCurrentStatus,
                  t.internshipOpportunities,
                  t.myInternship,
                  t.newsEvents,
                  t.referFriend
                ].map((item, index) => (
                  <button 
                    key={index}
                    className={`${
                      index === 0 
                        ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md' 
                        : 'text-gray-600 hover:bg-gray-100'
                    } px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all`}
                  >
                    {item}
                    {index === 4 && (
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full ml-2">NEW</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative cursor-pointer hover:scale-110 transition-transform">
                <Bell className="w-6 h-6 text-gray-600" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-pulse">
                  2
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="flex">
            {renderMainContent()}
            <div className="hidden xl:block">
              <RightSidebar t={t} />
            </div>
          </div>
        </div>

        <footer className="bg-white border-t border-gray-200 p-4">
          <div className="flex flex-col lg:flex-row items-center justify-between text-sm text-gray-600 space-y-2 lg:space-y-0">
            <span>© PM Internship Scheme, MCA. All Rights Reserved.</span>
            <span>Technical collaboration with BISAG-N</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default PMInternshipDashboard;