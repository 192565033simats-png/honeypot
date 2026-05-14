import { motion } from 'framer-motion';
import { BellRing, AlertTriangle, Shield } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useSimulationStore } from '../hooks/useSimulationStore';

export function ThreatPage() {
  const [attackerMode, setAttackerMode] = useState(true);
  const runSimulation = useSimulationStore((state) => state.runSimulation);
  const alerts = useSimulationStore((state) => state.alerts);

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_0.65fr]">
        <Card title="Threat detection simulation" description="Emulate an attacker probing memory regions.">
          <p className="text-slate-600 dark:text-slate-300">Trigger a honeypot attack probe and capture the resulting security events. The system highlights compromised zones and records intrusion metadata.</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button onClick={() => runSimulation(attackerMode)}>
              <BellRing size={16} />
              Simulate attack
            </Button>
            <button
              className={`rounded-2xl border px-4 py-2 text-sm font-medium transition ${attackerMode ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'}`}
              onClick={() => setAttackerMode((state) => !state)}
            >
              Attacker mode: {attackerMode ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        </Card>

        <Card title="Detection feed" description="Live security events from the allocator.">
          <div className="space-y-3">
            {alerts.length === 0 ? (
              <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                No active alerts yet. Execute a simulation to generate threat activity.
              </div>
            ) : (
              alerts.slice(0, 6).map((alert) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-950"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{alert.title}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{alert.time}</p>
                    </div>
                    <AlertBadge severity={alert.severity} />
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{alert.description}</p>
                </motion.div>
              ))
            )}
          </div>
        </Card>
      </div>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card title="Why honeypots matter" description="Detect lateral movement before escalation.">
          <p className="text-slate-600 dark:text-slate-300">Honeypot pages serve as decoys in memory to reveal malicious probes and unauthorized behavior without impacting normal allocations.</p>
        </Card>
        <Card title="Attack path" description="Visualize how intrusion attempts travel through memory.">
          <p className="text-slate-600 dark:text-slate-300">When an attacker accesses a honeypot page, the system records the associated memory segment and uses the event as a signal for deeper investigation.</p>
        </Card>
        <Card title="Event pipeline" description="From access attempt to alert delivery.">
          <ol className="space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            <li>Process attempts unauthorized access.</li>
            <li>Honeypot triggers immediate detection.</li>
            <li>Alert logs are generated and surfaced.</li>
            <li>Memory blocks are marked suspicious for review.</li>
          </ol>
        </Card>
      </section>
    </div>
  );
}

function AlertBadge({ severity }: { severity: 'info' | 'warning' | 'critical' }) {
  const labels = { info: 'Info', warning: 'Warning', critical: 'Critical' };
  const classes = {
    info: 'bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-200',
    warning: 'bg-amber-50 text-amber-800 dark:bg-amber-500/10 dark:text-amber-200',
    critical: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-200',
  };

  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${classes[severity]}`}>{labels[severity]}</span>;
}
