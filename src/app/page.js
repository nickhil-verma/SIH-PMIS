'use client';

import { useState } from 'react';
import { ChevronDown, Menu, X, Globe, Home, FileText, Image, Check, Smartphone, BookOpen, UserPlus, LogIn } from 'lucide-react';
import Footer from '@/components/Footer';

// =================================================================
// 1. LANGUAGE TRANSLATIONS AND DATA
// =================================================================
const translations = {
  en: {
    // Header
    govOfIndia: "Government Of India",
    ministry: "MINISTRY OF",
    corporate: "CORPORATE",
    affairs: "AFFAIRS",
    pmInternship: "PM INTERNSHIP",
    learnFromBest: "LEARN FROM THE BEST",
    youthRegistration: "Youth Registration",
    login: "Login",
    
    // Navigation
    home: "HOME",
    guidelines: "GUIDELINES/DOCUMENTATIONS",
    gallery: "GALLERY",
    eligibility: "ELIGIBILITY",
    mobileApp: "MOBILEAPP",
    support: "SUPPORT",
    compendium: "COMPENDIUM",
    
    // Dropdown Items
    // Guidelines Dropdown
    guidelines_sub_guidelines: "Guidelines",
    guidelines_sub_documentation: "Documentation",
    guidelines_sub_forms: "Forms",
    // Support Dropdown
    support_sub_helpcenter: "Help Center",
    support_sub_contactus: "Contact Us",
    support_sub_faq: "FAQ",

    // Main Content
    seedYour: "Seed your",
    bankAccount: "Bank Account",
    withAadhaar: "with Aadhaar",
    toReceive: "to Receive Financial Assistance.",
    description: "To receive your financial assistance without any issues, make sure your bank account is seeded with your Aadhaar. This is a mandatory step to ensure smooth and timely disbursal of funds. Complete the seeding process now and stay hassle-free!",
    checkStatus: "Check Status & Link Aadhaar",
    
    // Announcement
    announcement: "Link Aadhaar with Your Bank Account - Now Easier! You can now seed your Aadhaar directly via the PMIS dashboard. This ensures smooth Direct Benefit Transfer (DBT) payment"
  },
  
  hi: {
    // Header
    govOfIndia: "भारत सरकार",
    ministry: "कॉर्पोरेट मामलों का",
    corporate: "मंत्रालय",
    affairs: "",
    pmInternship: "पीएम इंटर्नशिप",
    learnFromBest: "सर्वोत्तम से सीखें",
    youthRegistration: "युवा पंजीकरण",
    login: "लॉगिन",
    
    // Navigation
    home: "होम",
    guidelines: "दिशानिर्देश/दस्तावेज़",
    gallery: "गैलरी",
    eligibility: "पात्रता",
    mobileApp: "मोबाइल ऐप",
    support: "सहायता",
    compendium: "संग्रह",

    // Dropdown Items
    // Guidelines Dropdown
    guidelines_sub_guidelines: "दिशानिर्देश",
    guidelines_sub_documentation: "दस्तावेज़ीकरण",
    guidelines_sub_forms: "प्रपत्र",
    // Support Dropdown
    support_sub_helpcenter: "सहायता केंद्र",
    support_sub_contactus: "हमसे संपर्क करें",
    support_sub_faq: "अक्सर पूछे जाने वाले प्रश्न",
    
    // Main Content
    seedYour: "अपना बैंक खाता",
    bankAccount: "आधार के साथ",
    withAadhaar: "जोड़ें",
    toReceive: "वित्तीय सहायता प्राप्त करने के लिए।",
    description: "बिना किसी समस्या के अपनी वित्तीय सहायता प्राप्त करने के लिए, सुनिश्चित करें कि आपका बैंक खाता आपके आधार से जुड़ा है। यह धन के सुचारू और समय पर वितरण को सुनिश्चित करने के लिए एक अनिवार्य कदम है। अभी सीडिंग प्रक्रिया पूरी करें और परेशानी मुक्त रहें!",
    checkStatus: "स्थिति जांचें और आधार लिंक करें",
    
    // Announcement
    announcement: "आधार को अपने बैंक खाते से लिंक करें - अब आसान! अब आप PMIS डैशबोर्ड के माध्यम से सीधे अपना आधार सीड कर सकते हैं। यह सुचारू प्रत्यक्ष लाभ अंतरण (DBT) भुगतान सुनिश्चित करता है"
  },
  
  ta: {
    // Header
    govOfIndia: "இந்திய அரசு",
    ministry: "கார்ப்பரேட் விவகார",
    corporate: "அமைச்சகம்",
    affairs: "",
    pmInternship: "பிரதமர் பயிற்சி",
    learnFromBest: "சிறந்தவர்களிடமிருந்து கற்றுக்கொள்ளுங்கள்",
    youthRegistration: "இளைஞர் பதிவு",
    login: "உள்நுழைய",
    
    // Navigation
    home: "முகப்பு",
    guidelines: "வழிகாட்டுதல்கள்/ஆவணங்கள்",
    gallery: "காட்சியகம்",
    eligibility: "தகுதி",
    mobileApp: "மொபைல் ஆப்",
    support: "ஆதரவு",
    compendium: "தொகுப்பு",

    // Dropdown Items
    // Guidelines Dropdown
    guidelines_sub_guidelines: "வழிகாட்டுதல்கள்",
    guidelines_sub_documentation: "ஆவணங்கள்",
    guidelines_sub_forms: "படிவங்கள்",
    // Support Dropdown
    support_sub_helpcenter: "உதவி மையம்",
    support_sub_contactus: "தொடர்பு கொள்ளவும்",
    support_sub_faq: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    
    // Main Content
    seedYour: "உங்கள் வங்கி கணக்கை",
    bankAccount: "ஆதாருடன்",
    withAadhaar: "இணைக்கவும்",
    toReceive: "நிதி உதவி பெற.",
    description: "எந்த சிக்கலும் இல்லாமல் உங்கள் நிதி உதவியைப் பெற, உங்கள் வங்கி கணக்கு உங்கள் ஆதாருடன் இணைக்கப்பட்டுள்ளது என்பதை உறுதிப்படுத்திக்கொள்ளுங்கள். இது நிதிகளின் சீரான மற்றும் சரியான நேரத்தில் விநியோகத்தை உறுதிசெய்வதற்கான கட்டாய நடவடிக்கையாகும். இப்போதே விதைப்பு செயல்முறையை முடித்து, தொல்லையற்ற வாழ்க்கையை வாழுங்கள்!",
    checkStatus: "நிலையைச் சரிபார்க்கவும் & ஆதாரை இணைக்கவும்",
    
    // Announcement
    announcement: "ஆதாரை உங்கள் வங்கி கணக்குடன் இணைக்கவும் - இப்போது எளிதாக! இப்போது நீங்கள் PMIS டாஷ்போர்ட் வழியாக நேரடியாக உங்கள் ஆதாரை விதைக்கலாம். இது சீரான நேரடி நலன் பரிமாற்றம் (DBT) கட்டணத்தை உறுதி செய்கிறது"
  }
  // Other language data (te, bn) are omitted for brevity but would follow the same structure
};

