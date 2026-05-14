import { create } from 'zustand';
import { AllocationAlgorithm, AllocationResult, AlertEntry, MemoryBlock, ProcessRequest, SimulationEvent } from '../types';
import { allocateSingleStep, initializeMemory, runAllocationSimulation } from '../utils/allocator';

interface SimulationState {
  algorithm: AllocationAlgorithm;
  memorySize: number;
  speed: number;
  darkMode: boolean;
  isPaused: boolean;
  stepIndex: number;
  stepBlocks: MemoryBlock[];
  stepEvents: SimulationEvent[];
  requests: ProcessRequest[];
  history: SimulationEvent[];
  memoryBlocks: MemoryBlock[];
  metrics: {
    utilization: number;
    efficiency: number;
    internalFragmentation: number;
    externalFragmentation: number;
  };
  alerts: AlertEntry[];
  selectedProcess?: ProcessRequest;
  addRequest: (request: ProcessRequest) => void;
  updateRequest: (id: string, partial: Partial<ProcessRequest>) => void;
  removeRequest: (id: string) => void;
  setAlgorithm: (algorithm: AllocationAlgorithm) => void;
  setMemorySize: (size: number) => void;
  setSpeed: (speed: number) => void;
  toggleDarkMode: () => void;
  startStepSimulation: () => void;
  advanceStep: () => void;
  togglePause: () => void;
  resetSimulation: () => void;
  runSimulation: (attackerMode?: boolean) => void;
  addAlert: (alert: AlertEntry) => void;
  clearAlerts: () => void;
}

const defaultState = {
  algorithm: 'BOMDSAF-DS' as AllocationAlgorithm,
  memorySize: 128,
  speed: 1,
  darkMode: false,
  isPaused: false,
  stepIndex: 0,
  stepBlocks: initializeMemory(128),
  stepEvents: [] as SimulationEvent[],
  requests: [
    { id: 'A', size: 18, blocks: 1, priority: 1 },
    { id: 'B', size: 28, blocks: 1, priority: 2 },
  ] as ProcessRequest[],
  history: [] as SimulationEvent[],
  memoryBlocks: initializeMemory(128),
  metrics: {
    utilization: 0,
    efficiency: 0,
    internalFragmentation: 0,
    externalFragmentation: 0,
  },
  alerts: [] as AlertEntry[],
};

export const useSimulationStore = create<SimulationState>((set, get) => ({
  ...defaultState,
  addRequest: (request) => set((state) => ({ requests: [...state.requests, request] })),
  updateRequest: (id, partial) => set((state) => ({ requests: state.requests.map((req) => (req.id === id ? { ...req, ...partial } : req)) })),
  removeRequest: (id) => set((state) => ({ requests: state.requests.filter((req) => req.id !== id) })),
  setAlgorithm: (algorithm) => set({ algorithm }),
  setMemorySize: (size) => set({ memorySize: size }),
  setSpeed: (speed) => set({ speed }),
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  resetSimulation: () => set({ history: [], memoryBlocks: initializeMemory(get().memorySize), metrics: defaultState.metrics, alerts: [] }),
  startStepSimulation: () => set((state) => ({
    stepIndex: 0,
    stepBlocks: initializeMemory(state.memorySize),
    stepEvents: [],
    isPaused: false,
  })),
  advanceStep: () => {
    const state = get();
    if (state.stepIndex >= state.requests.length) {
      return;
    }
    const nextRequest = state.requests[state.stepIndex];
    const events = [...state.stepEvents];
    const updatedBlocks = allocateSingleStep(state.stepBlocks, nextRequest, state.algorithm, events);
    const metrics = state.metrics;
    set({
      stepIndex: state.stepIndex + 1,
      stepBlocks: updatedBlocks,
      stepEvents: events,
      memoryBlocks: updatedBlocks,
      metrics,
    });
  },
  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
  runSimulation: (attackerMode = false) => {
    const { requests, algorithm, memorySize } = get();
    const attackerRequests = attackerMode ? [...requests, { id: 'X', size: 10, blocks: 1, priority: requests.length + 1, isAttacker: true }] : requests;
    const result: AllocationResult = runAllocationSimulation(attackerRequests, algorithm, memorySize, attackerMode);
    const newAlerts = result.events.map((event, index) => ({
      id: `alert-${event.timestamp}-${index}`,
      time: new Date(event.timestamp).toLocaleTimeString(),
      title: event.type === 'honeypot' ? 'Honeypot breach detected' : 'Memory event',
      description: event.message,
      severity: event.severity,
    }));

    set({
      memoryBlocks: result.memoryBlocks,
      metrics: result.metrics,
      history: result.events,
      alerts: [...newAlerts, ...get().alerts].slice(0, 16),
    });
  },
  addAlert: (alert) => set((state) => ({ alerts: [alert, ...state.alerts].slice(0, 20) })),
  clearAlerts: () => set({ alerts: [] }),
}));
