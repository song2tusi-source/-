import React from 'react';
import { X, Info, Shield, HelpCircle, ChevronRight, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm" 
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-panel shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border p-5">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-bold text-text-main">帮助与设置</h2>
              </div>
              <button 
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-100 transition-colors"
              >
                <X className="h-5 w-5 text-text-muted" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto p-6 space-y-6">
              {/* Section: Threshold */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-text-main">
                  <Settings className="h-5 w-5" />
                  <h3 className="font-bold">检测阈值说明</h3>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: '严格', desc: '微小差异视为不同', color: 'bg-[#d1fae5] text-[#065f46]' },
                    { label: '默认', desc: '平衡精度与容错率', color: 'bg-primary text-white' },
                    { label: '宽松', desc: '仅过滤高度重复', color: 'bg-[#fef3c7] text-[#92400e]' },
                  ].map((item) => (
                    <div key={item.label} className="panel-card p-3 flex flex-col items-center text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold mb-2 ${item.color}`}>{item.label}</span>
                      <p className="text-[10px] text-text-muted leading-tight">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section: Suggestion */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-text-main">
                  <Info className="h-5 w-5" />
                  <h3 className="font-bold">上传建议</h3>
                </div>
                <div className="bg-bg/50 rounded-xl p-4 space-y-3">
                  {[
                    '图像分辨率建议在 800px × 800px 以上以保证特征提取精度。',
                    '支持 JPG, PNG, WEBP, BMP 等常见位图格式。',
                    '如果您上传的是 GIF，系统仅会取其第一帧进行检测。'
                  ].map((text, i) => (
                    <div key={i} className="flex gap-2">
                      <ChevronRight className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span className="text-xs text-text-muted leading-relaxed">{text}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section: Privacy */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-text-main">
                  <Shield className="h-5 w-5" />
                  <h3 className="font-bold">隐私声明</h3>
                </div>
                <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-4">
                  <p className="text-xs text-text-muted leading-relaxed italic">
                    “我们尊重您的内容。所有上传图片仅用于本次计算，不用于模型训练。您可以在检测结果页面选择手动清除所有记录。”
                  </p>
                </div>
              </section>
            </div>

            <div className="border-t border-border bg-bg/20 p-5 flex items-center justify-between">
              <span className="text-xs text-text-muted">v1.0.4-beta (2026.04)</span>
              <button 
                onClick={onClose}
                className="btn-primary py-2 px-8 rounded-lg"
              >
                关闭
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
