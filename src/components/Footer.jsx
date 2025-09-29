'use client';

import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Youtube, Instagram, Linkedin, X, Smartphone, Globe } from 'lucide-react';

// =================================================================
// 1. LANGUAGE TRANSLATIONS AND DATA
// =================================================================

const footerTranslations = {
    en: {
        getToKnow: "Get to Know",
        partnerCompanies: "Partner Companies",
        manuals: "Manuals",
        videos: "Videos",
        privacyPolicy: "Privacy Policy",
        socialMedia: "Social Media",
        contactUs: "Contact Us",
        address: "A Wing, 5th Floor, Shastri Bhawan, Dr. Rajendra Prasad Road, New Delhi-110001",
        email: "pminternship[at]mca.gov.in",
        phone: "1800 11 6090",
        buildVersion: "Build Version:",
        totalVisitors: "Total Visitors",
        siteOwnedBy: "This site is owned by",
        ministryCorporateAffairs: "Ministry of Corporate Affairs.",
        allRightsReserved: "All Rights Reserved.",
        technicalCollaboration: "Technical collaboration with",
        downloadMobileApp: "Download Mobile App",
        downloadAppText: "Click the button below to download the app or scan the QR code with your phone.",
        dbt: "DIRECT BENEFIT TRANSFER (DBT) PAYMENT",
        dbtStatus: "Check DBT Status",
    },
    
    hi: {
        getToKnow: "जानें",
        partnerCompanies: "भागीदार कंपनियाँ",
        manuals: "मैनुअल",
        videos: "वीडियो",
        privacyPolicy: "गोपनीयता नीति",
        socialMedia: "सोशल मीडिया",
        contactUs: "संपर्क करें",
        address: "ए विंग, 5वीं मंजिल, शास्त्री भवन, डॉ. राजेंद्र प्रसाद रोड, नई दिल्ली-110001",
        email: "pminternship[at]mca.gov.in",
        phone: "1800 11 6090",
        buildVersion: "बिल्ड संस्करण:",
        totalVisitors: "कुल आगंतुक",
        siteOwnedBy: "यह साइट इसके स्वामित्व में है",
        ministryCorporateAffairs: "कॉर्पोरेट मामलों का मंत्रालय।",
        allRightsReserved: "सभी अधिकार सुरक्षित।",
        technicalCollaboration: "तकनीकी सहयोग के साथ",
        downloadMobileApp: "मोबाइल ऐप डाउनलोड करें",
        downloadAppText: "ऐप डाउनलोड करने के लिए नीचे दिए गए बटन पर क्लिक करें या अपने फोन से QR कोड स्कैन करें।",
        dbt: "प्रत्यक्ष लाभ अंतरण (DBT) भुगतान",
        dbtStatus: "डीबीटी स्थिति जांचें",
    },

    ta: {
        getToKnow: "அறிந்து கொள்ள",
        partnerCompanies: "கூட்டாளி நிறுவனங்கள்",
        manuals: "கையேடுகள்",
        videos: "வீடியோக்கள்",
        privacyPolicy: "தனியுரிமைக் கொள்கை",
        socialMedia: "சமூக ஊடகங்கள்",
        contactUs: "எங்களைத் தொடர்பு கொள்ளவும்",
        address: "A விங், 5வது தளம், சாஸ்திரி பவன், டாக்டர். இராஜேந்திர பிரசாத் சாலை, புது தில்லி-110001",
        email: "pminternship[at]mca.gov.in",
        phone: "1800 11 6090",
        buildVersion: "உருவாக்கப் பதிப்பு:",
        totalVisitors: "மொத்தப் பார்வையாளர்கள்",
        siteOwnedBy: "இந்தத் தளத்திற்குச் சொந்தமானது",
        ministryCorporateAffairs: "கார்ப்பரேட் விவகார அமைச்சகம்.",
        allRightsReserved: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
        technicalCollaboration: "தொழில்நுட்ப ஒத்துழைப்புடன்",
        downloadMobileApp: "மொபைல் செயலியைப் பதிவிறக்கவும்",
        downloadAppText: "பயன்பாட்டைப் பதிவிறக்க கீழே உள்ள பொத்தானைக் கிளிக் செய்யவும் அல்லது உங்கள் மொபைலால் QR குறியீட்டை ஸ்கேன் செய்யவும்.",
        dbt: "நேரடி நன்மை பரிமாற்ற (DBT) கட்டணம்",
        dbtStatus: "DBT நிலையைச் சரிபார்க்கவும்",
    }
};

