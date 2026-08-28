import React, { useState } from 'react';
import { EVENT_DATA } from '../types';
import { MessageCircle, Check, Copy } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export function FloatingWhatsApp() {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(EVENT_DATA.whatsappMessage)}`;

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(EVENT_DATA.whatsappMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div 
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2"
      id="floating-whatsapp-container"
    >
      {/* QUICK COPY INVITATION BUTTON */}
      <button
        type="button"
        onClick={handleCopy}
        title="Copy invitation message to clipboard"
        aria-label="Copy invitation message"
        className={`w-10 h-10 rounded-full border shadow-md flex items-center justify-center transition-all active:scale-95 cursor-pointer ${
          isDark 
            ? 'bg-[#1E0D30] border-[#D6A84F]/60 text-[#FFE58F] hover:bg-[#2A1342]' 
            : 'bg-[#FFF8ED] border-[#D6A84F]/50 text-[#542A5E] hover:bg-white'
        }`}
      >
        {copied ? (
          <Check className="w-4 h-4 text-[#25D366]" />
        ) : (
          <Copy className={`w-4 h-4 ${isDark ? 'text-[#FFE58F]/90' : 'text-[#542A5E]/80'}`} />
        )}
      </button>

      {/* MAIN FLOATING WHATSAPP BUTTON */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        id="btn-floating-whatsapp"
        aria-label="Invite via WhatsApp"
        className="group flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-full bg-gradient-to-r from-[#25D366] via-[#1EBE5D] to-[#128C7E] text-white font-semibold text-xs sm:text-sm tracking-wider uppercase shadow-lg hover:shadow-xl hover:scale-103 active:scale-97 transition-all cursor-pointer border border-white/20"
        style={{
          boxShadow: '0 8px 24px -4px rgba(37, 211, 102, 0.45), 0 2px 6px rgba(0, 0, 0, 0.1)',
        }}
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 group-hover:rotate-6 transition-transform" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-white animate-ping opacity-75" />
        </div>
        <span className="whitespace-nowrap">INVITE VIA WHATSAPP</span>
      </a>

      {/* COPIED TOAST NOTIFICATION */}
      {copied && (
        <div 
          className="absolute -top-10 right-0 px-3 py-1 bg-[#29232A] text-white text-xs rounded-md shadow-lg whitespace-nowrap animate-in fade-in slide-in-from-bottom-2"
          role="status"
        >
          Message copied to clipboard!
        </div>
      )}
    </div>
  );
}
