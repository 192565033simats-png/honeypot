import { motion } from 'framer-motion';
import { useMemo } from 'react';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useSimulationStore } from '../hooks/useSimulationStore';
import { MemoryBlock } from '../types';

export function MemoryPage() {
  const memoryBlocks = useSimulationStore((state) => state.memoryBlocks);
  const metrics = useSimulationStore((state) => state.metrics);
  const memorySize = useSimulationStore((state) => state.memorySize);

  const segments = useMemo(() => buildSegmentRows(memoryBlocks, memorySize), [memoryBlocks, memorySize]);

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[0.8fr_0.85fr]">
        <Card title="Memory visualization" description="Animated allocation layout with honeypot segments.">
          <div className="space-y-4">
            <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
              <div className="space-y-3">
                {segments.map((row, rowIndex) => (
                  <motion.div
                    key={rowIndex}
                    layout
                    className="flex h-16 overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900"
                  >
                    {row.map((block) => (
                      <motion.div
                        key={block.id}
                        layout
                        className={`flex items-center justify-center text-xs font-semibold text-slate-900 ${block.style}`}
                        style={{ width: `${(block.size / memorySize) * 100}%` }}
                      >
                        {block.label}
                      </motion.div>
                    ))}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card title="Key metrics" description="Allocation efficiency and fragmentation insights.">
            <div className="space-y-4">
              <ProgressBar label="Memory utilization" value={metrics.utilization} />
              <ProgressBar label="Efficiency" value={metrics.efficiency} accent="from-sky-500 to-indigo-500" />
              <ProgressBar label="External fragmentation" value={Math.min(100, metrics.externalFragmentation)} accent="from-rose-500 to-pink-500" />
            </div>
          </Card>
          <Card title="Block summary" description="Memory segment distribution and status.">
            <div className="grid gap-3 text-sm text-slate-600 dark:text-slate-300">
              <StatusRow label="Allocated" value={memoryBlocks.filter((block) => block.status === 'allocated').length} />
              <StatusRow label="Honeypots" value={memoryBlocks.filter((block) => block.status === 'honeypot').length} />
              <StatusRow label="Free segments" value={memoryBlocks.filter((block) => block.status === 'free').length} />
              <StatusRow label="Suspicious pages" value={memoryBlocks.filter((block) => block.status === 'suspicious').length} />
            </div>
          </Card>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card title="Visualization guidance" description="How to interpret the memory layout.">
          <p className="text-slate-600 dark:text-slate-300">
            Each block represents a contiguous segment of memory. Honeypot pages are distinct and trigger alerts when accessed. Free segments are available for future allocations.
          </p>
        </Card>
        <Card title="Security emphasis" description="Analysis of suspicious access paths.">
          <p className="text-slate-600 dark:text-slate-300">
            Suspicious blocks indicate where the attacker probe touched a honeypot zone. The simulation highlights the access pattern and helps explain defensive behavior.
          </p>
        </Card>
      </section>
    </div>
  );
}

function StatusRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-3 dark:bg-slate-900">
      <span>{label}</span>
      <span className="font-semibold text-slate-900 dark:text-white">{value}</span>
    </div>
  );
}

function buildSegmentRows(memoryBlocks: MemoryBlock[], totalSize: number) {
  return [
    memoryBlocks.map((block) => ({
      id: block.id,
      size: block.size,
      label: `${block.status === 'allocated' ? block.processId : block.status}`,
      style:
        block.status === 'allocated'
          ? 'bg-indigo-500/10 text-indigo-900 dark:bg-indigo-500/15 dark:text-indigo-200'
          : block.status === 'honeypot'
          ? 'bg-rose-500/15 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
          : block.status === 'suspicious'
          ? 'bg-amber-400/20 text-amber-900 dark:bg-amber-400/25 dark:text-amber-100'
          : 'bg-slate-200/90 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
    })),
  ];
}
