import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Activity, ArrowUpRight, Cpu, Layers, Server, Sparkles } from 'lucide-react';

interface SystemNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  metricSteady: string;
  metricSpike: string;
  detail: string;
  href: string;
  icon: 'k8s' | 'telemetry' | 'aws' | 'agents';
}

const NODES: SystemNode[] = [
  {
    id: 'k8s',
    label: 'k8s-platform',
    sublabel: 'Istio · Argo · Kargo',
    x: 19,
    y: 28,
    metricSteady: 'GitOps synced · healthy',
    metricSpike: 'Spot + Graviton · autoscale',
    detail: 'Kubernetes API abstraction, progressive delivery, and FinOps guardrails.',
    href: '/projects/enterprise-kubernetes-platform',
    icon: 'k8s',
  },
  {
    id: 'telemetry',
    label: 'otel-pipeline',
    sublabel: 'OTel · ClickHouse',
    x: 52,
    y: 54,
    metricSteady: 'sub-sec queries · 0 drop',
    metricSpike: 'burst buffered · backpressure ok',
    detail: 'High-throughput telemetry ingestion and observability pipelines on Kubernetes.',
    href: '/projects/telemetry-platform',
    icon: 'telemetry',
  },
  {
    id: 'aws',
    label: 'cloud-infra',
    sublabel: 'EKS · ECS · Terraform',
    x: 82,
    y: 26,
    metricSteady: 'multi-AZ · healthy',
    metricSpike: 'failover ready · 3 AZs',
    detail: 'Production AWS container architectures, networking, and IaC automation.',
    href: '/projects/k8s-tooling-playground',
    icon: 'aws',
  },
  {
    id: 'agents',
    label: 'agent-ops',
    sublabel: 'Sandboxes · MCP · K8s',
    x: 80,
    y: 76,
    metricSteady: 'isolated · OTel traced',
    metricSpike: 'multi-agent · reconciled',
    detail: 'Containerised coding-agent sandboxes, MCP tooling, and declarative K8s controllers.',
    href: '/projects/bedrockagent-controller',
    icon: 'agents',
  },
];

const EDGES: [string, string][] = [
  ['k8s', 'telemetry'],
  ['aws', 'telemetry'],
  ['k8s', 'aws'],
  ['telemetry', 'agents'],
  ['aws', 'agents'],
];

const SPARKLINE_STEADY = [28, 32, 30, 35, 34, 38, 36, 33, 37, 35, 39, 36, 34, 38, 35, 37];
const SPARKLINE_SPIKE = [32, 38, 54, 78, 86, 72, 64, 81, 90, 76, 68, 74, 82, 65, 58, 62];

export default function TelemetryCanvas() {
  const [selectedId, setSelectedId] = useState<string>('telemetry');
  const [mode, setMode] = useState<'steady' | 'spike'>('steady');

  const selected = NODES.find((n) => n.id === selectedId) ?? NODES[1];
  const nodeMap = Object.fromEntries(NODES.map((n) => [n.id, n]));
  const bars = mode === 'steady' ? SPARKLINE_STEADY : SPARKLINE_SPIKE;

  const renderIcon = (kind: SystemNode['icon']) => {
    switch (kind) {
      case 'k8s':
        return <Layers className="h-3.5 w-3.5" />;
      case 'telemetry':
        return <Activity className="h-3.5 w-3.5" />;
      case 'aws':
        return <Server className="h-3.5 w-3.5" />;
      case 'agents':
        return <Cpu className="h-3.5 w-3.5" />;
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/75 shadow-[var(--shadow-soft)]">
      {/* Top chrome bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--muted)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]"></span>
          </span>
          <span className="text-[var(--ink)]">system.topology</span>
          <span className="hidden sm:inline opacity-60">·</span>
          <span className="hidden sm:inline">click a node to inspect</span>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setMode('steady')}
            className={`rounded-md px-2 py-0.5 transition-colors ${
              mode === 'steady'
                ? 'bg-[var(--surface)] text-[var(--ink)] font-medium'
                : 'text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            steady
          </button>
          <button
            type="button"
            onClick={() => setMode('spike')}
            className={`flex items-center gap-1 rounded-md px-2 py-0.5 transition-colors ${
              mode === 'spike'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                : 'text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            load spike
          </button>
        </div>
      </div>

      {/* Interactive topology canvas */}
      <div className="relative h-64 w-full select-none overflow-hidden bg-[var(--bg)]/50 sm:h-72">
        {/* Subtle dot grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: 'radial-gradient(var(--border-strong) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* Connecting edges */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {EDGES.map(([fromId, toId]) => {
            const from = nodeMap[fromId];
            const to = nodeMap[toId];
            const isHighlighted = fromId === selectedId || toId === selectedId;
            return (
              <line
                key={`${fromId}-${toId}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isHighlighted ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={isHighlighted ? 1.5 : 1}
                strokeDasharray={isHighlighted ? undefined : '4 4'}
                vectorEffect="non-scaling-stroke"
                opacity={isHighlighted ? 0.85 : 0.6}
              />
            );
          })}
        </svg>

        {/* Crisp round animated signal pulses */}
        {EDGES.map(([fromId, toId], i) => {
          const from = nodeMap[fromId];
          const to = nodeMap[toId];
          return (
            <motion.span
              key={`pulse-${fromId}-${toId}`}
              aria-hidden="true"
              className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]"
              initial={{ left: `${from.x}%`, top: `${from.y}%`, opacity: 0 }}
              animate={{
                left: [`${from.x}%`, `${to.x}%`],
                top: [`${from.y}%`, `${to.y}%`],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: mode === 'spike' ? 1.15 : 2.5,
                repeat: Infinity,
                delay: i * (mode === 'spike' ? 0.22 : 0.45),
                ease: 'easeInOut',
              }}
            />
          );
        })}

        {/* Interactive Node Pills */}
        {NODES.map((node) => {
          const isSelected = node.id === selectedId;
          return (
            <motion.button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              onMouseEnter={() => setSelectedId(node.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-3 py-2 text-left transition-colors ${
                isSelected
                  ? 'z-10 border-[var(--accent)] bg-[var(--bg)] shadow-[0_0_0_3px_var(--accent-soft)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg)]/95 hover:border-[var(--accent)]/60'
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-lg ${
                    isSelected
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'bg-[var(--surface)] text-[var(--muted)]'
                  }`}
                >
                  {renderIcon(node.icon)}
                </span>
                <div>
                  <div className="font-mono text-xs font-medium text-[var(--ink)] whitespace-nowrap">
                    {node.label}
                  </div>
                  <div className="hidden text-[11px] text-[var(--muted)] whitespace-nowrap sm:block">
                    {node.sublabel}
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Bottom telemetry inspector readout */}
      <div className="flex flex-col gap-3 border-t border-[var(--border)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="font-medium text-[var(--ink)]">{selected.label}</span>
            <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[11px] text-[var(--accent)]">
              {mode === 'steady' ? selected.metricSteady : selected.metricSpike}
            </span>
          </div>
          <p className="text-xs text-[var(--muted)]">{selected.detail}</p>
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          {/* Mini throughput sparkline */}
          <div className="flex h-7 items-end gap-0.5" aria-hidden="true">
            {bars.map((val, idx) => (
              <motion.span
                key={idx}
                className="w-1 rounded-full bg-[var(--accent)]/70"
                animate={{ height: `${Math.max(18, val)}%` }}
                transition={{ duration: 0.35, delay: idx * 0.015 }}
              />
            ))}
          </div>

          <a
            href={selected.href}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Inspect
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
