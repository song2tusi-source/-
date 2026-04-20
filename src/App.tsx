/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomeView } from './views/HomeView';
import { CropperView } from './views/CropperView';
import { ResultsView } from './views/ResultsView';
import { HistoryView } from './views/HistoryView';
import { HelpModal } from './components/HelpModal';
import { AppView, HistoryRecord } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  const handleImageSelected = (url: string) => {
    setSelectedImage(url);
    setCurrentView('cropper');
  };

  const handleConfirmCrops = () => {
    setCurrentView('results');
  };

  const handleViewHistory = () => {
    setCurrentView('history');
  };

  const handleGoHome = () => {
    setSelectedImage(null);
    setCurrentView('home');
  };

  const menuActions = {
    onShowHistory: () => setCurrentView('history'),
    onShowHelp: () => setIsHelpOpen(true),
    onGoHome: handleGoHome,
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col font-sans">
      <Navbar {...menuActions} title={currentView === 'results' ? '检测详情' : undefined} />
      
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <HomeView onImageSelected={handleImageSelected} />
            </motion.div>
          )}

          {currentView === 'cropper' && selectedImage && (
            <motion.div
              key="cropper"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="absolute inset-0"
              transition={{ duration: 0.3 }}
            >
              <CropperView 
                imageUrl={selectedImage} 
                onBack={handleGoHome} 
                onConfirm={handleConfirmCrops} 
              />
            </motion.div>
          )}

          {currentView === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <ResultsView onBack={() => setCurrentView('cropper')} onShowHistory={handleViewHistory} />
            </motion.div>
          )}

          {currentView === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <HistoryView onBack={handleGoHome} onViewDetail={(r) => setCurrentView('results')} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      {/* Footer Branding */}
      <footer className="py-10 border-t border-border mt-12 bg-panel">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">
          <p>© 2026 SplitCheck AI duplicate detection engine.</p>
          <div className="flex gap-8">
            <button className="hover:text-primary transition-colors">API Docs</button>
            <button className="hover:text-primary transition-colors">Terms</button>
            <button className="hover:text-primary transition-colors">Privacy</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

