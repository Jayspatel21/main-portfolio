/* Editable portfolio content. Keep claims grounded in the CV and supplied profile facts. */
export const portfolio = {
    personal: {
        name: 'Jay Patel',
        headline: 'Cloud infrastructure that scales. Deployments that just work.',
        role: 'DevOps Engineer',
        summary: 'I’m Jay Patel, the DevOps Engineer behind Cloudyy. I help teams deploy, automate and operate reliable cloud infrastructure with AWS, Docker, Kubernetes, Terraform and CI/CD.',
        email: 'jayspatel2153@gmail.com',
        linkedin: 'https://www.linkedin.com/in/jay-patel-75a5551b9/',
        github: 'https://github.com/Jayspatel21',
        resume: '/Jay_Patel_Resume.pdf',
        availability: { visible: true, text: 'Available for opportunities' },
        yearsExperience: '2+ years',
        experienceHighlights: ['Multi-cloud infrastructure', 'CI/CD automation', 'Production migrations', 'Zero Trust networking', 'Secrets management', 'Infrastructure security']
    },
    skills: [
        { category: 'Cloud', icon: '☁', items: ['AWS', 'DigitalOcean', 'Azure', 'GCP', 'CloudPE'] },
        { category: 'Containerization', icon: '▤', items: ['Docker', 'Kubernetes'] },
        { category: 'Infrastructure as Code', icon: '⌘', items: ['Terraform', 'Ansible'] },
        { category: 'CI/CD', icon: '⟳', items: ['GitHub Actions', 'GitLab CI/CD', 'Jenkins'] },
        { category: 'Secrets Management', icon: '◈', items: ['HashiCorp Vault', 'AWS Secrets Manager'] },
        { category: 'Zero Trust', icon: '⌑', items: ['Headscale', 'Tailscale', 'Twingate'] },
        { category: 'Automation', icon: '⚙', items: ['n8n', 'Cron Jobs', 'Custom Workflows', 'Bash', 'Shell', 'Python'] },
        { category: 'Observability', icon: '⌖', items: ['SigNoz', 'Grafana', 'Middleware.io', 'SonarQube'] }
    ],
    projects: [
        {
            eyebrow: 'ORGANIZATION PRODUCT',
            title: 'Multi-cloud infrastructure',
            description: 'DevOps work on core organization products, spanning infrastructure, delivery automation, monitoring and cloud cost management.',
            highlights: ['Multi-cloud infrastructure', 'CI/CD pipelines', 'Cost optimization', 'SOC 2 compliance', 'Infrastructure monitoring', 'AWS Lambda video-conversion workflows'],
            technologies: ['AWS', 'DigitalOcean', 'Azure', 'GCP', 'CloudPE', 'AWS Lambda']
        },
        {
            eyebrow: 'INTERNAL TOOLING & EXPLORATION',
            title: 'Self-hosted internal tools',
            description: 'Self-hosted and supported open-source tools for internal teams, with server monitoring, security hardening, automation scripts and CI/CD workflows.',
            highlights: ['n8n workflow automation', 'Passbolt', 'Novu', 'SonarQube', 'Frappe LMS'],
            technologies: ['n8n', 'Passbolt', 'Novu', 'SonarQube', 'Frappe LMS']
        },
        {
            eyebrow: 'CLIENT SALES PROJECT · DEVOPS',
            title: 'Production delivery on GCP',
            description: 'End-to-end infrastructure setup and maintenance for a client sales project, including managed Kubernetes deployments in production environments.',
            highlights: ['Infrastructure setup and maintenance', 'Monitoring', 'CI/CD pipelines', 'Kubernetes deployments on GCP'],
            technologies: ['GCP', 'Kubernetes', 'CI/CD', 'Monitoring']
        },
        {
            eyebrow: 'EDUCATION FIELD PROJECT',
            title: 'Cloud cost optimization',
            description: 'Analyzed cloud resource usage and developed automation scripts for cost tracking and management across services.',
            highlights: ['Cloud resource analysis', 'Cost optimization', 'Automation scripts', 'Multi-cloud cost tracking'],
            technologies: ['Cloud platforms', 'Automation', 'Cost tracking']
        }
    ],
    security: {
        headscale: 'Rolled out Headscale across 30+ organization members with RBAC ACL policies, exit-node routing for SSH access, and IPv6 forwarding configuration.',
        vault: 'Implemented HashiCorp Vault for secrets management across production services.',
        technologies: ['Headscale', 'Tailscale', 'Twingate', 'HashiCorp Vault', 'AWS Secrets Manager', 'Cloudflare', 'Firewall hardening']
    },
    costFlow: {
        // The brief names four billing sources but states there were five; confirm the fifth before replacing this placeholder.
        providers: ['AWS', 'DigitalOcean', 'Azure', 'GCP'],
        destination: 'Vantage',
        description: 'Cloud billing data aggregated into Vantage for cost visibility.'
    },
    experience: [
        {
            company: 'Linearloop Pvt Ltd',
            role: 'DevOps Engineer',
            dates: 'July 2024 – Present',
            summary: 'DevOps engineering across multi-cloud infrastructure, production environments, delivery workflows, security and operations.',
            responsibilities: [
                'Designed and maintained multi-cloud infrastructure across AWS, DigitalOcean, Azure, GCP and CloudPE.',
                'Built and maintained CI/CD pipelines using GitHub Actions, GitLab CI/CD and Jenkins.',
                'Supported production migrations, PM2 deployments and Docker Compose workflows.',
                'Implemented HashiCorp Vault and AWS Secrets Manager for secrets-management workflows.',
                'Rolled out Headscale with RBAC ACL policies and Twingate service accounts for private access.',
                'Built cloud cost aggregation across five platforms into Vantage.',
                'Worked with Cloudflare DNS, Vercel deployments, firewall hardening, DevSecOps practices and SOC 2 compliance.',
                'Used scheduled automation, including cron jobs and AWS Lambda video-conversion workflows.'
            ]
        },
        {
            company: 'iBhavan',
            role: 'DevOps Intern',
            dates: 'January 2024 – July 2024',
            summary: 'Hands-on experience with cloud infrastructure, deployment processes and CI/CD workflows.',
            responsibilities: [
                'Worked with cloud infrastructure setup and deployment processes.',
                'Supported CI/CD workflows and containerized application deployments.',
                'Gained exposure to production software lifecycle practices.'
            ]
        }
    ],
    education: {
        institution: 'Ganpat University – ICT',
        degree: 'B.Tech — Computer Science Engineering',
        specialization: 'Cloud Based Applications',
        dates: 'October 2020 – June 2024',
        result: 'CGPA: 7.67'
    },
    certifications: [
        { name: 'AWS Knowledge: Cloud Essentials', issuer: '' },
        { name: 'AWS Academy Cloud Architecting', issuer: '' },
        { name: 'AWS Cloud Quest: Cloud Practitioner', issuer: '' },
        { name: 'AWS Academy Cloud Foundations', issuer: '' },
        { name: 'CCNA: Switching, Routing, and Wireless Essentials', issuer: '' },
        { name: 'IBM Cloud Essentials', issuer: '' },
        { name: 'Docker Essentials: A Developer Introduction', issuer: '' },
        { name: 'Containers & Kubernetes Essentials', issuer: '' }
    ]
};

