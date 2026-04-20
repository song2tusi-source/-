import React, { useState } from 'react';
import { Upload, Link as LinkIcon, Image as ImageIcon, Shield, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HomeViewProps {
  onImageSelected: (url: string) => void;
}

const EXAMPLES = [
  'https://picsum.photos/seed/ex1/800/600',
  'https://picsum.photos/seed/ex2/800/600',
  'https://picsum.photos/seed/ex3/1200/800',
];

export const HomeView: React.FC<HomeViewProps> = ({ onImageSelected }) => {
  const [url, setUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const imageUrl = URL.createObjectURL(file);
      onImageSelected(imageUrl);
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-text-main sm:text-5xl">
          精准分割 智能查重
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-text-muted">
          只需上传一张图，AI 自动切分并检测相似重复子图，提升内容质量与原创度。
        </p>
      </div>

      <div className="mt-12 space-y-8">
        {/* Upload Card */}
        <div 
          className={`relative panel-card border-2 border-dashed transition-all duration-300 ${
            isDragging 
              ? 'border-primary bg-blue-50/50' 
              : 'border-border bg-panel hover:border-zinc-300'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/20">
              <Upload className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-text-main">
              {isDragging ? '释放以开始上传' : '点击或并拖拽图片至此'}
            </h3>
            <p className="mt-2 text-sm text-text-muted">支持 JPG, PNG, WEBP (最大 10MB)</p>
            
            <button 
              onClick={() => onImageSelected(EXAMPLES[0])}
              className="mt-8 btn-primary px-10 py-3 rounded-lg font-bold transition-all active:scale-95 shadow-md"
            >
              上传并自动分割
            </button>
          </div>

          <div className="border-t border-border bg-zinc-50/50 px-8 py-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-text-muted">
                  <LinkIcon className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  placeholder="项目链接 (Paste image URL)..."
                  className="w-full rounded-lg border border-border bg-panel py-3 pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>
              <button 
                onClick={() => url && onImageSelected(url)}
                className="btn px-8"
              >
                粘贴并加载
              </button>
            </div>
          </div>
        </div>

        {/* Examples */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-muted">
              <ImageIcon className="h-4 w-4" />
              示例图片
            </h4>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {EXAMPLES.map((src, i) => (
              <button
                key={i}
                onClick={() => onImageSelected(src)}
                className="group relative aspect-square overflow-hidden rounded-xl bg-zinc-200 transition-all hover:ring-2 hover:ring-primary"
              >
                <img 
                  src={src} 
                  alt={`Example ${i+1}`} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex gap-4 panel-card p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-primary">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h5 className="font-bold text-text-main">隐私保护</h5>
              <p className="mt-1 text-xs text-text-muted leading-relaxed">检测完成后，除非您选择保存，否则上传的图片将在 24 小时后自动从服务器删除。</p>
            </div>
          </div>
          <div className="flex gap-4 panel-card p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-primary">
              <Info className="h-5 w-5" />
            </div>
            <div>
              <h5 className="font-bold text-text-main">上传建议</h5>
              <p className="mt-1 text-xs text-text-muted leading-relaxed">建议上传单张包含多个子区域的图。图片尺寸不低于 800px 以保证检测精度。</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
