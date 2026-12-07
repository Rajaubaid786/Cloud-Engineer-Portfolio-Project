import { SiteConfig } from '../types/site';
import { sha256Hex } from '../utils/crypto';

export const DEFAULT_DEMO_PASSWORD = 'sameer-admin';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  schemaVersion: 1,
  activeTheme: 'mongodb',
  adminPasswordHash: sha256Hex(DEFAULT_DEMO_PASSWORD),
  visibility: {
    pages: {
      about: true,
      services: true,
      portfolio: true,
      resume: true,
      journey: true,
      blog: true,
      terminal: true,
      infrastructure: true,
      designSystem: true,
      contact: true,
    },
    homeSections: {
      hero: true,
      highlights: true,
      services: true,
      featuredProjects: true,
      skills: true,
      latestPosts: true,
      certifications: true,
      cta: true,
    },
  },
  profile: {
    fullName: 'Muhammad Sameer Rehman',
    brandWordmark: 'Sameer Rehman',
    roleTitle: 'Cloud Engineer',
    headline:
      'Cloud Engineer | AWS · Terraform · Docker · Linux · Bash | EC2 · S3 · IAM · CloudWatch | Automate everything',
    heroTitle: 'Clean AWS infrastructure built to run without babysitting.',
    heroSubtitle:
      'I design, deploy, and automate reliable, secure, and maintainable cloud systems using AWS, Terraform, Docker, Linux, and Bash.',
    location: 'Jhelum, Punjab, Pakistan',
    availability: 'Open to remote Cloud Engineer roles & freelance infrastructure projects',
    email: 'ubaidsameer165@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/muhammad-sameer-rehman',
    githubUrl: 'https://github.com/muhammad-sameer-rehman',
    connectionsLabel: '500+ LinkedIn connections',
    education: {
      institution: 'Government College University, Faisalabad',
      location: 'Faisalabad, Punjab, Pakistan',
      focus: 'Computer Science & Cloud Systems Foundation',
      status: 'Undergraduate Studies',
    },
    aboutParagraphs: [
      'I work on cloud infrastructure — designing, deploying, and automating systems on AWS that are reliable, secure, and maintainable.',
      'My core focus areas cover cloud networking (VPC, subnets, route tables, and security groups), compute and storage (EC2, S3, RDS), identity and access management (IAM), and infrastructure as code using Terraform.',
      "I'm comfortable operating inside Linux environments and writing Bash and Python scripts to eliminate repetitive operational work. Currently working toward AWS Solutions Architect Associate (SAA-C03) and HashiCorp Terraform Associate certifications, backed by hands-on multi-tier AWS architectures, containerized Docker deployments, and automated provisioning pipelines.",
    ],
    philosophy:
      'What I care about: clean infrastructure, proper IAM hygiene, and systems that don’t need constant babysitting.',
    heroImage: '/assets/aistudio/ChatGPT_Image_Dec_7__2026__09_14_06_PM_4549956e.png',
    highlights: [
      {
        label: 'Primary Cloud',
        value: 'AWS Core',
        detail: 'VPC · EC2 · S3 · IAM · RDS · Lambda · CloudWatch',
      },
      {
        label: 'Automation',
        value: 'Terraform & Bash',
        detail: 'Reproducible IaC modules & Linux ops scripting',
      },
      {
        label: 'Credentials',
        value: 'Cisco Certified',
        detail: 'Linux Unhatched · Preparing SAA-C03 & Terraform',
      },
      {
        label: 'Availability',
        value: 'Roles & Projects',
        detail: 'Remote full-time & freelance AWS engagements (UTC+5)',
      },
    ],
  },
  services: [
    {
      id: 'svc-aws-setup',
      title: 'AWS Cloud Infrastructure & VPC Setup',
      category: 'AWS Architecture',
      summary:
        'Production-ready multi-tier AWS environments engineered with isolated public and private subnets, clean routing, EC2/RDS compute, S3 storage, and CloudWatch alarms.',
      deliverables: [
        'Custom VPC, subnetting, NAT, and security group design',
        'EC2, S3, and RDS provisioning with backup policies',
        'CloudWatch dashboards, log groups, and alert thresholds',
      ],
      timeline: '3–5 days',
      startingPrice: 'Project-based · From $250',
      visible: true,
    },
    {
      id: 'svc-terraform-iac',
      title: 'Terraform Infrastructure as Code (IaC)',
      category: 'IaC & Automation',
      summary:
        'Convert manual AWS console setups into clean, modular, version-controlled Terraform repositories so your staging and production environments stay reproducible.',
      deliverables: [
        'Reusable Terraform modules with clean variable interfaces',
        'Remote S3 + state locking configuration',
        'Clear README and plan/apply workflow documentation',
      ],
      timeline: '3–7 days',
      startingPrice: 'Project-based · From $300',
      visible: true,
    },
    {
      id: 'svc-iam-hardening',
      title: 'AWS IAM Audit & Security Hygiene',
      category: 'Cloud Security',
      summary:
        'Eliminate wildcard policies, lock down S3 bucket exposure, replace static access keys with scoped IAM roles, and establish clean least-privilege access boundaries.',
      deliverables: [
        'Full IAM user, role, and policy audit report',
        'Least-privilege policy refactoring & MFA enforcement',
        'S3 public access blocks and security group tightening',
      ],
      timeline: '1–3 days',
      startingPrice: 'Fixed audit · From $150',
      visible: true,
    },
    {
      id: 'svc-docker-linux',
      title: 'Docker Containerization & Linux Bash Ops',
      category: 'Containers & Linux',
      summary:
        'Package your applications into lean multi-stage Docker containers and automate repetitive Linux server provisioning, health checks, and S3 backups using Bash and Python.',
      deliverables: [
        'Hardened multi-stage Dockerfiles & Docker Compose stack',
        'Idempotent Bash/Python deployment and backup scripts',
        'Linux server hardening, systemd services, and firewall rules',
      ],
      timeline: '2–4 days',
      startingPrice: 'Project-based · From $200',
      visible: true,
    },
  ],
  skills: [
    {
      id: 'skill-aws',
      category: 'Amazon Web Services (AWS)',
      summary: 'Designing secure multi-tier compute, storage, observability, and least-privilege identity architectures.',
      items: ['EC2', 'S3', 'IAM', 'VPC', 'RDS', 'Lambda', 'CloudWatch', 'Cloud Computing'],
      visible: true,
    },
    {
      id: 'skill-iac',
      category: 'Infrastructure as Code & Containers',
      summary: 'Declarative provisioning and reproducible containerized service environments.',
      items: ['Terraform', 'Docker', 'Git', 'Automated Provisioning Pipelines'],
      visible: true,
    },
    {
      id: 'skill-linux',
      category: 'Linux & Networking Fundamentals',
      summary: 'Daily command-line systems administration, permissions hygiene, and core network protocols.',
      items: [
        'Linux System Administration',
        'Bash Shell Scripting',
        'DNS',
        'HTTP / HTTPS',
        'TCP / IP',
        'Subnets & Routing',
        'Security Groups',
      ],
      visible: true,
    },
    {
      id: 'skill-code',
      category: 'Scripting & Data Stores',
      summary: 'Pragmatic operational automation scripts and application data backends.',
      items: ['Python Automation', 'Bash', 'MongoDB', 'Git Workflows'],
      visible: true,
    },
  ],
  certifications: [
    {
      id: 'cert-cisco-linux',
      title: 'Linux Unhatched',
      issuer: 'Cisco Networking Academy',
      status: 'earned',
      issuedDate: 'Aug 2026',
      credentialId: 'e6ff2671-50ad-4bc5-b1cd-6f553ed3b49f',
      credentialUrl: 'https://www.linkedin.com/in/muhammad-sameer-rehman',
      description:
        'Successfully completed the Linux Unhatched course by Cisco Networking Academy, gaining foundational mastery of Linux command-line operations, file management, user permissions, and core system administration.',
      skills: ['Linux System Administration', 'Command Line', 'File Permissions'],
      visible: true,
    },
    {
      id: 'cert-aws-saa',
      title: 'AWS Certified Solutions Architect — Associate (SAA-C03)',
      issuer: 'Amazon Web Services',
      status: 'in-progress',
      issuedDate: 'In Progress',
      credentialId: 'Active Preparation',
      credentialUrl: '',
      description:
        'Hands-on exam preparation covering resilient VPC networking, high-availability EC2/RDS designs, IAM least-privilege boundaries, S3 lifecycle policies, and CloudWatch observability.',
      skills: ['AWS Architecture', 'IAM Security', 'High Availability'],
      visible: true,
    },
    {
      id: 'cert-terraform',
      title: 'HashiCorp Certified: Terraform Associate',
      issuer: 'HashiCorp',
      status: 'in-progress',
      issuedDate: 'In Progress',
      credentialId: 'Active Preparation',
      credentialUrl: '',
      description:
        'Building modular Terraform configurations, remote state workflows, drift detection patterns, and clean environment separation for AWS workloads.',
      skills: ['Terraform IaC', 'State Management', 'Reusable Modules'],
      visible: true,
    },
  ],
  projects: [
    {
      id: 'proj-aws-vpc-terraform',
      slug: 'multi-tier-aws-vpc-terraform',
      title: 'Multi-Tier AWS VPC & Auto-Scaling Blueprint',
      category: 'AWS & Terraform',
      summary:
        'Starter showcase: Modular Terraform architecture provisioning isolated public/private subnets, NAT gateways, least-privilege IAM roles, EC2 compute, and CloudWatch alarms.',
      date: '2026',
      stack: ['AWS VPC', 'Terraform', 'EC2', 'IAM', 'RDS', 'CloudWatch'],
      architecture:
        'Separates ingress traffic via public subnets housing an Application Load Balancer while isolating application EC2 instances and RDS data layers inside private subnets with strict security group chaining and zero wildcard IAM policies.',
      decisions: [
        'Split Terraform configuration into reusable network, security, and compute modules to keep environment diffs readable.',
        'Enforced least-privilege IAM instance profiles instead of static AWS access keys on compute hosts.',
        'Configured CloudWatch metric alarms and structured VPC flow logs for low-noise operational visibility.',
      ],
      outcome: 'Starter placeholder — replace with your live GitHub repository metrics via the Admin Portal.',
      codeSnippetTitle: 'modules/network/main.tf',
      codeSnippet: `resource "aws_vpc" "core" {
  cidr_block           = var.vpc_cidr
  enable_dns_support   = true
  enable_dns_hostnames = true

  tags = {
    Name        = "\${var.project}-vpc"
    ManagedBy   = "terraform"
    Environment = var.environment
  }
}

resource "aws_subnet" "private_app" {
  count             = length(var.private_subnet_cidrs)
  vpc_id            = aws_vpc.core.id
  cidr_block        = var.private_subnet_cidrs[count.index]
  availability_zone = var.azs[count.index]
}`,
      repoUrl: 'https://github.com/muhammad-sameer-rehman',
      liveUrl: '',
      image: '/src/assets/images/project_aws_vpc_terraform_1796656425896.jpg',
      featured: true,
      isPlaceholder: true,
      visible: true,
    },
    {
      id: 'proj-docker-bash-ops',
      slug: 'docker-linux-provisioning-pipeline',
      title: 'Dockerized Service Stack & Bash Ops Automation',
      category: 'Docker & Linux',
      summary:
        'Starter showcase: Automated Linux host bootstrap and containerized deployment workflow using multi-stage Dockerfiles, health checks, and idempotent Bash scripts.',
      date: '2026',
      stack: ['Docker', 'Linux', 'Bash', 'AWS S3', 'Git', 'CloudWatch'],
      architecture:
        'Pairs lean multi-stage Docker images with a hardened Linux bootstrap script that configures firewall rules, non-root execution, automated S3 backup sync, and deterministic container rollbacks.',
      decisions: [
        'Wrote idempotent Bash scripts with strict error guards (set -euo pipefail) so re-runs never corrupt host state.',
        'Used non-root container users and minimal base layers to reduce attack surface and image pull times.',
        'Automated log shipping and backup verification to S3 so routine maintenance runs unattended.',
      ],
      outcome: 'Starter placeholder — edit or remove anytime in the hidden Admin Portal.',
      codeSnippetTitle: 'scripts/bootstrap-node.sh',
      codeSnippet: `#!/usr/bin/env bash
set -euo pipefail

readonly APP_DIR="/opt/cloud-service"
readonly BACKUP_BUCKET="\${BACKUP_BUCKET:-s3://sameer-ops-backups}"

echo "[bootstrap] Verifying Docker daemon and firewall policy..."
systemctl is-active --quiet docker || systemctl enable --now docker

docker compose -f "\${APP_DIR}/compose.yml" pull --quiet
docker compose -f "\${APP_DIR}/compose.yml" up -d --remove-orphans
aws s3 sync "\${APP_DIR}/snapshots" "\${BACKUP_BUCKET}/snapshots" --only-show-errors`,
      repoUrl: 'https://github.com/muhammad-sameer-rehman',
      liveUrl: '',
      image: '/src/assets/images/project_docker_automation_1796656430059.jpg',
      featured: true,
      isPlaceholder: true,
      visible: true,
    },
  ],
  posts: [
    {
      id: 'post-iam-hygiene',
      slug: 'aws-iam-hygiene-least-privilege-checklist',
      title: 'IAM Hygiene on AWS: Practical Least-Privilege Defaults',
      series: 'AWS Security Notes',
      date: 'Aug 2026',
      readTime: '4 min read',
      summary:
        'Starter field note on avoiding wildcard policies, preferring short-lived IAM roles over static keys, and keeping AWS accounts clean from day one.',
      topics: ['AWS IAM', 'Security', 'Terraform'],
      isPlaceholder: true,
      visible: true,
      sections: [
        {
          heading: 'Why IAM Drift Breaks Quietly',
          body: 'Most early cloud environments accumulate overly broad permissions during debugging and never tighten them afterward. Establishing scoped roles and explicit resource ARNs early keeps every service boundary predictable and auditable.',
        },
        {
          heading: 'Scoped S3 Read Policy Example',
          body: 'Instead of granting s3:* across all buckets, bind actions strictly to the target prefix and attach the policy to an EC2 instance profile rather than exporting long-lived credentials.',
          code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadReleaseArtifactsOnly",
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::prod-release-artifacts",
        "arn:aws:s3:::prod-release-artifacts/releases/*"
      ]
    }
  ]
}`,
        },
        {
          heading: 'Operational Checklist',
          body: 'Enable MFA on the root account, lock root keys away, enforce CloudTrail logging across regions, and review IAM Access Analyzer findings before promoting Terraform changes.',
        },
      ],
    },
    {
      id: 'post-bash-automation',
      slug: 'idempotent-bash-scripts-for-linux-ops',
      title: 'Writing Idempotent Bash Scripts for Linux Cloud Operations',
      series: 'Linux & Automation',
      date: 'Sep 2026',
      readTime: '3 min read',
      summary:
        'Starter field note covering defensive Bash flags, clean exit checks, and automating routine EC2 and Docker maintenance tasks safely.',
      topics: ['Linux', 'Bash', 'Automation'],
      isPlaceholder: true,
      visible: true,
      sections: [
        {
          heading: 'Design Scripts to Be Re-Runnable',
          body: 'A reliable operations script should produce the exact same healthy system state whether it runs once or ten times. Check before mutating files, fail fast on unset variables, and log clearly.',
        },
        {
          heading: 'Safe Script Header Template',
          body: 'Every operational script in my workflow starts with strict failure semantics and explicit prerequisite checks before touching services or network configuration.',
          code: `#!/usr/bin/env bash
