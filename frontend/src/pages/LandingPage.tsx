import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowRight, ShieldCheck, Sparkles, Activity, Cpu, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { runAllocationSimulation } from '../utils/allocator';
import type { ProcessRequest } from '../types';

const featureCards = [
  { title: 'Secure Allocation', description: 'Dynamic memory assignment with honeypot guard pages and realistic OS behavior.', icon: ShieldCheck },
  { title: 'Threat Detection', description: 'Simulated attacker interaction, intrusion logs, and live security alerts.', icon: Activity },
  { title: 'Fragmentation Analytics', description: 'Real-time fragmentation insight with compaction and efficiency metrics.', icon: BarChart3 },
];

const previewRequests: ProcessRequest[] = [
  { id: 'A', size: 18, blocks: 1, priority: 1 },
  { id: 'B', size: 28, blocks: 1, priority: 2 },
];

export function LandingPage() {
  const [previewResult, setPreviewResult] = useState<{
    utilization: number;
    honeypots: number;
    detectionEvents: number;
  } | null>(null);

  const handlePreview = () => {
    const result = runAllocationSimulation(previewRequests, 'BOMDSAF-DS', 128, true);
    setPreviewResult({
      utilization: Math.round(result.metrics.utilization),
      honeypots: result.memoryBlocks.filter((block) => block.status === 'honeypot').length,
      detectionEvents: result.events.filter((event) => event.type === 'honeypot').length,
    });
  };

  return (
    <div className="space-y-12 py-6">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.35em] text-indigo-600">Memory security research</p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            Honeypot Memory Allocator
          </h1>
          <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
            A secure memory allocation simulator that inserts honeypot pages between allocations, detects suspicious access, and visualizes fragmentation reduction in real time.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/dashboard"><Button>Start Simulation</Button></Link>
            <Link to="/about"><Button variant="secondary">Learn More</Button></Link>
          </div>

          <Card title="Interactive preview" description="Run a simulated honeypot event directly from the landing page.">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Preview how the allocator deploys honeypot segments and responds to suspicious access within a sample memory workload.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button onClick={handlePreview}>Simulate attack</Button>
              <Button variant="secondary" onClick={() => setPreviewResult(null)}>Clear preview</Button>
            </div>
            {previewResult && (
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-3xl bg-slate-50 p-4 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400 dark:text-slate-400">Utilization</p>
                  <p className="mt-3 text-2xl font-semibold">{previewResult.utilization}%</p>
                </div>
                <div className="rounded-3xl bg-indigo-50 p-4 text-indigo-900 dark:bg-indigo-500/10 dark:text-indigo-200">
                  <p className="text-xs uppercase tracking-[0.3em] text-indigo-600">Honeypots</p>
                  <p className="mt-3 text-2xl font-semibold">{previewResult.honeypots}</p>
                </div>
                <div className="rounded-3xl bg-rose-50 p-4 text-rose-900 dark:bg-rose-500/15 dark:text-rose-100">
                  <p className="text-xs uppercase tracking-[0.3em] text-rose-600">Detections</p>
                  <p className="mt-3 text-2xl font-semibold">{previewResult.detectionEvents}</p>
                </div>
              </div>
            )}
          </Card>
        </div>

        <div className="relative overflow-hidden rounded-[32px] border border-slate-200/70 bg-white/80 p-8 shadow-card backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-950/70">
          <div className="absolute -right-12 top-8 h-24 w-24 rounded-full bg-indigo-200/70 blur-3xl" />
          <div className="space-y-6">
            <div className="rounded-[28px] bg-slate-950/95 p-5 text-white shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase text-slate-400">Live allocation preview</p>
                  <h2 className="text-xl font-semibold">Honeypot guard segments</h2>
                </div>
                <span className="inline-flex items-center rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-700">
                  Secure by design
                </span>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-900 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Allocated</p>
                  <p className="mt-3 text-2xl font-semibold">45%</p>
                </div>
                <div className="rounded-3xl bg-slate-900 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Honeypots</p>
                  <p className="mt-3 text-2xl font-semibold">12</p>
                </div>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {featureCards.map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -6 }}
                  className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-soft dark:border-slate-700/80 dark:bg-slate-950"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-200">
                    <item.icon size={18} />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-3">
        <Card title="What is Honeypot Memory Allocation?" description="A defensive model combining memory management and active deception.">
          <p className="text-slate-600 dark:text-slate-300">
            This simulation explores how secure OS allocators insert honeypot pages within free segments to detect malicious attempts and reduce fragmentation through targeted compaction.
          </p>
        </Card>
        <Card title="Why memory security matters" description="Protect system integrity with modern allocation strategy.">
          <p className="text-slate-600 dark:text-slate-300">
            Memory vulnerabilities are often exploited through out-of-bounds and unauthorized access. Honeypot-based defense helps surface those attacks before they compromise critical processes.
          </p>
        </Card>
        <Card title="Algorithm workflow preview" description="Compare heuristic allocation and adaptive protection.">
          <p className="text-slate-600 dark:text-slate-300">
            The platform supports classic fit algorithms and a custom BOMDSAF-DS model to illustrate efficiency, security scoring, and memory reuse under simulated threat conditions.
          </p>
        </Card>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel rounded-[32px] border border-slate-200/70 p-8 shadow-card dark:border-slate-700/70 dark:bg-slate-950/80">
          <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Threat detection preview</h2>
          <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
            Observe simulated attacker interaction with protected memory zones, security alerts, and intrusion timeline details to understand how honeypots strengthen defense at the allocator layer.
          </p>
        </div>
        <div className="rounded-[32px] border border-slate-200/70 bg-white/90 p-8 shadow-soft dark:border-slate-700/70 dark:bg-slate-950/80">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-indigo-600" size={22} />
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Security events</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Live listener captures honeypot probes and attacker behavior.</p>
              </div>
            </div>
            <div className="grid gap-4">
              <div className="rounded-3xl bg-indigo-50 p-4 text-indigo-900">Honeypot triggered by anomalous write attempt.</div>
              <div className="rounded-3xl bg-slate-50 p-4 text-slate-700 dark:bg-slate-900">Suspicious access path identified across adjacent memory pages.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
