import React from 'react';
import { HelpCircle, History, Menu, X } from 'lucide-react';

interface NavbarProps {
  onShowHistory: () => void;
  onShowHelp: () => void;
  onGoHome: () => void;
  title?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onShowHistory, onShowHelp, onGoHome, title = 'SplitCheck AI' }) => {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-border bg-panel">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <button 
            onClick={onGoHome}
            className="flex items-center gap-3 hover:opacity-90"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold">
              S
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-text-main tracking-tight whitespace-nowrap">
                SplitCheck AI
              </span>
              <span className="hidden text-sm font-normal text-text-muted sm:block">
                | {title}
              </span>
            </div>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={onShowHistory}
            className="btn text-text-muted hover:text-text-main"
          >
            <History className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">历史记录</span>
          </button>
          <button 
            onClick={onShowHelp}
            className="btn h-9 w-9 p-0 text-text-muted hover:text-text-main"
          >
            <HelpCircle className="h-4 w-4" />
          </button>
        </div>
      </div>
    </nav>
  );
};
