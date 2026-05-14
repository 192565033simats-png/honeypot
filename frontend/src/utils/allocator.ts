import { AllocationAlgorithm, AllocationResult, FragmentationMetrics, MemoryBlock, ProcessRequest, SimulationEvent } from '../types';

const DEFAULT_MEMORY_SIZE = 128;
const HONEYPOT_GAP = 2;

function createFreeMemory(size: number): MemoryBlock[] {
  return [
    {
      id: 'free-0',
      start: 0,
      size,
      status: 'free',
    },
  ];
}

function buildHoneypot(start: number, size: number, processId: string): MemoryBlock {
  return {
    id: `honeypot-${processId}-${start}`,
    start,
    size,
    status: 'honeypot',
    isHoneypot: true,
    metadata: { trap: true },
  };
}

function splitBlock(block: MemoryBlock, splitSize: number): [MemoryBlock, MemoryBlock?] {
  if (splitSize >= block.size) {
    return [block];
  }

  const allocated = { ...block, size: splitSize };
  const remainder = {
    ...block,
    id: `${block.id}-r`,
    start: block.start + splitSize,
    size: block.size - splitSize,
  };
  return [allocated, remainder];
}

function calculateMetrics(blocks: MemoryBlock[], totalSize: number): FragmentationMetrics {
  const allocated = blocks.filter((block) => block.status === 'allocated').reduce((sum, block) => sum + block.size, 0);
  const internal = blocks
    .filter((block) => block.status === 'allocated' && block.metadata?.slack)
    .reduce((sum, block) => sum + Number(block.metadata?.slack || 0), 0);
  const freeBlocks = blocks.filter((block) => block.status === 'free');
  const external = freeBlocks.reduce((sum, block) => sum + block.size, 0);
  const utilization = totalSize === 0 ? 0 : (allocated / totalSize) * 100;
  const efficiency = Math.max(0, utilization - external / totalSize * 100);

  return {
    internalFragmentation: Number(internal.toFixed(1)),
    externalFragmentation: Number(external.toFixed(1)),
    utilization: Number(utilization.toFixed(1)),
    efficiency: Number(efficiency.toFixed(1)),
  };
}

function mergeFreeSegments(blocks: MemoryBlock[]): MemoryBlock[] {
  const merged: MemoryBlock[] = [];
  const sorted = [...blocks].sort((a, b) => a.start - b.start);

  for (const block of sorted) {
    if (merged.length === 0) {
      merged.push(block);
      continue;
    }
    const last = merged[merged.length - 1];
    if (last.status === 'free' && block.status === 'free' && last.start + last.size === block.start) {
      merged[merged.length - 1] = { ...last, size: last.size + block.size };
    } else {
      merged.push(block);
    }
  }

  return merged;
}

function chooseBlockIndex(blocks: MemoryBlock[], request: ProcessRequest, algorithm: AllocationAlgorithm): number {
  const freeBlocks = blocks
    .map((block, index) => ({ block, index }))
    .filter(({ block }) => block.status === 'free' && block.size >= request.size + HONEYPOT_GAP);

  if (!freeBlocks.length) {
    return -1;
  }

  if (algorithm === 'FirstFit') {
    return freeBlocks[0].index;
  }

  if (algorithm === 'BestFit') {
    return freeBlocks.reduce((best, current) => {
      if (current.block.size < best.block.size) {
        return current;
      }
      return best;
    }).index;
  }

  if (algorithm === 'WorstFit' || algorithm === 'BOMDSAF-DS') {
    return freeBlocks.reduce((worst, current) => {
      if (current.block.size > worst.block.size) {
        return current;
      }
      return worst;
    }).index;
  }

  return freeBlocks[0].index;
}

