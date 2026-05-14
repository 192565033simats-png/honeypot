import { BookOpen, Layers, ShieldCheck } from 'lucide-react';
import { Card } from '../components/ui/Card';

export function AboutPage() {
  return (
    <div className="space-y-8">
      <Card title="About the project" description="Academic simulator for OS memory security.">
        <p className="text-slate-600 dark:text-slate-300">
          Honeypot Memory Allocator is designed to illustrate how secure operating systems can harness memory-level honeypots and allocation heuristics for better threat detection and lower fragmentation.
        </p>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <FeatureCard icon={BookOpen} title="Research-grade design" description="Clean professional UI built for presentations, classrooms, and academic demonstrations." />
        <FeatureCard icon={ShieldCheck} title="Security-first" description="Honeypot pages, suspicious access highlighting, and alert generation are core simulation features." />
        <FeatureCard icon={Layers} title="Interactive learning" description="Step-by-step controls, algorithm comparison, and analytics provide a full educational workflow." />
      </div>

      <Card title="Implementation notes" description="Frontend and backend architecture.">
        <ul className="list-inside list-disc space-y-3 text-slate-600 dark:text-slate-300">
          <li>Frontend built with React + TypeScript, Tailwind, Framer Motion, and Recharts.</li>
          <li>Backend API serves health checks and simple service metadata via Express.</li>
          <li>Allocator logic is implemented in TypeScript with block splitting, honeypot insertion, compaction, and fragmentation analysis.</li>
        </ul>
      </Card>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: typeof BookOpen; title: string; description: string }) {
  return (
    <div className="rounded-[32px] border border-slate-200/70 bg-white/90 p-6 shadow-card dark:border-slate-700/70 dark:bg-slate-950/90">
      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
        <Icon size={20} />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-2 text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  );
}
