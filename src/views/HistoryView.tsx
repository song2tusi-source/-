import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, Calendar, Trash2, Download, AlertCircle } from 'lucide-react';
import { MOCK_HISTORY } from '../constants';
import { HistoryRecord } from '../types';

interface HistoryViewProps {
  onBack: () => void;
  onViewDetail: (record: HistoryRecord) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ onBack, onViewDetail }) => {
  const [search, setSearch] = useState('');

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      {/* Header */}
      <div className="flex flex-col gap-6 mb-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="btn h-10 w-10 p-0"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <h1 className="text-2xl font-bold text-text-main tracking-tight">检测历史</h1>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />
            <input 
              type="text" 
              placeholder="搜索文件名、结论关键词..."
              className="w-full rounded-lg border border-border bg-panel py-3 pl-10 pr-4 text-sm focus:border-primary focus:outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="btn px-6">
            <Filter className="h-4 w-4 mr-2" /> 筛选
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_HISTORY.map((item) => (
          <div key={item.id} className="group panel-card flex flex-col transition-all hover:border-primary/20">
            <div className="relative aspect-video w-full overflow-hidden border-b border-border">
              <img src={item.thumbnail} alt={item.conclusion} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute top-2 right-2">
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-sm ${item.status === 'completed' ? 'bg-[#d1fae5] text-[#065f46]' : 'bg-[#fee2e2] text-[#b91c1c]'}`}>
                  {item.status}
                </span>
              </div>
            </div>
            
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                  <Calendar className="h-3 w-3" />
                  {new Date(item.timestamp).toLocaleDateString()}
                </div>
                <span className="text-[10px] font-bold text-primary capitalize">{item.imageCount} 个切分块</span>
              </div>
              
              <h3 className="font-bold text-text-main leading-tight mb-4 line-clamp-2">
                {item.conclusion}
              </h3>

              <div className="mt-auto pt-4 flex items-center justify-between border-t border-border">
                <button 
                  onClick={() => onViewDetail(item)}
                  className="text-xs font-bold text-primary hover:underline"
                >
                  查看详情
                </button>
                <div className="flex gap-2">
                  <button className="p-1.5 text-text-muted hover:text-text-main transition-colors" title="下载报告"><Download className="h-4 w-4" /></button>
                  <button className="p-1.5 text-text-muted hover:text-red-500 transition-colors" title="删除记录"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Empty / Load more */}
        <button className="flex h-full min-h-[200px] flex-col items-center justify-center panel-card border-dashed border-2 bg-transparent text-text-muted transition-all hover:border-primary/50 hover:bg-zinc-50">
          <AlertCircle className="mb-2 h-8 w-8 text-border" />
          <p className="text-sm font-bold">没有更多历史记录</p>
        </button>
      </div>
    </div>
  );
};