function applyAllocation(
  blocks: MemoryBlock[],
  request: ProcessRequest,
  algorithm: AllocationAlgorithm,
  events: SimulationEvent[],
): MemoryBlock[] {
  const candidateIndex = chooseBlockIndex(blocks, request, algorithm);
  if (candidateIndex === -1) {
    events.push({
      timestamp: Date.now(),
      type: 'warning',
      severity: 'warning',
      message: `Allocation failed for process ${request.id}: insufficient contiguous memory.`,
    } as SimulationEvent);
    return blocks;
  }

  const target = blocks[candidateIndex];
  const allocatedBlock = {
    id: `alloc-${request.id}-${target.start}`,
    start: target.start,
    size: request.size,
    status: 'allocated' as const,
    processId: request.id,
    metadata: { isAttacker: request.isAttacker ?? false, slack: target.size - request.size - HONEYPOT_GAP },
  };
  const honeypotBlock = buildHoneypot(target.start + request.size, HONEYPOT_GAP, request.id);
  const remainderSize = target.size - request.size - HONEYPOT_GAP;

  const remainderBlock = remainderSize > 0
    ? {
        id: `${target.id}-tail`,
        start: honeypotBlock.start + HONEYPOT_GAP,
        size: remainderSize,
        status: 'free' as const,
      }
    : undefined;

  const updated = [...blocks.slice(0, candidateIndex), allocatedBlock, honeypotBlock];
  if (remainderBlock) updated.push(remainderBlock);
  updated.push(...blocks.slice(candidateIndex + 1));

  events.push({
    timestamp: Date.now(),
    type: 'allocation',
    severity: 'info',
    message: `Allocated process ${request.id} with ${request.size} units and inserted honeypot trap.`,
    relatedBlockIds: [allocatedBlock.id, honeypotBlock.id],
  });

  return mergeFreeSegments(updated);
}

function simulateAttackerAttack(blocks: MemoryBlock[], events: SimulationEvent[]): MemoryBlock[] {
  const vulnerableHoneypots = blocks.filter((block) => block.status === 'honeypot');
  if (!vulnerableHoneypots.length) return blocks;

  const target = vulnerableHoneypots[Math.floor(Math.random() * vulnerableHoneypots.length)];
  const suspicious = { ...target, status: 'suspicious' as const };
  const updated = blocks.map((block) => (block.id === target.id ? suspicious : block));

  events.push({
    timestamp: Date.now(),
    type: 'honeypot',
    severity: 'critical',
    message: `Unauthorized access detected at honeypot page ${target.id}. Attack traced to adjacent process segment.`,
    relatedBlockIds: [target.id],
  });

  return updated;
}

export function initializeMemory(size = DEFAULT_MEMORY_SIZE): MemoryBlock[] {
  return createFreeMemory(size);
}

export function allocateSingleStep(
  blocks: MemoryBlock[],
  request: ProcessRequest,
  algorithm: AllocationAlgorithm,
  events: SimulationEvent[],
): MemoryBlock[] {
  return applyAllocation(blocks, request, algorithm, events);
}

export function runAllocationSimulation(
  requests: ProcessRequest[],
  algorithm: AllocationAlgorithm,
  totalSize = DEFAULT_MEMORY_SIZE,
  allowAttack = true,
): AllocationResult {
  let blocks = initializeMemory(totalSize);
  const events: SimulationEvent[] = [];

  const segmentedRequests = requests
    .map((request, index) => ({ ...request, priority: request.priority ?? index }))
    .sort((a, b) => a.priority - b.priority);

  for (const request of segmentedRequests) {
    blocks = applyAllocation(blocks, request, algorithm, events);
    if (algorithm === 'BOMDSAF-DS') {
      blocks = mergeFreeSegments(blocks);
    }
  }

  if (allowAttack && requests.some((request) => request.isAttacker)) {
    blocks = simulateAttackerAttack(blocks, events);
  }

  const metrics = calculateMetrics(blocks, totalSize);

  return { memoryBlocks: blocks, metrics, events };
}

export function compactMemory(blocks: MemoryBlock[], events: SimulationEvent[]): MemoryBlock[] {
  const allocatedBlocks = blocks.filter((block) => block.status === 'allocated');
  let cursor = 0;
  const compacted: MemoryBlock[] = [];

  for (const block of allocatedBlocks.sort((a, b) => a.start - b.start)) {
    compacted.push({ ...block, start: cursor });
    cursor += block.size;
    compacted.push(buildHoneypot(cursor, HONEYPOT_GAP, block.processId || 'compacted'));
    cursor += HONEYPOT_GAP;
  }

  if (cursor < blocks.reduce((sum, block) => Math.max(sum, block.start + block.size), 0)) {
    compacted.push({ id: 'free-compacted', start: cursor, size: blocks.reduce((sum, block) => Math.max(sum, block.start + block.size), 0) - cursor, status: 'free' });
  }

  events.push({
    timestamp: Date.now(),
    type: 'compaction',
    severity: 'info',
    message: 'Performed memory compaction and repositioned active allocations to reduce fragmentation.',
  });

  return mergeFreeSegments(compacted);
}
