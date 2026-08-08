import { Project } from './types';
import RealTimeObjectDetectionContent from '@/components/projects/RealTimeObjectDetectionContent';

export const realTimeObjectDetection: Project = {
  id: "real-time-object-detection",
  title: "Real-Time Object Detection System",
  description: "High-performance object detection achieving 92 FPS with 87% mAP on COCO dataset using PyTorch and Faster R-CNN",
  date: "2024-03",
  tags: ["Computer Vision", "PyTorch", "Deep Learning", "Real-Time", "CUDA"],
  component: RealTimeObjectDetectionContent,
  draft: true,
};
