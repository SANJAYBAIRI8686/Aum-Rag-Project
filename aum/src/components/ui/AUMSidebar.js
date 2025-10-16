import React, { useState } from "react";
import { Sidebar, SidebarBody, SidebarLink } from "./Sidebar";
import { 
  Search, 
  Plus, 
  MessageSquare, 
  Settings, 
  HelpCircle,
  History,
  User
} from "lucide-react";
import { motion } from "framer-motion";

export function AUMSidebar({ 
  onNewChat, 
  onSearchHistory, 
  onSettings, 
  recentConversations = [],
  onConversationClick 
}) {
  const [open, setOpen] = useState(false);

  const links = [
    {
      label: "New Chat",
      href: "#",
      icon: (
        <Plus className="text-orange-500 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: "Search History",
      href: "#",
      icon: (
        <Search className="text-orange-500 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: "Recent Chats",
      href: "#",
      icon: (
        <History className="text-orange-500 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: "Settings & Help",
      href: "#",
      icon: (
        <Settings className="text-orange-500 h-5 w-5 flex-shrink-0" />
      ),
    },
  ];

  return (
    <div className="h-full bg-gray-800">
      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
            {open ? <AUMLogo /> : <AUMLogoIcon />}
            
            <div className="mt-8 flex flex-col gap-2">
              {links.map((link, idx) => (
                <SidebarLink 
                  key={idx} 
                  link={link}
                  onClick={() => {
                    if (link.label === "New Chat") onNewChat?.();
                    if (link.label === "Search History") onSearchHistory?.();
                    if (link.label === "Settings & Help") onSettings?.();
                  }}
                />
              ))}
            </div>

            {/* Recent Conversations */}
            {open && recentConversations.length > 0 && (
              <div className="mt-6">
                <div className="text-xs text-gray-400 mb-3 px-2">Recent Conversations</div>
                <div className="flex flex-col gap-1 max-h-60 overflow-y-auto">
                  {recentConversations.slice(0, 8).map((conversation) => (
                    <div
                      key={conversation.id}
                      onClick={() => onConversationClick?.(conversation)}
                      className="flex items-center gap-2 py-2 px-2 rounded-lg hover:bg-gray-700 cursor-pointer transition-colors group"
                    >
                      <MessageSquare className="text-gray-400 h-4 w-4 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-gray-200 truncate group-hover:text-white transition-colors">
                          {conversation.title}
                        </div>
                        <div className="text-xs text-gray-500 truncate">
                          {conversation.timestamp}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="border-t border-gray-700 pt-4">
            <SidebarLink
              link={{
                label: "AUM Assistant",
                href: "#",
                icon: (
                  <div className="h-7 w-7 flex-shrink-0 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                ),
              }}
            />
          </div>
        </SidebarBody>
      </Sidebar>
    </div>
  );
}

export const AUMLogo = () => {
  return (
    <div className="font-normal flex space-x-2 items-center text-sm text-white py-1 relative z-20">
      <div className="h-6 w-6 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-lg flex-shrink-0 flex items-center justify-center">
        <span className="text-white font-bold text-xs">A</span>
      </div>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-bold text-white whitespace-pre text-lg"
      >
        AUM
      </motion.span>
    </div>
  );
};

export const AUMLogoIcon = () => {
  return (
    <div className="font-normal flex space-x-2 items-center text-sm text-white py-1 relative z-20">
      <div className="h-6 w-6 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-lg flex-shrink-0 flex items-center justify-center">
        <span className="text-white font-bold text-xs">A</span>
      </div>
    </div>
  );
};

