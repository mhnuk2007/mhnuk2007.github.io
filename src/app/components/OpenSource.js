import React from 'react';

export default function OpenSource() {
    const contributions = [
        {
            title: 'FinSim',
            badge: 'Creator & Lead Maintainer',
            badgeClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
            description:
                'I review payment recovery logic, mentor contributors and maintain the shared HTTP contract for Java, Python, TypeScript and Go banks. I introduced a volunteer maintainer program to share code review and mentoring.',
            tags: ['Java 21', 'Spring Modulith', 'PostgreSQL 17', 'Distributed Systems', 'Flyway', 'ArchUnit'],
            url: 'https://github.com/mhnuk2007/finsim',
            program: 'https://github.com/mhnuk2007/finsim/blob/main/docs/maintainer-program.md',
        },
        {
            title: 'Eclipse GlassFish',
            badge: 'Merged PRs #26323, #26218',
            badgeClass: 'text-brand-primary bg-brand-primary/10 border-brand-primary/20',
            description:
                'Built the Jakarta NoSQL TCK runner for GlassFish (19 suites, 112 tests passing via Arquillian and MongoDB Testcontainers, #26323) and a MongoDB Jakarta Data repository smoke test (#26218) credited by name in the official Eclipse GlassFish 8.0.5 release notes.',
            tags: ['Jakarta EE', 'GlassFish', 'TCK', 'Arquillian', 'Testcontainers', 'MongoDB'],
            url: 'https://github.com/eclipse-ee4j/glassfish',
            pullRequests: [
                { label: '#26323', url: 'https://github.com/eclipse-ee4j/glassfish/pull/26323' },
                { label: '#26218', url: 'https://github.com/eclipse-ee4j/glassfish/pull/26218' },
                { label: '8.0.5 release notes', url: 'https://github.com/eclipse-ee4j/glassfish/releases/tag/8.0.5' },
            ],
        },
        {
            title: 'Eclipse JNoSQL',
            badge: 'Merged PRs',
            badgeClass: 'text-brand-primary bg-brand-primary/10 border-brand-primary/20',
            description:
                'Investigated and resolved ServiceLoader TCCL discovery issues in reactive Quarkus applications (#765, #768), fixed Page.totalElements outside transaction lifecycle (#209, #210), and implemented CompletionStage repository return-type support (#764).',
            tags: ['Java', 'Jakarta EE', 'ServiceLoader', 'Quarkus', 'TCCL', 'Testing'],
            url: 'https://github.com/eclipse-jnosql/jnosql',
            pullRequests: [
                { label: '#765', url: 'https://github.com/eclipse-jnosql/jnosql/pull/765' },
                { label: '#768', url: 'https://github.com/eclipse-jnosql/jnosql/pull/768' },
                { label: '#209', url: 'https://github.com/eclipse-jnosql/jnosql-extensions/pull/209' },
                { label: '#210', url: 'https://github.com/eclipse-jnosql/jnosql-extensions/pull/210' },
                { label: '#764', url: 'https://github.com/eclipse-jnosql/jnosql/pull/764' },
            ],
        },
        {
            title: 'Jakarta Data',
            badge: 'Merged PRs #1556, #1561, #1567, #1640',
            badgeClass: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
            description:
                'Contributed portable TCK test coverage verifying exceptional async CompletionStage completion on entity constraints (#1556) and QueryOptions flush semantics across repository method types — JakartaQuery (#1561), Find/Query/Delete/NativeQuery (#1567) and constraint-based Delete (#1640) — verified against Open Liberty.',
            tags: ['Jakarta Data', 'TCK', 'Open Liberty', 'Async', 'Transactions'],
            url: 'https://github.com/jakartaee/data',
            pullRequests: [
                { label: '#1556', url: 'https://github.com/jakartaee/data/pull/1556' },
                { label: '#1561', url: 'https://github.com/jakartaee/data/pull/1561' },
                { label: '#1567', url: 'https://github.com/jakartaee/data/pull/1567' },
                { label: '#1640', url: 'https://github.com/jakartaee/data/pull/1640' },
            ],
        },
        {
            title: 'Jakarta Persistence',
            badge: 'Merged PR #1221',
            badgeClass: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
            description:
                'Expanded TCK coverage for Java records as embeddables (#1221): JPQL navigation, projection and parameter binding through record embeddables, record-immutability update semantics, and JPQL over record composite keys.',
            tags: ['Jakarta Persistence', 'JPA', 'TCK', 'Java Records', 'JPQL'],
            url: 'https://github.com/jakartaee/persistence',
            pullRequests: [
                { label: '#1221', url: 'https://github.com/jakartaee/persistence/pull/1221' },
            ],
        },
        {
            title: 'Jakarta Data TCK EE Runner',
            badge: 'Independent Project',
            badgeClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
            description:
                'Independent EPL 2.0 tool running selected Jakarta Data TCK tests against Open Liberty, Eclipse GlassFish and WildFly via Maven and managed Arquillian adapters, with cross-server result comparison. Selected tests only — explicitly not Jakarta EE certification.',
            tags: ['Jakarta Data', 'TCK', 'Arquillian', 'Open Liberty', 'GlassFish', 'WildFly'],
            url: 'https://github.com/mhnuk2007/jakarta-data-tck-ee-runner',
        },
        {
            title: 'Jakarta Agentic AI & Spring Lens',
            badge: 'Merged PRs #59, #270',
            badgeClass: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
            description:
                'Introduced JSR 354 MonetaryAmount into Jakarta Agentic AI fraud detection models (#59), and implemented immutable BeanDefinitionSummary records with defensive copying and test coverage for Spring Lens (#270).',
            tags: ['Jakarta EE', 'JSR 354', 'Spring Boot', 'Domain Modeling'],
            url: 'https://github.com/jakartaee/agentic-ai',
            pullRequests: [
                { label: '#59', url: 'https://github.com/jakartaee/agentic-ai/pull/59' },
                { label: '#270', url: 'https://github.com/sdlc-pro/spring-lens/pull/270' },
            ],
        },
    ];

    return (
        <section id="opensource" className="section-spacing bg-slate-950 border-t border-slate-900">
            <div className="container-width">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-2xl">
                        <span className="text-sm font-semibold tracking-wider uppercase text-brand-primary">
                            Community & Architecture
                        </span>

                        <h2 className="text-3xl font-bold text-slate-100 mt-3 mb-4">
                            Open Source Contributions & Projects
                        </h2>

                        <p className="text-slate-400 leading-relaxed">
                            I contribute compatibility tests and bug fixes to Eclipse, Jakarta EE and Spring projects. I also maintain FinSim and the Jakarta Data TCK Runner.
                        </p>
                    </div>

                    <a
                        href="https://github.com/mhnuk2007"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-brand-primary font-medium hover:text-indigo-400 transition-colors whitespace-nowrap"
                    >
                        View GitHub Profile
                        <span>-&gt;</span>
                    </a>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {contributions.map((item) => (
                        <article
                            key={item.title}
                            className="card-base p-8 group flex flex-col h-full"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="text-xl font-bold text-slate-200 group-hover:text-brand-primary transition-colors">
                                    {item.title}
                                </h3>
                                <span className={`text-xs px-2.5 py-1 rounded-full whitespace-nowrap border ${item.badgeClass}`}>
                                    {item.badge}
                                </span>
                            </div>

                            <p className="text-sm text-slate-400 mb-6 flex-grow leading-relaxed">
                                {item.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {item.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1 bg-slate-800 text-slate-300 text-xs font-medium rounded border border-slate-700"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-auto pt-4 border-t border-slate-800">
                                {item.program && (
                                    <a className="text-sm text-brand-primary underline underline-offset-4" href={item.program}>
                                        Volunteer Maintainer Program
                                    </a>
                                )}
                                {item.pullRequests && (
                                    <div className="flex flex-wrap gap-3 mb-4">
                                        {item.pullRequests.map((pullRequest) => (
                                            <a
                                                key={pullRequest.url}
                                                href={pullRequest.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xs font-medium text-slate-400 hover:text-brand-primary transition-colors"
                                            >
                                                PR {pullRequest.label}
                                            </a>
                                        ))}
                                    </div>
                                )}
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-medium text-slate-400 hover:text-brand-primary flex items-center gap-1 transition-colors"
                                >
                                    View Repository
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 002 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