const SocialLink = ({ Icon, bgColor, href }) => (
    <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer" 
        className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 transform hover:scale-110 shadow-md ${bgColor}`}
        aria-label={Icon.name}
    >
        <Icon size={20} className="text-white" />
    </a>
);

const FooterLink = ({ href, label }) => (
    <a 
        href={href} 
        className="text-gray-300 text-sm hover:text-orange-400 transition-colors duration-200 block mb-2 font-light"
    >
        {label}
    </a>
);

export default function Footer() {
    // 1. Get initial language from localStorage, falling back to 'en'
    const [currentLang, setCurrentLang] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('language') || 'en';
        }
        return 'en';
    });

    // Sync language with localStorage changes and custom event
    useEffect(() => {
        const handleStorage = (event) => {
            if (event.key === 'language') {
                setCurrentLang(event.newValue || 'en');
            }
        };
        const handleLangChange = () => {
            const lang = localStorage.getItem('language') || 'en';
            setCurrentLang(lang);
        };
        window.addEventListener('storage', handleStorage);
        window.addEventListener('languageChanged', handleLangChange);
        // Check on mount in case localStorage changed before mount
        handleLangChange();
        return () => {
            window.removeEventListener('storage', handleStorage);
            window.removeEventListener('languageChanged', handleLangChange);
        };
    }, []);

    // 2. Load translation based on currentLang
    const t = footerTranslations[currentLang] || footerTranslations.en;

    // Dummy data for visual representation
    const buildVersion = "1758558855355";
    const totalVisitorsCount = "4,16,15,408";

    // Social Media Links (placeholders)
    const socialLinks = [
        { Icon: Youtube, bgColor: 'bg-red-600', href: '#' },
        { Icon: Instagram, bgColor: 'bg-purple-600', href: '#' },
        { Icon: Linkedin, bgColor: 'bg-blue-600', href: '#' },
        { Icon: X, bgColor: 'bg-black', href: '#' },
    ];
    
    // Get to Know Links
    const getToKnowLinks = [
        { label: t.partnerCompanies, href: '#' },
        { label: "Guidelines", href: '#' },
        { label: "FAQs", href: '#' },
        { label: t.manuals, href: '#' },
        { label: t.videos, href: '#' },
        { label: t.privacyPolicy, href: '#' },
    ];

    return (
        <footer className="bg-slate-900 text-white pt-12 pb-6 shadow-2xl">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-8 md:gap-12 border-b border-slate-700 pb-8">
                    
                    {/* Column 1: Logos & Social Media (Span 3/12 on large screens) */}
                    <div className="md:col-span-1 lg:col-span-3">
                        <div className="flex flex-col space-y-4">
                            {/* MCA Logo Placeholder */}
                            <div className="flex items-center space-x-2">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Ministry_of_Corporate_Affairs%2C_Government_of_India.png" alt="Ministry of Corporate Affairs Logo" className="w-24 h-auto" />
                                {/* BISAG-N Logo Placeholder */}
                                <div className="w-24 h-12 bg-white rounded-md flex items-center justify-center border border-gray-300 shadow-inner">
                                    <span className="text-xs text-blue-900 font-bold">BISAG-N</span>
                                </div>
                            </div>

                            <h3 className="text-sm font-semibold mt-4 text-gray-400">{t.socialMedia}</h3>
                            <div className="flex space-x-3">
                                {socialLinks.map((link, index) => (
                                    <SocialLink key={index} {...link} />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Get to Know (Span 2/12 on large screens) */}
                    <div className="md:col-span-1 lg:col-span-2">
                        <h3 className="text-lg font-bold mb-4 text-orange-400 border-b-2 border-orange-400 inline-block pb-1">{t.getToKnow}</h3>
                        <nav>
                            {getToKnowLinks.map((link, index) => (
                                <FooterLink key={index} {...link} />
                            ))}
                        </nav>
                    </div>

                    {/* Column 3: Contact Us (Span 3/12 on large screens) */}
                    <div className="md:col-span-1 lg:col-span-3">
                        <h3 className="text-lg font-bold mb-4 text-orange-400 border-b-2 border-orange-400 inline-block pb-1">{t.contactUs}</h3>
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <MapPin size={20} className="text-orange-400 flex-shrink-0 mt-1" />
                                <address className="not-italic text-gray-300 text-sm leading-relaxed">{t.address}</address>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                                <Mail size={20} className="text-orange-400 flex-shrink-0" />
                                <a href={`mailto:${t.email}`} className="text-sm text-gray-300 hover:text-orange-400 transition-colors">{t.email}</a>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                                <Phone size={20} className="text-orange-400 flex-shrink-0" />
                                <span className="text-xl font-extrabold text-white">{t.phone}</span>
                            </div>
                        </div>
                    </div>

                    {/* Column 4: Mobile App Download (Span 4/12 on large screens) */}
                    <div className="md:col-span-1 lg:col-span-4 flex flex-col justify-between">
                        <div>
                            {/* Build Version and Visitors */}
                            <p className="text-xs font-medium mb-3 text-gray-400">
                                {t.buildVersion} {buildVersion}
                            </p>

                            <div className="bg-orange-600 px-4 py-2 rounded-lg shadow-xl inline-block mb-6">
                                <span className="text-2xl font-black">{totalVisitorsCount}</span>
                                <span className="ml-2 text-xs font-semibold uppercase">{t.totalVisitors}</span>
                            </div>
                        </div>

                        {/* Mobile App Section */}
                        <div className="mt-6 md:mt-0">
                            <h3 className="text-lg font-bold mb-2 text-orange-400">{t.downloadMobileApp}</h3>
                            <p className="text-gray-300 text-sm mb-4">{t.downloadAppText}</p>
                            
                            <div className="flex items-center space-x-4">
                                {/* Google Play Button Placeholder */}
                                <a href="#" target="_blank" rel="noopener noreferrer">
                                    <div className="bg-black text-white p-2 rounded-lg flex items-center space-x-2 hover:bg-gray-800 transition-colors shadow-lg">
                                        <Smartphone size={24} />
                                        <span className="font-semibold text-sm">Get it on Google Play</span>
                                    </div>
                                </a>
                                {/* QR Code Placeholder */}
                                <div className="w-12 h-12 bg-white flex items-center justify-center rounded-md">
                                    <div className="w-8 h-8 bg-black"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom / Copyright */}
                <div className="text-center md:flex justify-between items-center pt-4 text-xs text-gray-400">
                    <p className="order-2 md:order-1 mb-2 md:mb-0">
                        © 2024 PM-**INTERNSHIP**. {t.allRightsReserved}
                    </p>
                    <p className="order-1 md:order-2 mb-2 md:mb-0">
                        {t.siteOwnedBy} <strong>{t.ministryCorporateAffairs}</strong>.<br className="md:hidden" />
                        {t.technicalCollaboration} <strong>BISAG-N</strong>
                    </p>
                </div>
            </div>
        </footer>
    );
}
