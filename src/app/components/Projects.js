import React from 'react';

const GITHUB_USERNAME = 'mhnuk2007';

const FEATURED_PROJECTS = [
  {
    owner: 'mhnuk2007',
    repo: 'finsim',
    title: 'FinSim — Financial Network Simulator',
    category: 'Flagship Distributed Systems Project',
    featuredDescription:
      'A pre-alpha, Apache 2.0 open-source financial-network simulator for testing distributed payment failures with synthetic data — not a real-money or production payment system. Models UNKNOWN transaction outcomes, idempotency, duplicate delivery and deterministic scenario replay across independent participant services.',
    technologies: ['Java 21', 'Spring Boot 4.2', 'Spring Modulith', 'PostgreSQL 17', 'Flyway', 'Testcontainers', 'Docker'],
    statusLabel: 'Live Demo (pre-alpha)',
    html_url: 'https://finsim.mhnuk2007.tech/',
    isLive: true,
    language: 'Java'
  },
  {
    owner: 'mhnuk2007',
    repo: 'seniorityportal',
    title: 'College Teachers Seniority & Retirement Portal',
    category: 'Flagship Civic Tech Project',
    featuredDescription:
      'An independent civic-tech application (not an official Government of Sindh website) compiling available departmental records for Sindh college teachers. Searchable seniority lists covering 8,634 officers across 24 seniority lists, a college directory, retirement forecasting, and pension, pay-fixation and promotion calculators.',
    technologies: ['Next.js 16', 'TypeScript', 'React 19', 'Tailwind CSS', 'Vitest'],
    html_url: 'https://seniorityportal.mhnuk2007.tech/',
    isPrivate: true,
    statusLabel: 'Live Application',
    language: 'TypeScript'
  },
  {
    owner: 'mhnuk2007',
    repo: 'oerms',
    title: 'Online Exam & Result Management System',
    category: 'Flagship · Active Hardening',
    featuredDescription:
      'Spring Boot microservices exam platform — OAuth2 authorization server, API gateway with JWT validation, Kafka-graded attempts, database-per-service, Next.js frontend. In active hardening.',
    technologies: ['OAuth2', 'Kafka', 'API Gateway', 'PostgreSQL', 'Next.js'],
    html_url: 'https://github.com/mhnuk2007/oerms',
    language: 'Java'
  },
  {
    owner: 'mhnuk2007',
    repo: 'jobscheduler',
    title: 'Distributed Job Scheduler',
    category: 'Distributed Systems',
    featuredDescription:
      'A distributed job scheduling system using PostgreSQL FOR UPDATE SKIP LOCKED for safe concurrent claiming across worker replicas — exactly-once claiming, at-least-once execution with exponential-backoff retries and dead-letter replay.',
    technologies: ['Java 25', 'Spring Boot', 'PostgreSQL', 'Testcontainers', '48 tests'],
    html_url: 'https://github.com/mhnuk2007/jobscheduler',
    language: 'Java'
  },
  {
    owner: 'mhnuk2007',
    repo: 'bankingapp',
    title: 'Banking Application',
    category: 'Active Development',
    featuredDescription:
      'A Spring Boot banking application in active development, featuring JWT authentication, account management, transactions, and an Angular web interface. Synthetic data only.',
    technologies: ['Java', 'Spring Boot', 'Angular', 'JWT'],
    html_url: 'https://github.com/mhnuk2007/bankingapp',
    language: 'Java'
  },
  {
    owner: 'mhnuk2007',
    repo: 'jakarta-data-tck-ee-runner',
    title: 'Jakarta Data TCK EE Runner',
    category: 'Independent Project',
    featuredDescription:
      'Independent EPL 2.0 tool running selected Jakarta Data TCK tests against Open Liberty, Eclipse GlassFish and WildFly via Maven and managed Arquillian adapters, with cross-server result comparison. Selected tests only — explicitly not Jakarta EE certification.',
    technologies: ['Jakarta Data', 'TCK', 'Arquillian', 'Open Liberty', 'GlassFish', 'WildFly'],
    html_url: 'https://github.com/mhnuk2007/jakarta-data-tck-ee-runner',
    language: 'Java'
  },
];

