import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus, Play, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { useSimulationStore } from '../hooks/useSimulationStore';
import { AllocationAlgorithm, ProcessRequest } from '../types';

const algorithmOptions: AllocationAlgorithm[] = ['FirstFit', 'BestFit', 'WorstFit', 'BOMDSAF-DS'];

export function DashboardPage() {
  const [nextId, setNextId] = useState(68);
  const [newSize, setNewSize] = useState(16);
  const [newBlocks, setNewBlocks] = useState(1);
  const [newPriority, setNewPriority] = useState(1);
  const algorithm = useSimulationStore((state) => state.algorithm);
  const memorySize = useSimulationStore((state) => state.memorySize);
  const speed = useSimulationStore((state) => state.speed);
  const requests = useSimulationStore((state) => state.requests);
  const metrics = useSimulationStore((state) => state.metrics);
  const isPaused = useSimulationStore((state) => state.isPaused);
  const stepIndex = useSimulationStore((state) => state.stepIndex);
  const runSimulation = useSimulationStore((state) => state.runSimulation);
  const startStepSimulation = useSimulationStore((state) => state.startStepSimulation);
  const advanceStep = useSimulationStore((state) => state.advanceStep);
  const togglePause = useSimulationStore((state) => state.togglePause);
  const setAlgorithm = useSimulationStore((state) => state.setAlgorithm);
  const setMemorySize = useSimulationStore((state) => state.setMemorySize);
  const setSpeed = useSimulationStore((state) => state.setSpeed);
  const addRequest = useSimulationStore((state) => state.addRequest);
  const removeRequest = useSimulationStore((state) => state.removeRequest);

  const allocationSummary = useMemo(() => {
    return requests.map((request) => ({
      label: `${request.id} (${request.size})`,
      value: request.size,
    }));
  }, [requests]);

  const addProcess = () => {
    addRequest({ id: `${String.fromCharCode(65 + (requests.length % 26))}${nextId}`, size: newSize, blocks: newBlocks, priority: newPriority });
    setNextId((value) => value + 1);
  };

  return (
    <div className="grid gap-10 xl:grid-cols-[0.9fr_0.65fr]">
      <div className="space-y-8">
        <motion.div className="rounded-[32px] border border-slate-200/70 bg-white/95 p-8 shadow-card dark:border-slate-700/70 dark:bg-slate-950/85">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-indigo-600">Simulation dashboard</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">Allocator control center</h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button onClick={() => runSimulation()}>
                <Play size={16} />
                Run Simulation
              </Button>
              <Button variant="secondary" onClick={startStepSimulation}>
                <ArrowRight size={16} />
                Start Step Mode
              </Button>
              <Button variant="ghost" onClick={advanceStep}>
                Next Step
              </Button>
              <Button variant="ghost" onClick={togglePause}>
                {isPaused ? 'Resume' : 'Pause'}
              </Button>
            </div>
          </div>
          <div className="mt-4 text-sm text-slate-500 dark:text-slate-400">Step progress: {stepIndex}/{requests.length} allocations</div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Card title="Simulation inputs" description="Configure process load and memory structure.">
              <div className="grid gap-4">
                <Select label="Algorithm" value={algorithm} onChange={(event) => setAlgorithm(event.target.value as AllocationAlgorithm)}>
                  {algorithmOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </Select>
                <Input label="Memory block size" type="number" min={32} max={256} value={memorySize} onChange={(event) => setMemorySize(Number(event.target.value))} />
                <Input label="Simulation speed" type="range" min={0.25} max={2} step={0.25} value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
                <div className="text-sm text-slate-500 dark:text-slate-400">Speed multiplier: {speed}x</div>
              </div>
            </Card>

            <Card title="Add a new process" description="Insert a process request into the allocation queue.">
              <div className="space-y-4">
                <Input label="Process size" type="number" min={4} max={64} value={newSize} onChange={(event) => setNewSize(Number(event.target.value))} />
                <Input label="Block count" type="number" min={1} max={8} value={newBlocks} onChange={(event) => setNewBlocks(Number(event.target.value))} />
                <Input label="Priority" type="number" min={1} max={10} value={newPriority} onChange={(event) => setNewPriority(Number(event.target.value))} />
                <Button onClick={addProcess} className="w-full">
                  <Plus size={16} />
                  Add process
                </Button>
              </div>
            </Card>
          </div>
        </motion.div>

        <motion.div className="grid gap-6 lg:grid-cols-2">
          <Card title="Process queue" description="Current active requests in simulation.">
            <div className="space-y-3">
              {requests.map((request) => (
                <div key={request.id} className="flex items-center justify-between rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
                  <div>
                    <p className="text-sm font-semibold text-slate-950 dark:text-white">Process {request.id}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Size: {request.size}, Priority: {request.priority}</p>
                  </div>
                  <button onClick={() => removeRequest(request.id)} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Allocator metrics" description="Live summary of the latest simulation.">
            <div className="space-y-4">
              <Metric label="Utilization" value={`${metrics.utilization}%`} />
              <Metric label="Efficiency" value={`${metrics.efficiency}%`} />
              <Metric label="Internal fragmentation" value={`${metrics.internalFragmentation} units`} />
              <Metric label="External fragmentation" value={`${metrics.externalFragmentation} units`} />
            </div>
          </Card>
        </motion.div>
      </div>

      <aside className="space-y-8">
        <Card title="Algorithm summary" description="Understand the allocation model from an academic view.">
          <p className="text-slate-600 dark:text-slate-300">
            The BOMDSAF-DS algorithm uses a hybrid worst-fit heuristic with dynamic honeypot insertion and compaction, suited to reduce fragmentation while preserving security coverage across memory segments.
          </p>
        </Card>
        <Card title="Workflow" description="Step-by-step simulation behavior.">
          <ol className="space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            <li><span className="font-semibold text-slate-900 dark:text-white">1.</span> Allocate process segments to suitable free regions.</li>
            <li><span className="font-semibold text-slate-900 dark:text-white">2.</span> Insert honeypot pages around each allocation.</li>
            <li><span className="font-semibold text-slate-900 dark:text-white">3.</span> Simulate attacker probes and detect suspicious access.</li>
            <li><span className="font-semibold text-slate-900 dark:text-white">4.</span> Calculate fragmentation and efficiency metrics.</li>
          </ol>
        </Card>
      </aside>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">{value}</p>
    </div>
  );
}