export const articles = [
  {
    "slug": "multi-cloud",
    "kind": "projects",
    "title": "Multi-cloud infrastructure",
    "description": "Cloudyy case study: Multi-cloud infrastructure. Challenge, engineering approach, technologies and evidence.",
    "sections": [
      {
        "heading": "Challenge",
        "text": "Support operational consistency across multiple cloud platforms."
      },
      {
        "heading": "Approach",
        "text": "Worked across AWS, DigitalOcean, Azure, GCP and CloudPE, supporting deployment automation, monitoring, infrastructure security and cloud cost visibility."
      },
      {
        "heading": "Illustrative workflow",
        "text": "Source control → delivery automation → cloud workloads → monitoring"
      },
      {
        "heading": "Technologies",
        "text": "AWS, DigitalOcean, Azure, GCP, CloudPE, CI/CD"
      },
      {
        "heading": "Outcome & evidence",
        "text": "Infrastructure support and delivery workflows were part of the work; no quantified reliability or cost improvement is asserted."
      }
    ],
    "source": null
  },
  {
    "slug": "self-hosting",
    "kind": "projects",
    "title": "Self-hosted internal tools",
    "description": "Cloudyy case study: Self-hosted internal tools. Challenge, engineering approach, technologies and evidence.",
    "sections": [
      {
        "heading": "Challenge",
        "text": "Operate open-source tools for internal teams while maintaining server visibility and secure access."
      },
      {
        "heading": "Approach",
        "text": "Supported n8n, Passbolt, Novu, SonarQube and Frappe LMS, along with server monitoring, hardening and automation scripts."
      },
      {
        "heading": "Illustrative workflow",
        "text": "Private access → reverse proxy → self-hosted tools → monitoring"
      },
      {
        "heading": "Technologies",
        "text": "Docker, Linux, n8n, Passbolt, SonarQube"
      },
      {
        "heading": "Outcome & evidence",
        "text": "The portfolio records deployment and operational support; no customer counts or uptime claims are published."
      }
    ],
    "source": null
  },
  {
    "slug": "gcp-delivery",
    "kind": "projects",
    "title": "Production delivery on GCP",
    "description": "Cloudyy case study: Production delivery on GCP. Challenge, engineering approach, technologies and evidence.",
    "sections": [
      {
        "heading": "Challenge",
        "text": "Support infrastructure setup and ongoing delivery for a client sales application."
      },
      {
        "heading": "Approach",
        "text": "Worked on managed Kubernetes deployments on GCP, infrastructure maintenance, CI/CD pipelines and monitoring."
      },
      {
        "heading": "Illustrative workflow",
        "text": "Source control → CI/CD → managed Kubernetes → monitoring"
      },
      {
        "heading": "Technologies",
        "text": "GCP, Kubernetes, CI/CD"
      },
      {
        "heading": "Outcome & evidence",
        "text": "Production deployment support is documented; confidential client identifiers and unverified performance metrics are omitted."
      }
    ],
    "source": null
  },
  {
    "slug": "cloud-cost",
    "kind": "projects",
    "title": "Cloud cost optimization",
    "description": "Cloudyy case study: Cloud cost optimization. Challenge, engineering approach, technologies and evidence.",
    "sections": [
      {
        "heading": "Challenge",
        "text": "Understand cloud resource usage and establish better cost visibility."
      },
      {
        "heading": "Approach",
        "text": "Analyzed resource usage and developed scripts for tracking and managing cloud costs across services."
      },
      {
        "heading": "Illustrative workflow",
        "text": "Cloud billing sources → aggregation scripts → cost visibility"
      },
      {
        "heading": "Technologies",
        "text": "Cloud platforms, scripting, cost tracking"
      },
      {
        "heading": "Outcome & evidence",
        "text": "Resource analysis and automation were performed; savings figures have not been verified."
      }
    ],
    "source": null
  },
  {
    "slug": "terraform-strapi",
    "kind": "projects",
    "title": "Terraform infrastructure example",
    "description": "Cloudyy case study: Terraform infrastructure example. Challenge, engineering approach, technologies and evidence.",
    "sections": [
      {
        "heading": "Challenge",
        "text": "Explore infrastructure-as-code practices using a public Terraform project."
      },
      {
        "heading": "Approach",
        "text": "The Terraform-strapi repository is a public project listed on the GitHub profile. Review its source before reusing any configuration."
      },
      {
        "heading": "Illustrative workflow",
        "text": "Terraform configuration → plan review → approved provisioning"
      },
      {
        "heading": "Technologies",
        "text": "Terraform"
      },
      {
        "heading": "Outcome & evidence",
        "text": "Public learning/reference project; no production deployment or measured outcome is claimed."
      }
    ],
    "source": "https://github.com/Jayspatel21/Terraform-strapi"
  },
  {
    "slug": "scheduled-ci",
    "kind": "projects",
    "title": "Scheduled CI/CD automation",
    "description": "Cloudyy case study: Scheduled CI/CD automation. Challenge, engineering approach, technologies and evidence.",
    "sections": [
      {
        "heading": "Challenge",
        "text": "Explore scheduled automation using a public CI/CD repository."
      },
      {
        "heading": "Approach",
        "text": "The CI-CD-CRON repository is available on the GitHub profile as a reference for scheduled automation. Review the actual workflows before reuse."
      },
      {
        "heading": "Illustrative workflow",
        "text": "Schedule → workflow → configured operation"
      },
      {
        "heading": "Technologies",
        "text": "CI/CD, scheduling"
      },
      {
        "heading": "Outcome & evidence",
        "text": "Public repository reference, not a verified client delivery result."
      }
    ],
    "source": "https://github.com/Jayspatel21/CI-CD-CRON"
  },
  {
    "slug": "docker-deployment",
    "kind": "blog",
    "title": "Docker deployment checklist for small teams",
    "description": "A practical checklist for repeatable container deployments and rollback.",
    "sections": [
      {
        "heading": "Build reproducibly",
        "text": "Pin a supported base image version, install dependencies from lockfiles where available and use a multi-stage build when it reduces runtime dependencies. Do not copy .env files or credentials into the image."
      },
      {
        "heading": "Define runtime configuration",
        "text": "Document required environment variables, ports, persistent storage and resource needs. Run as a non-root user where possible and expose only required network ports."
      },
      {
        "heading": "Validate before traffic",
        "text": "Build and test the image in CI. Start it in a staging environment, check readiness and exercise the application health endpoint. Confirm logs do not include secrets."
      },
      {
        "heading": "Prepare rollback",
        "text": "Tag images with an immutable commit identifier. Record the previous working image and configuration; validate rollback with realistic database migration constraints."
      },
      {
        "heading": "Operational checklist",
        "text": "Review HTTPS, backups, resource alerts, patching and the handover runbook. Containerization alone does not guarantee availability or security."
      }
    ],
    "source": null
  },
  {
    "slug": "ci-cd",
    "kind": "blog",
    "title": "Designing a reliable CI/CD pipeline",
    "description": "A guide to build, test, release and rollback stages with explicit approvals.",
    "sections": [
      {
        "heading": "Separate build from deployment",
        "text": "Run linting and tests against the proposed change, build an artifact once, and promote the same immutable artifact between environments when practical."
      },
      {
        "heading": "Protect production",
        "text": "Use narrowly scoped credentials and protected deployment environments. Require approvals for sensitive changes and avoid exposing secrets to untrusted pull requests."
      },
      {
        "heading": "Make failure visible",
        "text": "Treat build and test failures as blockers. Capture logs, test reports and deployment status so teams can identify the failed stage without guessing."
      },
      {
        "heading": "Validate the release",
        "text": "Check health and critical user paths after deployment. Decide how traffic changes, database migrations and compatibility affect the rollout."
      },
      {
        "heading": "Keep a rollback path",
        "text": "Document the last known-good release and recovery procedure. Use deployment strategies appropriate to the application rather than promising zero downtime."
      }
    ],
    "source": null
  },
  {
    "slug": "terraform",
    "kind": "blog",
    "title": "Terraform infrastructure review checklist",
    "description": "How to review Terraform plans, protect state and make infrastructure changes safely.",
    "sections": [
      {
        "heading": "Define the scope",
        "text": "Choose the environment, provider and resource boundaries. Use variables and outputs for clear module interfaces. Avoid unnecessary resources."
      },
      {
        "heading": "Protect state",
        "text": "Use an appropriate remote backend with encryption, access controls and locking where supported. State may contain sensitive values, so do not publish it."
      },
      {
        "heading": "Review changes",
        "text": "Format and validate configuration, then inspect a plan. Pay special attention to deletions, replacements, permission changes and exposed networking."
      },
      {
        "heading": "Apply deliberately",
        "text": "Apply the reviewed plan through an authorized workflow. Do not grant broad cloud permissions to pull request jobs. Coordinate database or network changes with owners."
      },
      {
        "heading": "Document operations",
        "text": "Record dependencies, backup and recovery considerations, ownership and expected cloud costs. Reconcile manual changes before subsequent applies."
      }
    ],
    "source": null
  }
];
export const services = [
 {title:"Cloud & VPS",desc:"Deploy and operate reliable applications.",deliverables:["Infrastructure sizing","Hosting and HTTPS","Deployment handover"]},
 {title:"Docker & Kubernetes",desc:"Package workloads and orchestrate deployments.",deliverables:["Docker and Compose","Kubernetes configuration","Health and rollback checks"]},
 {title:"CI/CD automation",desc:"Build repeatable delivery pipelines.",deliverables:["Build and test stages","Release workflows","Environment separation"]},
 {title:"Terraform & IaC",desc:"Make cloud infrastructure repeatable.",deliverables:["Reusable modules","Plan and state review","Provisioning documentation"]},
 {title:"Monitoring",desc:"Understand application and infrastructure health.",deliverables:["Metrics and dashboards","Health checks","Operational runbooks"]},
 {title:"Linux & security",desc:"Improve server operations and access.",deliverables:["Reverse proxies and TLS","Access and firewall review","Secrets management"]}
];
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://jack-cloud.vercel.app").replace(/\/$/,"");
export const navigation = [{label:"Home",href:"/"},{label:"Services",href:"/services/"},{label:"Projects",href:"/projects/"},{label:"Playground",href:"/playground/"},{label:"Blog",href:"/blog/"},{label:"About",href:"/about/"},{label:"Contact",href:"/contact/"}];