// Demoted from full cards in Phase 2 (owner review item-by-item):
// kept as linked practice projects, not deleted.
const PRACTICE_PROJECTS = [
  {
    title: 'QuizApp Microservices',
    detail: 'Spring Boot quiz platform with service discovery and JWT authentication',
    html_url: 'https://github.com/mhnuk2007/quizappmicroservices',
  },
  {
    title: 'Task Manager API',
    detail: 'Trello-inspired task backend with JWT authentication and role-based users',
    html_url: 'https://github.com/mhnuk2007/task-manager-api',
  },
  {
    title: 'Terraform AWS Practice',
    detail: 'Infrastructure-as-code practice with Terraform, Docker, and LocalStack',
    html_url: 'https://github.com/mhnuk2007/terraform-aws-practice',
  },
  {
    title: 'Student Application',
    detail: 'Multi-container application demonstrating Docker deployment',
    html_url: 'https://github.com/mhnuk2007/student-app',
  },
  {
    title: 'LeetCode Practice Archive',
    detail: 'Java LeetCode solutions organized by pattern',
    html_url: 'https://github.com/mhnuk2007/leetcodepractice',
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-spacing bg-slate-950 border-t border-slate-900"
    >
      <div className="container-width">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold tracking-wider uppercase text-brand-primary">
              Featured Work
            </span>

            <h2 className="text-3xl font-bold text-slate-100 mt-3 mb-4">
              Featured Projects
            </h2>

            <p className="text-slate-400 leading-relaxed">
              Six flagship projects: distributed systems, microservices,
              enterprise Java tooling, and civic technology.
            </p>
          </div>

          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-brand-primary font-medium hover:text-indigo-400 transition-colors whitespace-nowrap"
          >
            View All Repositories
            <span>-&gt;</span>
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_PROJECTS.map((project) => (
            <a
              key={`${project.owner}-${project.repo}`}
              href={project.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-base p-6 group flex flex-col h-full hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-lg hover:shadow-brand-primary/5 transition-all"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="p-2.5 bg-slate-800 rounded-lg group-hover:bg-brand-primary/10 group-hover:text-brand-primary transition-colors text-slate-400">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                    />
                  </svg>
                </div>

                {project.isPrivate || project.isLive ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    {project.statusLabel || 'Live Application'}
                  </span>
                ) : (
                  <span className="text-xs text-brand-primary bg-brand-primary/10 px-2.5 py-1 rounded-full border border-brand-primary/20">
                    {project.category}
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-slate-200 mb-3 group-hover:text-brand-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-sm text-slate-400 mb-5 flex-grow leading-relaxed">
                {project.featuredDescription}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="text-xs text-slate-300 bg-slate-900 border border-slate-800 px-2 py-1 rounded-md"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800/50">
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  {project.language || 'Code'}
                </span>

                <span className="text-xs font-medium text-slate-300 group-hover:text-brand-primary transition-colors flex items-center gap-1.5">
                  {project.isPrivate || project.isLive ? 'Launch Application' : 'View Source'}
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 002 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 border-t border-slate-800/60 pt-8">
          <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-400 mb-4">
            Practice Projects
          </h3>
          <ul className="space-y-2">
            {PRACTICE_PROJECTS.map((project) => (
              <li key={project.html_url} className="text-sm text-slate-400">
                <a
                  href={project.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-slate-300 hover:text-brand-primary transition-colors"
                >
                  {project.title}
                </a>
                {' — '}
                {project.detail}
              </li>
            ))}
          </ul>
          <p className="text-sm text-slate-400 mt-6">
            More repositories are available on GitHub.
          </p>
        </div>
      </div>
    </section>
  );
}
