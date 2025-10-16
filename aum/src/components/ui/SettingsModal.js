import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { X, Settings, Bell, Volume2, VolumeX, User, Shield, HelpCircle, Globe } from 'lucide-react';

export function SettingsModal({ isOpen, onClose }) {
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);
  const [language, setLanguage] = useState('en');

  // For 3D card effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [10, -10]);
  const rotateY = useTransform(mouseX, [-300, 300], [-10, 10]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />
        
        {/* Modal Content */}
        <div className="min-h-screen w-screen bg-black relative overflow-hidden flex items-center justify-center">
          {/* Background gradient effect - AUM orange theme */}
          <div className="absolute inset-0 bg-gradient-to-b from-orange-500/40 via-orange-700/50 to-black" />
          
          {/* Subtle noise texture overlay */}
          <div 
            className="absolute inset-0 opacity-[0.03] mix-blend-soft-light" 
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              backgroundSize: '200px 200px'
            }}
          />

          {/* Top radial glow - Orange theme */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[120vh] h-[60vh] rounded-b-[50%] bg-orange-400/20 blur-[80px]" />
          <motion.div 
            className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[100vh] h-[60vh] rounded-b-full bg-orange-300/20 blur-[60px]"
            animate={{ 
              opacity: [0.15, 0.3, 0.15],
              scale: [0.98, 1.02, 0.98]
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity,
              repeatType: "mirror"
            }}
          />

          {/* Animated glow spots */}
          <div className="absolute left-1/4 top-1/4 w-96 h-96 bg-white/5 rounded-full blur-[100px] animate-pulse opacity-40" />
          <div className="absolute right-1/4 bottom-1/4 w-96 h-96 bg-white/5 rounded-full blur-[100px] animate-pulse delay-1000 opacity-40" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 text-white/60 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-md relative z-10"
            style={{ perspective: 1500 }}
          >
            <motion.div
              className="relative"
              style={{ rotateX, rotateY }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              whileHover={{ z: 10 }}
            >
              <div className="relative group">
                {/* Card glow effect */}
                <motion.div 
                  className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-70 transition-opacity duration-700"
                  animate={{
                    boxShadow: [
                      "0 0 10px 2px rgba(255,255,255,0.03)",
                      "0 0 15px 5px rgba(255,255,255,0.05)",
                      "0 0 10px 2px rgba(255,255,255,0.03)"
                    ],
                    opacity: [0.2, 0.4, 0.2]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: "easeInOut", 
                    repeatType: "mirror" 
                  }}
                />

                {/* Traveling light beam effect */}
                <div className="absolute -inset-[1px] rounded-2xl overflow-hidden">
                  <motion.div 
                    className="absolute top-0 left-0 h-[3px] w-[50%] bg-gradient-to-r from-transparent via-white to-transparent opacity-70"
                    animate={{ 
                      left: ["-50%", "100%"],
                      opacity: [0.3, 0.7, 0.3]
                    }}
                    transition={{ 
                      left: { duration: 2.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 1 },
                      opacity: { duration: 1.2, repeat: Infinity, repeatType: "mirror" }
                    }}
                  />
                  
                  <motion.div 
                    className="absolute top-0 right-0 h-[50%] w-[3px] bg-gradient-to-b from-transparent via-white to-transparent opacity-70"
                    animate={{ 
                      top: ["-50%", "100%"],
                      opacity: [0.3, 0.7, 0.3]
                    }}
                    transition={{ 
                      top: { duration: 2.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 1, delay: 0.6 },
                      opacity: { duration: 1.2, repeat: Infinity, repeatType: "mirror", delay: 0.6 }
                    }}
                  />
                  
                  <motion.div 
                    className="absolute bottom-0 right-0 h-[3px] w-[50%] bg-gradient-to-r from-transparent via-white to-transparent opacity-70"
                    animate={{ 
                      right: ["-50%", "100%"],
                      opacity: [0.3, 0.7, 0.3]
                    }}
                    transition={{ 
                      right: { duration: 2.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 1, delay: 1.2 },
                      opacity: { duration: 1.2, repeat: Infinity, repeatType: "mirror", delay: 1.2 }
                    }}
                  />
                  
                  <motion.div 
                    className="absolute bottom-0 left-0 h-[50%] w-[3px] bg-gradient-to-b from-transparent via-white to-transparent opacity-70"
                    animate={{ 
                      bottom: ["-50%", "100%"],
                      opacity: [0.3, 0.7, 0.3]
                    }}
                    transition={{ 
                      bottom: { duration: 2.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 1, delay: 1.8 },
                      opacity: { duration: 1.2, repeat: Infinity, repeatType: "mirror", delay: 1.8 }
                    }}
                  />
                </div>

                {/* Card border glow */}
                <div className="absolute -inset-[0.5px] rounded-2xl bg-gradient-to-r from-white/3 via-white/7 to-white/3 opacity-0 group-hover:opacity-70 transition-opacity duration-500" />
                
                {/* Glass card background */}
                <div className="relative bg-black/40 backdrop-blur-xl rounded-2xl p-6 border border-white/[0.05] shadow-2xl overflow-hidden">
                  {/* Header */}
                  <div className="text-center space-y-1 mb-6">
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", duration: 0.8 }}
                      className="mx-auto w-10 h-10 rounded-full border border-white/10 flex items-center justify-center relative overflow-hidden"
                    >
                      <Settings className="w-5 h-5 text-orange-500" />
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-50" />
                    </motion.div>

                    <motion.h1
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80"
                    >
                      Settings & Help
                    </motion.h1>
                    
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-white/60 text-xs"
                    >
                      Customize your AUM Assistant experience
                    </motion.p>
                  </div>

                  {/* Settings Content */}
                  <div className="space-y-6">

                    {/* Notification Settings */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-medium text-white/80 flex items-center gap-2">
                        <Bell className="w-4 h-4 text-orange-500" />
                        Notifications
                      </h3>
                      
                      <div className="space-y-2">
                        {/* Notification Toggle */}
                        <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                          <div className="flex items-center gap-3">
                            <Bell className="w-4 h-4 text-orange-500" />
                            <span className="text-sm text-white/80">Enable Notifications</span>
                          </div>
                          <button
                            onClick={() => setNotifications(!notifications)}
                            className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
                              notifications ? 'bg-orange-500' : 'bg-white/20'
                            }`}
                          >
                            <motion.div
                              className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-md"
                              animate={{ x: notifications ? 28 : 4 }}
                              transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                          </button>
                        </div>

                        {/* Sound Toggle */}
                        <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                          <div className="flex items-center gap-3">
                            {sound ? <Volume2 className="w-4 h-4 text-orange-500" /> : <VolumeX className="w-4 h-4 text-orange-500" />}
                            <span className="text-sm text-white/80">Sound Effects</span>
                          </div>
                          <button
                            onClick={() => setSound(!sound)}
                            className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
                              sound ? 'bg-orange-500' : 'bg-white/20'
                            }`}
                          >
                            <motion.div
                              className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-md"
                              animate={{ x: sound ? 28 : 4 }}
                              transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Help Section */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-medium text-white/80 flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-orange-500" />
                        Help & Support
                      </h3>
                      
                      <div className="space-y-2">
                        <button className="w-full p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors text-left">
                          <div className="flex items-center gap-3">
                            <User className="w-4 h-4 text-orange-500" />
                            <span className="text-sm text-white/80">User Guide</span>
                          </div>
                        </button>
                        
                        <button className="w-full p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors text-left">
                          <div className="flex items-center gap-3">
                            <HelpCircle className="w-4 h-4 text-orange-500" />
                            <span className="text-sm text-white/80">Frequently Asked Questions</span>
                          </div>
                        </button>
                        
                        <button className="w-full p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors text-left">
                          <div className="flex items-center gap-3">
                            <Shield className="w-4 h-4 text-orange-500" />
                            <span className="text-sm text-white/80">Contact Support</span>
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* About Section */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-medium text-white/80 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-orange-500" />
                        About
                      </h3>
                      
                      <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                        <div className="text-sm text-white/60 space-y-1">
                          <p>AUM Assistant v1.0.0</p>
                          <p>Powered by AI to help you with Auburn University at Montgomery information.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}

export default SettingsModal;
