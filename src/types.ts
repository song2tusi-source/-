/**
 * ImageSplit Type Definitions
 */

export type AppView = 'home' | 'cropper' | 'results' | 'history';

export interface ImageFile {
  id: string;
  url: string;
  name: string;
  size?: number;
  type?: string;
  lastModified?: number;
}

export interface CropBox {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  index: number;
}

export interface SubImage {
  id: string;
  cropBoxId: string;
  url: string; // Preview URL (cropped)
  index: number;
}

export interface DetectionResult {
  id: string;
  originalImage: ImageFile;
  timestamp: number;
  crops: CropBox[];
  subImages: SubImage[];
  similarityMatrix: number[][]; // 4x4 or NxN
  threshold: 'strict' | 'default' | 'loose';
  pairs: DetectionPair[];
  summary: string;
}

export interface DetectionPair {
  id: string;
  indices: [number, number];
  score: number;
  judgment: 'duplicate' | 'similar' | 'unique';
  reason?: string;
}

export interface HistoryRecord {
  id: string;
  thumbnail: string;
  timestamp: number;
  status: 'completed' | 'failed' | 'processing';
  conclusion: string;
  imageCount: number;
}
