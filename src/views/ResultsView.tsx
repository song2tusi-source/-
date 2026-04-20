import React, { useState } from 'react';
import { Download, Save, Share2, HelpCircle, AlertCircle, ChevronRight, FileText, CheckCircle2 } from 'lucide-react';
import { MOCK_DETECTION_RESULT } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

interface ResultsViewProps {
  onBack: () => void;
  onShowHistory: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ onBack, onShowHistory }) => {
  const [selectedPair, setSelectedPair] = useState<number | null>(0);
  const [threshold, setThreshold] = useState<'strict' | 'default' | 'loose'>('default');

  const { similarityMatrix, subImages, pairs, summary } = MOCK_DETECTION_RESULT;

  const getIntensityColors = (score: number) => {
    if (score >= 0.9) return 'bg-[#fee2e2] text-[#b91c1c] border-[#fecaca]';
    if (score >= 0.7) return 'bg-[#fef3c7] text-[#92400e] border-[#fde68a]';
    if (score >= 0.4) return 'bg-[#d1fae5] text-[#065f46] border-[#a7f3d0]';
    return 'bg-zinc-50 text-zinc-400 border-border';
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white font-bold">S</div>
          <div>
            <h1 className="text-xl font-bold text-text-main tracking-tight">SplitCheck AI <span className="font-normal text-text-muted">| 检测结果</span></h1>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={onBack} className="btn">修改裁切</button>
          <button onClick={onShowHistory} className="btn">保存记录</button>
          <button className="btn-primary px-6 rounded-md">导出报告</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Source View */}
        <div className="panel-card flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-border bg-zinc-50/50">
            <span className="text-sm font-bold">原图分块分布</span>
            <button className="text-xs font-bold text-primary hover:underline">编辑分界线</button>
          </div>
          <div className="p-4 flex-1">
            <div className="relative aspect-square rounded-lg border-2 border-dashed border-zinc-200 bg-zinc-50 flex items-center justify-center overflow-hidden">
              <img 
                src={MOCK_DETECTION_RESULT.originalImage.url} 
                className="h-full w-full object-cover opacity-50 grayscale" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-2 grid grid-cols-2 grid-rows-2 gap-1 pointer-events-none">
                {[1,2,3,4].map(i => (
                  <div key={i} className={`border-2 border-primary bg-primary/10 flex items-start p-1`}>
                    <span className="bg-primary text-white text-[10px] px-1.5 py-0.5 rounded font-bold">{i}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <h5 className="text-xs font-bold text-text-muted uppercase mb-3">子图预览 (4)</h5>
              <div className="grid grid-cols-4 gap-2">
                {subImages.map((img, i) => (
                  <div key={i} className="aspect-square rounded border border-border bg-zinc-100 overflow-hidden">
                    <img src={img.url} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Center: Similarity Matrix */}
        <div className="panel-card flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-border bg-zinc-50/50">
            <span className="text-sm font-bold">相似度矩阵 (Similarity Matrix)</span>
          </div>
          <div className="p-6 flex flex-col h-full">
            <div className="grid grid-cols-5 gap-2 mb-6">
              <div />
              {[1, 2, 3, 4].map(i => <div key={i} className="flex h-10 w-10 items-center justify-center text-[10px] font-bold text-text-muted">#{i}</div>)}
              {[1, 2, 3, 4].map((row, i) => (
                <React.Fragment key={row}>
                  <div className="flex h-10 w-10 items-center justify-center text-[10px] font-bold text-text-muted">#{row}</div>
                  {similarityMatrix[i].map((val, j) => (
                    <div 
                      key={j} 
                      className={`flex h-10 w-10 items-center justify-center rounded border text-[10px] font-bold transition-transform hover:scale-105 cursor-pointer ${getIntensityColors(val)}`}
                    >
                      {i === j ? '-' : `${(val * 100).toFixed(0)}%`}
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
            <p className="text-[11px] text-text-muted mt-auto leading-relaxed border-t border-border pt-4">
              提示：点击单元格查看配对详情。红色表示可能重复。
            </p>
          </div>
        </div>

        {/* Right: Detailed Comparison */}
        <div className="panel-card flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-border bg-zinc-50/50">
            <span className="text-sm font-bold">配对详情 (#2 vs #3)</span>
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">高度重复</span>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex gap-2">
              <div className="flex-1 aspect-square rounded border border-border bg-zinc-50 overflow-hidden">
                <img src={subImages[1].url} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 aspect-square rounded border border-border bg-zinc-50 overflow-hidden">
                <img src={subImages[2].url} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-sm text-text-muted">结构相似度 (SSIM)</span>
                <span className="text-sm font-bold">0.984</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-sm text-text-muted">特征点匹配</span>
                <span className="text-sm font-bold">124 个</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-text-muted">建议操作</span>
                <span className="text-sm font-bold text-[#b91c1c]">删除重复项</span>
              </div>
            </div>

            <div className="bg-[#F9FAFB] rounded-lg border-l-4 border-primary p-4">
              <h6 className="text-[12px] font-bold mb-1">系统总结</h6>
              <p className="text-[12px] text-text-muted leading-relaxed">
                在当前阈值设置下，子图 #2 与 #3 的重合度过高，极有可能是重复上传或切割重叠。建议重新调整裁切框或剔除其中之一。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Threshold Footer */}
      <div className="panel-card mt-6 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold">判定阈值 (Threshold):</span>
          <div className="flex rounded-lg bg-zinc-100 p-1">
            {(['strict', 'default', 'loose'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setThreshold(t)}
                className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${threshold === t ? 'bg-white shadow-sm text-primary' : 'text-text-muted hover:text-text-main'}`}
              >
                {t === 'strict' ? '严格' : t === 'default' ? '默认' : '宽松'}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 sm:mt-0 text-[11px] text-text-muted flex gap-4 divide-x divide-border">
          <span>检测耗时: 1.2s</span>
          <span className="pl-4">环境: API_PRODUCTION</span>
          <span className="pl-4">隐私模式: 已开启</span>
        </div>
      </div>
    </div>
  );
};
