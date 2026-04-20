import { HistoryRecord, DetectionResult } from './types';

export const MOCK_HISTORY: HistoryRecord[] = [
  {
    id: '1',
    thumbnail: 'https://picsum.photos/seed/hist1/200/200',
    timestamp: Date.now() - 3600000,
    status: 'completed',
    conclusion: '发现 2 组高度重复子图',
    imageCount: 4,
  },
  {
    id: '2',
    thumbnail: 'https://picsum.photos/seed/hist2/200/200',
    timestamp: Date.now() - 86400000,
    status: 'completed',
    conclusion: '所有子图均具有唯一性',
    imageCount: 4,
  },
];

export const MOCK_DETECTION_RESULT: DetectionResult = {
  id: 'res_1',
  originalImage: { id: 'img_1', url: 'https://picsum.photos/seed/main/800/600', name: 'example.png' },
  timestamp: Date.now(),
  crops: [], // Will be filled
  subImages: [
    { id: 'sub_1', cropBoxId: 'c1', url: 'https://picsum.photos/seed/sub1/200/200', index: 1 },
    { id: 'sub_2', cropBoxId: 'c2', url: 'https://picsum.photos/seed/sub2/200/200', index: 2 },
    { id: 'sub_3', cropBoxId: 'c3', url: 'https://picsum.photos/seed/sub3/200/200', index: 3 },
    { id: 'sub_4', cropBoxId: 'c4', url: 'https://picsum.photos/seed/sub4/200/200', index: 4 },
  ],
  similarityMatrix: [
    [1, 0.95, 0.4, 0.2],
    [0.95, 1, 0.35, 0.15],
    [0.4, 0.35, 1, 0.88],
    [0.2, 0.15, 0.88, 1],
  ],
  threshold: 'default',
  pairs: [
    { id: 'p1', indices: [0, 1], score: 95, judgment: 'duplicate', reason: '构图与细节高度吻合' },
    { id: 'p2', indices: [2, 3], score: 88, judgment: 'similar', reason: '色彩及主要轮廓一致' },
  ],
  summary: '检测到两对相似子图，建议重新切分或剔除冗余。',
};
