import { CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '../components/ui/Card';

const algorithmData = [
  { name: 'First Fit', speed: 78, fragmentation: 34, security: 72, efficiency: 70 },
  { name: 'Best Fit', speed: 68, fragmentation: 24, security: 68, efficiency: 74 },
  { name: 'Worst Fit', speed: 60, fragmentation: 40, security: 60, efficiency: 65 },
  { name: 'BOMDSAF-DS', speed: 82, fragmentation: 18, security: 88, efficiency: 82 },
];

const pieData = [
  { name: 'BOMDSAF-DS', value: 42 },
  { name: 'Best Fit', value: 24 },
  { name: 'First Fit', value: 18 },
  { name: 'Worst Fit', value: 16 },
];

export function ComparisonPage() {
  return (
    <div className="space-y-8">
      <Card title="Algorithm comparison" description="Benchmark allocation strategies across key metrics.">
        <p className="text-slate-600 dark:text-slate-300">
          Compare classic fit heuristics with the BOMDSAF-DS model to understand how security score, fragmentation, and allocation efficiency differ in a honeypot-enabled memory environment.
        </p>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_0.75fr]">
        <Card title="Performance timeline" description="Simulated algorithm performance across cycles.">
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={algorithmData} margin={{ top: 24, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#CBD5E1" />
                <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 12 }} />
                <YAxis tick={{ fill: '#64748B', fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="speed" stroke="#4F46E5" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="efficiency" stroke="#0EA5E9" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Security score" description="Strength of detection capability.">
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={62} outerRadius={92} paddingAngle={4}>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#4338CA', '#6366F1', '#60A5FA', '#A78BFA'][index % 4]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Allocation speed" description="How quickly each algorithm finds a region.">
          <ComparisonStat label="BOMDSAF-DS" value="82%" accent="from-indigo-500 to-sky-500" />
          <ComparisonStat label="Best Fit" value="68%" accent="from-slate-500 to-slate-700" />
        </Card>
        <Card title="Fragmentation" description="Lower is better for memory reuse.">
          <ComparisonStat label="BOMDSAF-DS" value="18%" accent="from-sky-500 to-indigo-500" />
          <ComparisonStat label="Worst Fit" value="40%" accent="from-rose-500 to-pink-500" />
        </Card>
        <Card title="Detection capability" description="Probability of honeypot engagement.">
          <ComparisonStat label="BOMDSAF-DS" value="88%" accent="from-violet-500 to-indigo-500" />
          <ComparisonStat label="First Fit" value="72%" accent="from-slate-500 to-slate-700" />
        </Card>
      </div>
    </div>
  );
}

function ComparisonStat({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="mt-4 rounded-3xl bg-slate-50 p-4 text-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <div className="flex items-center justify-between">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div className={`h-full rounded-full bg-gradient-to-r ${accent}`} style={{ width: value }} />
      </div>
    </div>
  );
}