set -euo pipefail
IFS=$'\\n\\t'

require_cmd() {
  command -v "$1" >/dev/null 2>&1 || {
    echo "Missing required binary: $1" >&2
    exit 1
  }
}

require_cmd docker
require_cmd aws`,
        },
      ],
    },
  ],
  journey: [
    {
      id: 'journey-portfolio-launch',
      date: '2026',
      version: 'v1.0',
      category: 'Release',
      title: 'Cloud Engineering Portfolio & Multi-Theme Studio Launch',
      summary:
        'Built and shipped a static-first portfolio featuring an interactive CLI terminal, transparent architecture documentation, ATS resume generator, and 6 switchable design systems.',
      highlights: [
        'Zero paid backend dependencies — deployable directly to GitHub + Netlify or Vercel.',
        'Built-in Admin Portal with JSON config export/import for static GitOps updates.',
        'Interactive terminal and keyboard command palette for technical recruiters.',
      ],
      isPlaceholder: true,
      visible: true,
    },
    {
      id: 'journey-linux-unhatched',
      date: 'Aug 2026',
      version: 'Cert',
      category: 'Certification',
      title: 'Earned Cisco Linux Unhatched & Started AWS SAA-C03 Track',
      summary:
        'Completed Cisco Networking Academy Linux Unhatched certification while deepening hands-on AWS VPC, IAM, Terraform, and Docker automation practice.',
      highlights: [
        'Verified Cisco Networking Academy credential (ID: e6ff2671-50ad-4bc5-b1cd-6f553ed3b49f).',
        'Expanded daily practice into Terraform IaC modules, EC2/S3/RDS labs, and Bash ops tooling.',
        'Currently progressing toward AWS SAA-C03 and HashiCorp Terraform Associate.',
      ],
      isPlaceholder: false,
      visible: true,
    },
  ],
  infrastructure: [
    {
      id: 'infra-source',
      tier: '01. Source & Version Control',
      name: 'GitHub Repository',
      provider: 'GitHub',
      purpose: 'Single source of truth for React source code, Terraform-inspired design tokens, and exported portfolio JSON configuration.',
      specs: ['Branch-based deployments', 'JSON config GitOps workflow', 'Zero external secret sprawl'],
    },
    {
      id: 'infra-build',
      tier: '02. Build Pipeline',
      name: 'Vite Static Bundle',
      provider: 'Vite + TypeScript + Tailwind CSS',
      purpose: 'Compiles strongly typed React views and semantic theme tokens into an immutable static asset bundle on every push.',
      specs: ['Zero-runtime CSS token engine', 'Tree-shaken Lucide icons', 'Sub-second local and CI builds'],
    },
    {
      id: 'infra-edge',
      tier: '03. Edge Hosting & Delivery',
      name: 'Global Static CDN',
      provider: 'Netlify / Vercel Free Tier',
      purpose: 'Serves pre-built HTML, JS, CSS, and optimized imagery from edge POPs with automatic HTTPS and zero server maintenance.',
      specs: ['Hash-safe SPA routing (zero 404s)', 'Automatic TLS certificates', 'Zero paid cloud runtime bills'],
    },
    {
      id: 'infra-state',
      tier: '04. Content Portability',
      name: 'Browser Storage + Config Export',
      provider: 'localStorage & siteConfig.json',
      purpose: 'Allows instant live previews in the hidden Admin Portal and permanent global updates by committing exported JSON.',
      specs: ['Instant local edit persistence', 'SHA-256 client admin gate', '1-click JSON export & restore'],
    },
  ],
  messages: [],
};
