import React, { useState } from 'react';
import { ArrowLeft, RefreshCcw, RotateCcw, ZoomIn, ZoomOut, Check, Trash2, Edit2 } from 'lucide-react';
import { motion } from 'motion/react';
import { SubImage } from '../types';

interface CropperViewProps {
  imageUrl: string;
  onBack: () => void;
  onConfirm: () => void;
}

const MOCK_SUB_IMAGES: SubImage[] = [
  { id: '1', cropBoxId: 'c1', url: 'https://picsum.photos/seed/sub1/200/200', index: 1 },
  { id: '2', cropBoxId: 'c2', url: 'https://picsum.photos/seed/sub2/200/200', index: 2 },
  { id: '3', cropBoxId: 'c3', url: 'https://picsum.photos/seed/sub3/200/200', index: 3 },
  { id: '4', cropBoxId: 'c4', url: 'https://picsum.photos/seed/sub4/200/200', index: 4 },
];

export const CropperView: React.FC<CropperViewProps> = ({ imageUrl, onBack, onConfirm }) => {
  const [zoom, setZoom] = useState(1);

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden bg-bg">
      {/* Canvas Area */}
      <div className="relative flex-1 overflow-hidden p-8 flex items-center justify-center">
        <div className="absolute top-4 left-4 flex gap-2 z-10">
          <button 
            onClick={onBack}
            className="btn h-10 w-10 p-0 shadow-sm"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        </div>

        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
          <div className="flex flex-col panel-card overflow-hidden">
            <button onClick={() => setZoom(z => Math.min(2, z + 0.1))} className="p-3 hover:bg-zinc-50 border-b border-border transition-colors"><ZoomIn className="h-5 w-5" /></button>
            <button onClick={() => setZoom(z => Math.max(0.5, z - 0.1))} className="p-3 hover:bg-zinc-50 border-b border-border transition-colors"><ZoomOut className="h-5 w-5" /></button>
            <button onClick={() => setZoom(1)} className="p-3 hover:bg-zinc-50 transition-colors"><RotateCcw className="h-5 w-5" /></button>
          </div>
          <button className="btn-primary h-12 w-12 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95">
            <RefreshCcw className="h-5 w-5" />
          </button>
        </div>

        <div className="relative h-full w-full flex items-center justify-center">
          <motion.div 
            style={{ scale: zoom }}
            className="relative shadow-xl rounded-lg overflow-hidden border-2 border-border bg-panel p-2"
          >
            <img 
              src={imageUrl} 
              alt="Source" 
              className="max-h-[70vh] w-auto pointer-events-none rounded-sm"
              referrerPolicy="no-referrer"
            />
            
            {/* Split Grid Overlay (from Design HTML) */}
            <div className="absolute top-2 left-2 right-2 bottom-2 grid grid-cols-2 grid-rows-2 gap-1 pointer-events-none">
              {[1, 2, 3, 4].map(idx => (
                <div key={idx} className="border-2 border-primary bg-primary/10 flex items-start p-1">
                  <span className="bg-primary text-white text-[10px] px-1.5 py-0.5 rounded font-bold">{idx}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sidebar Controls */}
      <div className="w-full lg:w-96 border-l border-border bg-panel flex flex-col h-full">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-bold text-text-main">子图预览</h2>
          <p className="mt-1 text-sm text-text-muted">已识别到 4 个切分区域。您可以点击右侧按钮微调边缘。</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-50/30">
          {MOCK_SUB_IMAGES.map((img) => (
            <div key={img.id} className="group relative panel-card p-3 transition-all hover:border-primary/30">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 overflow-hidden rounded-lg bg-zinc-100 border border-border">
                  <img src={img.url} alt={`Sub ${img.index}`} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-text-muted">ID: #{img.index}</span>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-text-muted hover:text-primary transition-colors"><Edit2 className="h-4 w-4" /></button>
                      <button className="p-1.5 text-text-muted hover:text-red-500 transition-colors"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                  <h4 className="mt-1 text-sm font-bold text-text-main">子图分割块</h4>
                  <div className="mt-2 h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[100%]" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-border bg-bg/20">
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={onBack}
              className="btn h-12"
            >
              返回上传
            </button>
            <button 
              onClick={onConfirm}
              className="btn-primary h-12 rounded-lg font-bold shadow-md"
            >
              <Check className="h-4 w-4 mr-2" />
              确认并检测
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
