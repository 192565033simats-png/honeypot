export type AllocationAlgorithm = 'FirstFit' | 'BestFit' | 'WorstFit' | 'BOMDSAF-DS';

export interface ProcessRequest {
  id: string;
  size: number;
  blocks: number;
  priority: number;
  isAttacker?: boolean;
}

export interface MemoryBlock {
  id: string;
  start: number;
  size: number;
  status: 'free' | 'allocated' | 'honeypot' | 'suspicious';
  processId?: string;
  isHoneypot?: boolean;
  metadata?: Record<string, unknown>;
}

export interface FragmentationMetrics {
  internalFragmentation: number;
  externalFragmentation: number;
  utilization: number;
  efficiency: number;
}

export interface AllocationResult {
  memoryBlocks: MemoryBlock[];
  metrics: FragmentationMetrics;
  events: SimulationEvent[];
}

export interface SimulationEvent {
  timestamp: number;
  type: 'allocation' | 'deallocation' | 'attack' | 'honeypot' | 'compaction' | 'warning';
  message: string;
  severity: 'info' | 'warning' | 'critical';
  relatedBlockIds?: string[];
}

export interface AlertEntry {
  id: string;
  time: string;
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'critical';
}
