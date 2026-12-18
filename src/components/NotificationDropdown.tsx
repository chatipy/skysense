import React from 'react';
import { useStore } from '../store/useStore';
import { formatDistanceToNow } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

interface NotificationDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationDropdown({ isOpen, onClose }: NotificationDropdownProps) {
  const { notifications, markAsRead, markAllAsRead, clearNotifications } = useStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-16 right-4 md:right-margin-desktop w-[320px] max-h-[400px] bg-[#1C1F22] backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-[100]"
        >
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/20">
            <h3 className="font-semibold text-on-surface">Notifications</h3>
            <div className="flex gap-3">
              <button 
                onClick={markAllAsRead} 
                className="text-xs text-primary hover:text-primary/80 transition-colors"
              >
                Mark all read
              </button>
              <button 
                onClick={clearNotifications} 
                className="text-xs text-error hover:text-error/80 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
          
          <div className="overflow-y-auto flex-1 no-scrollbar">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-on-surface-variant flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-[40px] opacity-30">notifications_off</span>
                <p className="text-sm">No new notifications</p>
              </div>
            ) : (
              notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  onClick={() => markAsRead(notif.id)}
                  className={`p-4 border-b border-white/5 cursor-pointer transition-colors hover:bg-white/10 ${!notif.read ? 'bg-primary/5 border-l-2 border-l-primary' : 'border-l-2 border-l-transparent'}`}
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <h4 className={`font-medium text-[14px] ${!notif.read ? 'text-primary' : 'text-on-surface'}`}>
                      {notif.title}
                    </h4>
                    <span className="text-[10px] text-on-surface-variant whitespace-nowrap ml-2 bg-black/30 px-2 py-0.5 rounded-full">
                      {formatDistanceToNow(new Date(notif.timestamp), { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-[13px] text-on-surface-variant leading-relaxed">
                    {notif.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
