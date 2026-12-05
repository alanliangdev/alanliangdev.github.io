export const SITE = {
  name: 'Alan Liang',
  handle: 'alanliangdev',
  role: 'Staff Software & Platform Engineer',
  location: 'Melbourne, AU',
  status: 'Platform & AI Engineering @ CBA',
  tagline:
    'Staff Software and Platform Engineer in Melbourne building cloud-native Kubernetes platforms, GitOps delivery systems, high-throughput observability pipelines, and AI engineering tooling.',
  url: 'https://alanliangdev.github.io',
  github: 'https://github.com/alanliangdev',
  linkedin: 'https://www.linkedin.com/in/alan-liang-048a75147',
  email: 'alanliangdev@gmail.com',
};

export interface SkillGroup {
  label: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    label: 'Cloud & Containers',
    items: [
      'Kubernetes',
      'Istio',
      'AWS (EKS, ECS, ECR, EC2, Fargate, Lambda, VPC, S3)',
      'Docker',
      'Karpenter',
      'Kyverno',
      'AWS FinOps',
    ],
  },
  {
    label: 'GitOps, CI/CD & IaC',
    items: [
      'Argo CD',
      'Argo Rollouts',
      'Kargo',
      'GitHub Actions',
      'Nx',
      'Terraform',
      'CloudFormation',
      'Ansible',
    ],
  },
  {
    label: 'Observability & Data',
    items: [
      'OpenTelemetry (OTel)',
      'ClickHouse',
      'Grafana',
      'Prometheus',
      'Thanos',
      'Mimir',
      'Telegraf',
      'Kafka',
    ],
  },
  {
    label: 'AI & Languages',
    items: [
      'Golang',
      'Python',
      'Bash',
      'AI Gateways',
      'Coding Agents',
      'Multi-Agent Orchestration',
      'MCP',
      'Container Sandboxes',
    ],
  },
];

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Commonwealth Bank of Australia',
    role: 'Staff Software Engineer, AI & Platform Engineering',
    period: 'Dec 2025 – Present',
    location: 'Melbourne',
    summary:
      'Working across internal developer platforms and AI engineering — leading Kubernetes API abstraction, progressive GitOps delivery, enterprise AI gateway operations, and containerised coding-agent tooling.',
    highlights: [
      'Led direction of an internal Kubernetes abstraction platform with Istio service mesh, ephemeral environments, automated testing, and built-in compliance guardrails.',
      'Built automated environment promotion across dev → prod using Argo CD, Kargo, and Argo Rollouts (canary & blue-green), automating platform lifecycle via Terraform.',
      'Migrated workloads to AWS Spot & Graviton by default with high availability, and built a unified developer portal (with MCP integration) surfacing deployments, logs, metrics, and PRs.',
      'Helped operate an enterprise AI gateway serving thousands of users, brought containerised coding-agent sandboxes to production with OpenTelemetry pipelines, and mentored engineers across teams.',
    ],
    tags: ['Kubernetes', 'Istio', 'Argo CD', 'Kargo', 'OTel', 'MCP', 'AI Tooling'],
  },
  {
    company: 'Commonwealth Bank of Australia',
    role: 'Staff Platform Engineer, Network Monitoring Observability',
    period: 'Feb 2025 – Dec 2025',
    location: 'Melbourne',
    summary:
      'Led the greenfield design and implementation of a high-throughput network telemetry ingestion and observability pipeline on AWS and Kubernetes.',
    highlights: [
      'Architected a high-throughput NetFlow ingestion pipeline (tens of thousands of flows/sec) across Telegraf, S3, and ClickHouse on AWS/Kubernetes under Argo CD, tuned for sub-second analytical queries across terabytes of data.',
      'Built GitHub Actions IaC pipelines and a Helm template/diff validation gate to catch unexpected manifest changes prior to cluster deployment.',
    ],
    tags: ['ClickHouse', 'Telegraf', 'AWS', 'Kubernetes', 'Argo CD', 'GitHub Actions'],
  },
  {
    company: 'Commonwealth Bank of Australia',
    role: 'Senior Platform Engineer / Platform Engineer, Public Cloud Container Services',
    period: 'Aug 2022 – Feb 2025',
    location: 'Melbourne',
    summary:
      'Built, upgraded, and operated a large-scale fleet of production Amazon EKS clusters with Terraform, Argo CD, Kyverno guardrails, and HA Prometheus/Thanos.',
    highlights: [
      'Delivered 50%+ weekly AWS compute cost reductions through automated EKS node scheduling and pioneering Spot and Graviton instance adoption.',
      'Engineered a highly available Prometheus monitoring stack with centralised Thanos/AMP across a large multi-cluster EKS fleet.',
      'Delivered cluster security migrations, Kyverno policy guardrails, self-service Argo CD workflows, and container registry caching to significantly speed up image pulls.',
    ],
    tags: ['Amazon EKS', 'Terraform', 'Kyverno', 'Prometheus', 'Thanos', 'FinOps'],
  },
  {
    company: 'Amazon Web Services (AWS)',
    role: 'Cloud Support Engineer (II), Containers',
    period: 'Sep 2021 – Aug 2022',
    location: 'Australia',
    summary:
      'Advised enterprise AWS customers on container architecture, CI/CD, and deep troubleshooting across EKS, ECS, and ECR.',
    highlights: [
      'Guided enterprise engineering teams through production EKS, ECS, and ECR architecture, networking, and CI/CD design.',
      'Built proof-of-concept reproductions to accelerate root-cause resolution on complex distributed container issues.',
    ],
    tags: ['EKS', 'ECS', 'ECR', 'AWS', 'Networking'],
  },
  {
    company: 'Ericsson',
    role: 'Integration Engineer, Business Support Systems',
    period: 'Mar 2020 – Sep 2021',
    location: 'Australia',
    summary:
      "Deployed and maintained containerised software for Telstra's Prepaid Business Support System (BSS).",
    highlights: [
      'Operated containerised telecom workloads across Kubernetes, Docker, and CI/CD pipelines.',
      'Developed REST APIs and Python/Ansible automation for infrastructure provisioning and monitoring.',
    ],
    tags: ['Kubernetes', 'Docker', 'Python', 'Ansible', 'Telstra BSS'],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Electrical Engineering (Honours) – Bachelor of Information Technology',
    institution: 'James Cook University',
    period: 'Jan 2015 – Nov 2019',
  },
];

export const CERTIFICATIONS = [
  { name: 'Certified Kubernetes Administrator (CKA)', year: '2022' },
  { name: 'Certified Kubernetes Application Developer (CKAD)', year: '2022' },
  { name: 'Kubernetes and Cloud Native Associate (KCNA)', year: '2021' },
];

export const AWARDS = [
  { name: 'Ericsson ANZA Delivery Excellence Award', year: '2020' },
  { name: 'CN Barton Finalist — Top Electrical Engineering Thesis', year: '2019' },
  { name: 'Hunter Medal in Computer Systems Engineering', year: '2019' },
];
