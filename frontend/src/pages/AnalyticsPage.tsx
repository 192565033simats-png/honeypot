import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useSimulationStore } from '../hooks/useSimulationStore';

const utilizationHistory = [
  { time: 'T1', value: 55 },
  { time: 'T2', value: 62 },
  { time: 'T3', value: 73 },
  { time: 'T4', value: 68 },
  { time: 'T5', value: 79 },
];

const fragmentationTrend = [
  { time: 'T1', value: 34 },
  { time: 'T2', value: 28 },
  { time: 'T3', value: 24 },
  { time: 'T4', value: 22 },
  { time: 'T5', value: 18 },
];

export function AnalyticsPage() {
  const metrics = useSimulationStore((state) => state.metrics);

  const exportReport = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Card title="Analytics dashboard" description="Memory health, threat count, and efficiency metrics.">
          <p className="text-slate-600 dark:text-slate-300">
            Our analytics page provides an executive overview of system utilization, security events, fragmentation trends, and the allocator's current performance posture.
          </p>
        </Card>
        <Button onClick={exportReport} className="h-fit">
          Download report
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <MetricBox label="Memory utilization" value={`${metrics.utilization}%`} />
        <MetricBox label="Detection score" value={`${metrics.efficiency + 5}%`} />
        <MetricBox label="Threat events" value="8" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_0.9fr]">
        <Card title="Utilization trend" description="Memory usage over simulation cycles.">
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={utilizationHistory} margin={{ top: 24, right: 18, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#CBD5E1" />
                <XAxis dataKey="time" tick={{ fill: '#64748B', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#4338CA" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Fragmentation trend" description="Observe how external fragmentation evolves.">
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={fragmentationTrend} margin={{ top: 24, right: 18, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="fragGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#CBD5E1" />
                <XAxis dataKey="time" tick={{ fill: '#64748B', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#0EA5E9" fillOpacity={1} fill="url(#fragGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}

function MetricBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[28px] border border-slate-200/80 bg-white/90 p-6 shadow-card dark:border-slate-700/70 dark:bg-slate-950/85">
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">{value}</p>
    </div>
  );
}
