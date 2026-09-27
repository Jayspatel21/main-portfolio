/* Editable portfolio content. Keep claims grounded in the CV and supplied profile facts. */
window.PORTFOLIO_DATA = {
    personal: {
        name: 'Jay Patel',
        headline: 'Building reliable infrastructure for the cloud.',
        role: 'DevOps Engineer',
        summary: 'I’m Jay Patel, a DevOps Engineer focused on building scalable infrastructure, automating deployments, and creating secure, resilient cloud-native systems.',
        email: 'jayspatel2153@gmail.com',
        linkedin: 'https://www.linkedin.com/in/jay-patel-75a5551b9/',
        github: 'https://github.com/Jayspatel21',
        resume: './Jay_Patel_Resume.pdf',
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
        providers: ['AWS', 'DigitalOcean', 'Azure', 'GCP', '[Add fifth platform]'],
        destination: 'Vantage',
        description: 'The CV documents a cost aggregation pipeline combining billing data from five platforms into Vantage.'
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
