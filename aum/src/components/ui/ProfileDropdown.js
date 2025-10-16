import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./Button";
import { User, Settings, LogOut, ChevronDown } from "lucide-react";

const ProfileDropdown = ({ 
  user = { name: "User", email: "user@example.com" },
  onSettingsClick,
  onLogoutClick,
  onProfileClick,
  className = ""
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const options = [
    {
      label: "Profile",
      Icon: <User className="w-4 h-4" />,
      onClick: () => {
        onProfileClick?.();
        setIsOpen(false);
      },
    },
    {
      label: "Settings",
      Icon: <Settings className="w-4 h-4" />,
      onClick: () => {
        onSettingsClick?.();
        setIsOpen(false);
      },
    },
    {
      label: "Logout",
      Icon: <LogOut className="w-4 h-4" />,
      onClick: () => {
        onLogoutClick?.();
        setIsOpen(false);
      },
    },
  ];

  return (
    <div className={`relative ${className}`}>
      {/* Profile Button */}
      <button
        onClick={toggleMenu}
        style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(255, 107, 53, 0.4)',
          transition: 'all 0.3s ease',
          position: 'relative',
          overflow: 'hidden'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'scale(1.1)';
          e.target.style.boxShadow = '0 6px 25px rgba(255, 107, 53, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'scale(1)';
          e.target.style.boxShadow = '0 4px 20px rgba(255, 107, 53, 0.4)';
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <User className="w-5 h-5 text-white" />
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
              type: "spring",
              stiffness: 300,
              damping: 20,
            }}
            style={{ marginLeft: '2px' }}
          >
            <ChevronDown className="w-3 h-3 text-white" />
          </motion.div>
        </div>
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, scale: 0.95, filter: "blur(10px)" }}
            transition={{
              duration: 0.3,
              type: "spring",
              stiffness: 300,
              damping: 20,
            }}
            className="absolute top-12 right-0 mt-2 min-w-[200px] bg-black/90 backdrop-blur-xl rounded-xl border border-white/10 shadow-2xl overflow-hidden z-50"
          >
            {/* User Info Header */}
            <div className="p-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{user.name}</p>
                  <p className="text-xs text-white/60">{user.email}</p>
                </div>
              </div>
            </div>

            {/* Menu Options */}
            <div className="p-2">
              {options.map((option, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{
                    duration: 0.2,
                    delay: index * 0.05,
                  }}
                >
                  <Button
                    onClick={option.onClick}
                    variant="ghost"
                    className="w-full justify-start gap-3 p-3 text-white/80 hover:text-white hover:bg-orange-500/10 rounded-lg transition-all duration-200"
                  >
                    {option.Icon}
                    <span>{option.label}</span>
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileDropdown;
