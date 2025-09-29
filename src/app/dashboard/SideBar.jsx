'use client';

import React, { useState, useEffect, createContext, useContext, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
// import Link from "next/link"; // Next.js Link removed
// import { useRouter, usePathname } from 'next/navigation'; // Next.js navigation hooks removed

import {
  Home, Upload, Briefcase, Heart, Layers, BarChart2, LogOut,
  ChevronFirst, Crown, Coffee, Star, GitBranch, X
} from "lucide-react";

const SidebarContext = createContext();

// Mock implementations for missing Next.js hooks/functions
// Use a placeholder function for navigation
const useNavigate = () => (path) => {
    console.log(`Navigating to: ${path}`);
    window.location.href = path;
};
// Use a mock function for path to simulate active state based on URL hash or simple path logic
const usePathname = () => {
    if (typeof window !== 'undefined') {
        // Simple check based on URL path
        return window.location.pathname;
    }
    return '/app/dashboard'; // Default path if window is undefined
};


// =================================================================
// 1. Sidebar Component (Parent) - Updated for PIMS Orange/White theme
// =================================================================

export const SideBar = () => {
  const router = { push: useNavigate() }; // Mock router for Next.js consistency
  const [expanded, setExpanded] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  // Removed theme state as only 'light' mode (white/orange) is now supported by the CSS
  const [username, setUsername] = useState("Guest");
  const [profilePicture, setProfilePicture] = useState("");
  const [showProfileModal, setShowProfileModal] = useState(false);
  const profileRef = useRef(null);

  // Detect screen size and manage mobile collapse
  useEffect(() => {
    const checkScreenSize = () => {
      const isMd = window.innerWidth < 768;
      setIsMobile(isMd);
      // Collapse sidebar automatically on mobile screens if currently expanded
      if (isMd && expanded) setExpanded(false);
      // Expand sidebar automatically if transitioning back to desktop view
      if (!isMd && !expanded) setExpanded(true);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, [expanded]);

  // Removed useEffect for theme management as dark mode is removed.

  // Removed toggleTheme function.

  const handleLogout = () => {
    // Reset local state and navigate using Next.js router mock
    setUsername("Guest");
    setProfilePicture("");
    // Removed setTheme("light");
    router.push("/login");
  };

  const userInitial = username.charAt(0).toUpperCase();

  const sidebarVariants = {
    expanded: { width: 256 },
    collapsed: { width: 80 },
  };

  return (
    <>
      <motion.aside
        variants={sidebarVariants}
        animate={expanded ? "expanded" : "collapsed"}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="h-screen relative flex-shrink-0"
      >
        {/* Changed bg to plain white, border to light gray, removed dark mode classes */}
        <nav className="h-full flex flex-col bg-white border-r border-gray-200 shadow-lg">
          {/* Logo and Toggle */}
          <motion.div className="p-4 pb-2 flex justify-between items-center">
            <motion.div className="flex items-center cursor-pointer" onClick={() => !expanded && setExpanded(true)}>
              <motion.img
                // LOGO URL UPDATED TO PIMS LOGO
                src="https://pminternship.mca.gov.in/assets/images/img/pm_internship_logo_eng.svg"
                alt="PIMS logo"
                className="w-10 h-10"
                animate={{ scale: expanded ? 1 : 1.1 }}
                transition={{ duration: 0.2 }}
              />
              {/* App name changed to PIMS, text color adjusted */}
              {expanded && <span className="ml-3 text-lg font-bold text-gray-900">PIMS</span>}
            </motion.div>
            {expanded && (
              <motion.button
                onClick={() => { if (isMobile && !expanded) return; setExpanded(curr => !curr); }}
                // Adjusted colors: light gray background, orange hover, plain gray text
                className={`p-2 rounded-xl bg-gray-100 hover:bg-orange-100 text-gray-600 transition-colors ${isMobile && !expanded ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <motion.div animate={{ rotate: expanded ? 0 : 180 }} transition={{ duration: 0.3 }}>
                  <ChevronFirst size={18} />
                </motion.div>
              </motion.button>
            )}
          </motion.div>

          {/* Menu Items */}
          <SidebarContext.Provider value={{ expanded }}>
            <motion.ul className="flex-1 px-3 space-y-1 overflow-y-auto">
              <SidebarItem icon={<BarChart2 size={20} />} text="Dashboard" to="/app/dashboard" />
              <SidebarItem icon={<Upload size={20} />} text="Upload Resume" to="/app/upload-resume" />
              <SidebarItem icon={<Briefcase size={20} />} text="Job Fit for You" to="/app/job-fit" />
              <SidebarItem icon={<Heart size={20} />} text="Liked Jobs" to="/app/liked-jobs" alert />
              <SidebarItem icon={<Layers size={20} />} text="Portfolio Builder" to="/app/site-builder" alert />
              <SidebarItem icon={<Home size={20} />} text="Back Home" to="/" />
            </motion.ul>
          </SidebarContext.Provider>

          {/* Footer */}
          <motion.div className="border-t border-gray-200 flex flex-col p-3 space-y-2">
            {/* Removed Theme Switch button and functionality */}

            {/* User Profile - Adjusted colors for plain mode */}
            <motion.button
              ref={profileRef}
              // Hover uses light orange instead of gray
              className="flex items-center p-3 rounded-xl cursor-pointer hover:bg-orange-50 transition-colors w-full"
              onClick={() => setShowProfileModal(!showProfileModal)}
            >
              {profilePicture ? (
                <motion.img src={profilePicture} alt="Profile" className="w-10 h-10 rounded-full object-cover shadow-lg" />
              ) : (
                // Initial background changed from gray to light orange/orange text
                <motion.div className="w-10 h-10 rounded-full bg-orange-200 text-orange-800 flex items-center justify-center font-bold shadow-lg">
                  {userInitial}
                </motion.div>
              )}
              {expanded && (
                <div className="ml-3 flex-1 text-left">
                  {/* Text colors adjusted */}
                  <h4 className="font-semibold text-gray-900">{username}</h4>
                  <span className="text-xs text-gray-500">Free Plan</span>
                </div>
              )}
            </motion.button>

            {/* Logout - Retained red for action, adjusted hover to light orange/red */}
            <motion.button
              className="flex items-center justify-center p-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors w-full"
              onClick={handleLogout}
            >
              <LogOut size={20} />
              {expanded && <span className="ml-3">Logout</span>}
            </motion.button>
          </motion.div>
        </nav>
      </motion.aside>

      {/* Profile Modal */}
      {showProfileModal && (
        <ProfileModal
          isOpen={showProfileModal}
          onClose={() => setShowProfileModal(false)}
          username={username}
          userInitial={userInitial}
          profilePicture={profilePicture}
          profileRef={profileRef}
          expanded={expanded}
        />
      )}
    </>
  );
};

// =================================================================
// 2. SidebarItem Component - Updated for PIMS Orange/White theme
// =================================================================

const SidebarItem = ({ icon, text, to, alert }) => {
  const { expanded } = useContext(SidebarContext);
  const pathname = usePathname(); // Replaced useLocation
  const active = pathname === to;

  return (
    <a href={to}> {/* Replaced Next.js Link with standard <a> tag */}
      <motion.li
        className={`relative flex items-center py-3 px-3 font-medium rounded-xl cursor-pointer transition-all group ${
          active
            // ACTIVE: Light Orange background, Orange text
            ? "bg-orange-100 text-orange-700"
            // INACTIVE: Light gray hover, Gray text
            : "hover:bg-gray-100 text-gray-600"
        }`}
        whileHover={{ scale: 1.02, x: 2 }}
        whileTap={{ scale: 0.98 }}
      >
        <motion.div animate={{ scale: active ? 1.1 : 1 }}>{icon}</motion.div>
        {expanded && <span className="ml-3">{text}</span>}
        {/* Alert dot color maintained (red) */}
        {alert && <motion.div className={`absolute w-2 h-2 rounded-full bg-red-500 ${expanded ? "right-3" : "top-2 right-2"}`} animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} />}
      </motion.li>
    </a>
  );
};

// =================================================================
// 3. ProfileModal Component - Updated for PIMS Orange/White theme
// =================================================================

const ProfileModal = ({ isOpen, onClose, username, userInitial, profilePicture, profileRef, expanded }) => {
  const menuItems = [
    { icon: <Crown size={18} />, text: "Upgrade to Pro", color: "text-yellow-600" },
    { icon: <GitBranch size={18} />, text: "Contribute", color: "text-green-600" },
    { icon: <Coffee size={18} />, text: "Donate", color: "text-red-600" },
    { icon: <Star size={18} />, text: "Write a Review", color: "text-blue-600" },
  ];

  const handleItemClick = (itemText) => {
    console.log(`Clicked: ${itemText}`);
    onClose();
  };

  const getModalPosition = () => {
    if (!profileRef.current) return {};
    const rect = profileRef.current.getBoundingClientRect();
    // Calculate position to appear above the profile button
    const modalWidth = expanded ? 280 : 200;
    return {
      position: "fixed",
      bottom: window.innerHeight - rect.top + 10, // Align bottom edge to top of button + small offset
      left: rect.left,
      width: modalWidth
    };
  };

  // Use the calculated position style
  const modalStyle = getModalPosition();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-transparent z-40" onClick={onClose} />

          {/* Modal Content - Changed background to white, removed dark mode classes */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl shadow-2xl border border-gray-200 p-4 z-50 transform translate-y-[-10px]"
            style={modalStyle}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                {profilePicture ? (
                  <motion.img src={profilePicture} alt="Profile" className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  // Initial background changed from gray to light orange/orange text
                  <motion.div className="w-10 h-10 rounded-full bg-orange-200 text-orange-800 flex items-center justify-center font-bold">{userInitial}</motion.div>
                )}
                <div className="ml-3">
                  {/* Text colors adjusted */}
                  <h3 className="font-bold text-gray-900 text-sm">{username}</h3>
                  <p className="text-xs text-gray-500">Free Plan</p>
                </div>
              </div>
              <motion.button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                <X size={16} className="text-gray-500" />
              </motion.button>
            </div>
            <div className="space-y-1">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.text}
                  // Hover uses light gray instead of dark gray
                  className="w-full flex items-center p-2 rounded-lg hover:bg-gray-100 transition-colors group"
                  onClick={() => handleItemClick(item.text)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <span className={`${item.color} group-hover:scale-110 transition-transform`}>{item.icon}</span>
                  <span className="ml-3 text-gray-700 text-sm font-medium">{item.text}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SideBar;