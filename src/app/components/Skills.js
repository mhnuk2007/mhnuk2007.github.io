'use client';

export default function Skills() {
    const skillCategories = [
        {
            title: 'Core',
            description:
                'Primary stack, used in flagship projects and merged open-source work: Java backend engineering with Spring Boot and Jakarta EE.',
            skills: [
                'Java',
                'Spring Boot',
                'Spring Framework',
                'Jakarta EE',
                'Enterprise Java',
                'Eclipse JNoSQL',
                'REST APIs',
                'API Design',
                'Microservices',
                'Distributed Systems',
                'System Design',
                'JPA / Hibernate',
                'PostgreSQL',
                'Maven',
                'JUnit',
                'Docker',
                'Git',
                'ServiceLoader',
                'SPI',
                'Open Source',
                'Object-Oriented Design',
                'Design Patterns',
                'Data Structures',
                'Algorithms',
            ],
        },
        {
            title: 'Working',
            description:
                'Used in projects and practice, including frontend as supporting experience — not presented as core specialisms.',
            skills: [
                'Kafka',
                'Redis',
                'MySQL',
                'Kubernetes',
                'Terraform',
                'AWS',
                'LocalStack',
                'GitHub Actions',
                'CI/CD',
                'Linux',
                'React',
                'Next.js',
                'TypeScript',
                'JavaScript',
                'Angular',
                'Tailwind CSS',
                'HTML',
                'CSS',
                'RxJS',
            ],
        },
        {
            title: 'Exploring',
            description:
                'Currently exploring and learning AI-powered application patterns, including connecting LLMs with structured and vector-based data. This is a learning area, not a core specialism.',
            skills: [
                'Spring AI',
                'RAG',
                'Vector Databases',
                'pgvector',
                'OpenAI API',
                'LangChain',
                'Embeddings',
                'AI Integration',
            ],
        },
    ];

    return (
        <section
            id="skills"
            className="section-spacing bg-slate-950 relative"
        >
            <div className="container-width relative z-10">

                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-100 mb-4">
                        Technical Expertise
                    </h2>

                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Skills tiered by evidence: Core is my primary Java backend stack,
                        Working covers technologies used in projects and practice (frontend
                        as supporting experience), and Exploring is a learning area.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {skillCategories.map((category) => (
                        <div
                            key={category.title}
                            className="card-base p-8 hover:bg-slate-900/80 group"
                        >
                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-200 mb-2">
                                        {category.title}
                                    </h3>

                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        {category.description}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-md border border-slate-700 transition-colors cursor-default"
                                    >
                    {skill}
                  </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}