// Language options
const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  // ... (te, bn)
];

// =================================================================
// 2. COMPONENT SEGREGATION
// =================================================================

const TopHeader = ({ t, currentLang, languages, toggleLangDropdown, isLangDropdownOpen, changeLang }) => (
  <div className="bg-slate-900 text-white px-4 py-2 border-b border-slate-700">
    <div className="container mx-auto flex justify-between items-center text-xs sm:text-sm">
      <div className="flex items-center space-x-2">
        {/* Indian Flag Placeholder - Improved Look */}
        <div className="w-5 h-3 overflow-hidden rounded-[1px] shadow-inner">
           <img src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Flag_of_India.png" alt="Indian Flag" className="w-full h-full object-cover" />
        </div>
        <span className="hidden sm:inline">{t.govOfIndia}</span>
      </div>
      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Accessibility & Text Size */}
        <div className="flex space-x-2 text-gray-400">
          <button className="hover:text-white transition-colors text-xs">A-</button>
          <button className="text-white font-bold text-sm">A</button>
          <button className="hover:text-white transition-colors text-xs">A+</button>
        </div>
        
        {/* Language Dropdown */}
        <div className="relative">
          <button 
            onClick={toggleLangDropdown}
            className="flex items-center space-x-1 p-1 rounded-md hover:bg-slate-700 transition-colors text-xs sm:text-sm"
          >
            <Globe size={16} />
            <span className="hidden sm:inline">{languages.find(lang => lang.code === currentLang)?.name}</span>
            <ChevronDown size={14} className={`transform transition-transform ${isLangDropdownOpen ? 'rotate-180' : 'rotate-0'}`} />
          </button>
          
          {isLangDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 bg-white text-black rounded-lg shadow-xl z-50 w-36 sm:w-48 border border-gray-200">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLang(lang.code)}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-orange-100 transition-colors flex justify-between items-center"
                >
                  {lang.nativeName}
                  {currentLang === lang.code && <Check size={16} className="text-orange-500" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);

const MainHeader = ({ t }) => (
  <header className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-40">
    <div className="container mx-auto px-4 py-3 sm:py-4">
      <div className="flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center space-x-2 sm:space-x-4">
           
          <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white rounded-full flex items-center justify-center border-1 border-blue-800 p-0.5 shadow-md">
            {/* Ministry of Corporate Affairs Logo inside blue circle */}
            <div className="  rounded-full flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
                alt="Ministry of Corporate Affairs Logo"
                className="w-6 h-6 sm:w-10 sm:h-10 object-contain"
              />
            </div>
          </div>
          
          <div className="flex flex-col">
            <div className="text-xs sm:text-sm text-gray-700 leading-tight">
              
              <div>{t.ministry}</div>
              <div className="font-extrabold text-blue-900 text-sm sm:text-lg">{t.corporate} {t.affairs}</div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-500 font-medium">GOVERNMENT OF INDIA</div>
          </div>
          
          {/* Separator and PM Internship Logo */}
          <div className="h-10 w-px bg-gray-300 ml-2 hidden lg:block"></div>

          <div className="lg:ml-4 flex items-center">
            <div className="bg-orange-600 p-2 sm:p-3 rounded-lg shadow-md">
              <div className="w-4 h-4 sm:w-6 sm:h-6 bg-white rounded-full flex items-center justify-center font-black text-orange-600 text-lg">P</div>
            </div>
            <div className="ml-2 hidden sm:block">
              <div className="font-extrabold text-base sm:text-xl text-slate-800">{t.pmInternship}</div>
              <div className="text-xs sm:text-sm text-orange-600 font-bold">{t.learnFromBest}</div>
            </div>
          </div>
        </div>

        {/* Auth Buttons and Digital India Logo */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <button className="bg-orange-600 text-white px-3 py-1.5 sm:px-5 sm:py-2 text-sm rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center space-x-1 sm:space-x-2 shadow-md">
            <UserPlus size={18} className="hidden sm:inline" />
            <span>{t.youthRegistration}</span>
          </button>
          <button className="border-2 border-blue-700 text-blue-700 px-3 py-1.5 sm:px-5 sm:py-2 text-sm rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center space-x-1 sm:space-x-2">
            <LogIn size={18} className="hidden sm:inline" />
            <span>{t.login}</span>
          </button>
          
          {/* Digital India Logo Placeholder */}
          <div className="hidden md:block ml-4 w-20 h-8 bg-blue-700 rounded flex items-center justify-center shadow-md">
             
          </div>
        </div>
      </div>
    </div>
  </header>
);

const Navigation = ({ t, isMenuOpen, toggleMenu, isGuidelinesOpen, setIsGuidelinesOpen, isSupportOpen, setIsSupportOpen }) => {
  
  // Array of navigation items - NOW USING TRANSLATION KEYS FOR DROPDOWN
  const navItems = [
    { name: t.home, icon: Home, href: '#', isDropdown: false },
    { 
      name: t.guidelines, 
      icon: FileText, 
      href: '#', 
      isDropdown: true, 
      isOpen: isGuidelinesOpen, 
      toggle: () => setIsGuidelinesOpen(!isGuidelinesOpen), 
      dropdownItems: [
        { label: t.guidelines_sub_guidelines, href: '#' },
        { label: t.guidelines_sub_documentation, href: '#' },
        { label: t.guidelines_sub_forms, href: '#' }
      ]
    },
    { name: t.gallery, icon: Image, href: '#', isDropdown: false },
    { name: t.eligibility, icon: Check, href: '#', isDropdown: false },
    { name: t.mobileApp, icon: Smartphone, href: '#', isDropdown: false },
    { name: t.compendium, icon: BookOpen, href: '#', isDropdown: false },
    { 
      name: t.support, 
      icon: null, 
      href: '#', 
      isDropdown: true, 
      isOpen: isSupportOpen, 
      toggle: () => setIsSupportOpen(!isSupportOpen), 
      dropdownItems: [
        { label: t.support_sub_helpcenter, href: '#' },
        { label: t.support_sub_contactus, href: '#' },
        { label: t.support_sub_faq, href: '#' }
      ]
    },
  ];

  const NavLink = ({ item, isMobile = false }) => {
    const commonClasses = `flex items-center space-x-2 transition-colors w-full ${isMobile ? 'px-4 py-2 hover:bg-slate-700' : 'px-4 py-4 hover:bg-slate-700'}`;
    const Icon = item.icon;

    if (item.isDropdown) {
      return (
        <div className="relative">
          <button 
            onClick={item.toggle}
            className={commonClasses}
          >
            {Icon && <Icon size={18} />}
            <span>{item.name}</span>
            <ChevronDown size={16} className={`ml-1 transform transition-transform ${item.isOpen ? 'rotate-180' : 'rotate-0'}`} />
          </button>
          {item.isOpen && (
            <div className={`absolute top-full ${isMobile ? 'static bg-slate-700 ml-4 py-1' : 'left-0 bg-white text-black shadow-xl rounded-lg w-48 z-50 mt-1'}`}>
              {item.dropdownItems.map((subItem, index) => (
                <a 
                  key={index} 
                  href={subItem.href} 
                  className={`block px-4 py-2 text-sm ${isMobile ? 'hover:bg-slate-600' : 'hover:bg-gray-100'}`}
                >
                  {subItem.label}
                </a>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <a href={item.href} className={commonClasses}>
        {Icon && <Icon size={18} />}
        <span>{item.name}</span>
      </a>
    );
  };

  return (
    <nav className="bg-slate-950 text-white font-medium shadow-xl">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2 xl:space-x-4">
            {navItems.map((item, index) => (
              <NavLink key={index} item={item} />
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex justify-end w-full">
            <button onClick={toggleMenu} className="  text-white">
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-slate-700">
            <div className="py-2 space-y-1">
              {navItems.map((item, index) => (
                <NavLink key={index} item={item} isMobile={true} />
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const MainContent = ({ t }) => (
  <main className="bg-gradient-to-br from-orange-500 to-red-600 min-h-[600px] flex items-center py-16 sm:py-24 overflow-hidden relative">
    {/* Decorative Shapes */}
    <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-400 rounded-full mix-blend-multiply opacity-20 filter blur-3xl animate-blob"></div>
    <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply opacity-20 filter blur-3xl animate-blob animation-delay-4000"></div>

    <div className="container mx-auto px-4 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content (Text) - Span 7/12 on large screens */}
        <div className="text-white lg:col-span-7">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-3 sm:mb-4">
            {t.seedYour} <span className="text-yellow-200">{t.bankAccount}</span>
          </h1>
          
          <div className="bg-blue-800 inline-block px-4 py-2 sm:px-6 sm:py-3 rounded-xl mb-4 sm:mb-6 shadow-xl transform hover:scale-[1.02] transition-transform duration-300">
            <span className="text-lg sm:text-2xl font-bold">
              {t.withAadhaar} {t.toReceive}
            </span>
          </div>
          
          <p className="text-base sm:text-xl leading-relaxed mb-6 sm:mb-10 max-w-3xl font-light">
            {t.description}
          </p>
          
          <button className="bg-white text-blue-800 px-8 py-3 sm:py-4 rounded-full text-lg font-bold hover:bg-gray-200 transition-colors shadow-2xl flex items-center space-x-3 transform hover:-translate-y-1 duration-300">
            <Check size={24} className="text-green-600" />
            <span>{t.checkStatus}</span>
          </button>
        </div>

        {/* Right Content (Visuals) - Span 5/12 on large screens */}
        <div className="relative lg:col-span-5 flex justify-center lg:justify-end">
          {/* Placeholder for PM Modi Image - Centered on mobile */}
          <div className="w-full max-w-md h-72 sm:h-96 bg-gray-200 rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center border-4 border-white transform rotate-3 hover:rotate-0 transition-transform duration-500">
            
          </div>
          
          {/* Aadhaar Card Mockup - Dynamic and eye-catching */}
          <div className="absolute top-1/2 left-0 sm:left-auto sm:right-0 lg:left-0 transform -translate-y-1/2 -rotate-6 sm:rotate-12 lg:rotate-6 transition-transform duration-500 hover:scale-105">
            <div className="w-56 sm:w-64 h-36 sm:h-40 bg-white rounded-xl shadow-2xl p-4 border-2 border-blue-500">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs text-gray-700 font-semibold">भारत सरकार / Government of India</span>
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold">UIDAI</div>
              </div>
              <div className="text-sm sm:text-base font-bold text-blue-900 mb-1">Aadhaar / आधार</div>
              <div className="text-xs text-gray-500 mb-4">**** **** 1234</div>
              
              {/* QR Code placeholder */}
              <div className="absolute bottom-4 right-4 w-10 h-10 sm:w-12 sm:h-12 bg-gray-800 p-1 rounded-sm">
                <div className="w-full h-full bg-white"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
);


// =================================================================
// 3. MAIN LANDING PAGE COMPONENT
// =================================================================

export default function LandingPage() {
  const [currentLang, setCurrentLang] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('language') || 'en';
    }
    return 'en';
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isGuidelinesOpen, setIsGuidelinesOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  
  // Use a fallback for robustness
  const t = translations[currentLang] || translations['en']; 

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleLangDropdown = () => {
    setIsLangDropdownOpen(!isLangDropdownOpen);
  };

  const changeLang = (langCode) => {
    setCurrentLang(langCode);
    setIsLangDropdownOpen(false);
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', langCode);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* 3.1. Top Accessibility and Language Header */}
      <TopHeader 
        t={t} 
        currentLang={currentLang} 
        languages={languages} 
        toggleLangDropdown={toggleLangDropdown} 
        isLangDropdownOpen={isLangDropdownOpen} 
        changeLang={changeLang} 
      />

      {/* 3.2. Announcement Bar - High Contrast and Marquee */}
      <div className="bg-yellow-500 text-black px-4 py-2 text-center text-sm sm:text-base font-semibold overflow-hidden shadow-inner">
        <div className="animate-marquee whitespace-nowrap">
          <span className="mr-12">{t.announcement}</span>
          <span className="mr-12">{t.announcement}</span>
          <span className="mr-12">{t.announcement}</span>
        </div>
      </div>

      {/* 3.3. Main Logo and Auth Header (Sticky for better navigation) */}
      <MainHeader t={t} />

      {/* 3.4. Navigation Bar */}
      <Navigation
        t={t}
        isMenuOpen={isMenuOpen}
        toggleMenu={toggleMenu}
        isGuidelinesOpen={isGuidelinesOpen}
        setIsGuidelinesOpen={setIsGuidelinesOpen}
        isSupportOpen={isSupportOpen}
        setIsSupportOpen={setIsSupportOpen}
      />

      {/* 3.5. Hero Main Content Section */}
      <MainContent t={t} />

      <Footer/>
    </div>
  );
}

 