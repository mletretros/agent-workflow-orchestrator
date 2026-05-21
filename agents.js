// Agent definitions — each agent has specialized capabilities
const AGENTS = {
    orchestrator: {
        id: 'orchestrator',
        name: 'Orchestrator',
        icon: '🧠',
        role: 'Task Decomposition',
        color: '#6c5ce7',
        capabilities: ['goal parsing', 'task graph creation', 'agent assignment', 'dependency resolution'],
        description: 'Decomposes complex goals into subtasks and assigns them to specialized agents.'
    },
    researcher: {
        id: 'researcher',
        name: 'Researcher',
        icon: '🔍',
        role: 'Information Gathering',
        color: '#45aaf2',
        capabilities: ['web search', 'data extraction', 'source verification', 'citation management'],
        description: 'Gathers information from multiple sources and synthesizes findings.'
    },
    analyst: {
        id: 'analyst',
        name: 'Analyst',
        icon: '📊',
        role: 'Data Analysis',
        color: '#26de81',
        capabilities: ['pattern recognition', 'statistical analysis', 'trend detection', 'risk assessment'],
        description: 'Analyzes data patterns and extracts actionable insights.'
    },
    creative: {
        id: 'creative',
        name: 'Creative',
        icon: '🎨',
        role: 'Content Generation',
        color: '#ffa502',
        capabilities: ['copywriting', 'brainstorming', 'narrative design', 'brand voice'],
        description: 'Generates creative content, ideas, and messaging strategies.'
    },
    critic: {
        id: 'critic',
        name: 'Critic',
        icon: '🔎',
        role: 'Quality Assurance',
        color: '#ff4757',
        capabilities: ['fact checking', 'logic validation', 'bias detection', 'improvement suggestions'],
        description: 'Reviews outputs for accuracy, consistency, and quality.'
    },
    synthesizer: {
        id: 'synthesizer',
        name: 'Synthesizer',
        icon: '⚡',
        role: 'Integration',
        color: '#a55eea',
        capabilities: ['output merging', 'conflict resolution', 'coherence checking', 'formatting'],
        description: 'Combines outputs from multiple agents into a coherent final result.'
    },
    coder: {
        id: 'coder',
        name: 'Coder',
        icon: '💻',
        role: 'Technical Implementation',
        color: '#26de81',
        capabilities: ['code generation', 'API design', 'architecture planning', 'debugging'],
        description: 'Handles technical tasks — code, architecture, and implementation details.'
    },
    planner: {
        id: 'planner',
        name: 'Planner',
        icon: '📋',
        role: 'Strategic Planning',
        color: '#45aaf2',
        capabilities: ['timeline creation', 'resource allocation', 'milestone tracking', 'risk mitigation'],
        description: 'Creates structured plans with timelines, dependencies, and milestones.'
    }
};

// Task decomposition templates based on goal types
const DECOMPOSITION_TEMPLATES = {
    research: {
        agents: ['orchestrator', 'researcher', 'analyst', 'critic', 'synthesizer'],
        steps: [
            { agent: 'orchestrator', task: 'Parse research goal and identify key questions', duration: 1200 },
            { agent: 'researcher', task: 'Search for primary sources and data points', duration: 2000 },
            { agent: 'researcher', task: 'Extract and cross-reference findings', duration: 1500 },
            { agent: 'analyst', task: 'Identify patterns and key insights from data', duration: 1800 },
            { agent: 'critic', task: 'Verify claims and check for gaps in analysis', duration: 1200 },
            { agent: 'synthesizer', task: 'Merge findings into structured research report', duration: 1500 }
        ]
    },
    launch: {
        agents: ['orchestrator', 'researcher', 'planner', 'creative', 'analyst', 'synthesizer'],
        steps: [
            { agent: 'orchestrator', task: 'Define launch scope and success criteria', duration: 1000 },
            { agent: 'researcher', task: 'Analyze market landscape and competitor launches', duration: 2000 },
            { agent: 'analyst', task: 'Identify target audience segments and channels', duration: 1500 },
            { agent: 'planner', task: 'Create launch timeline with milestones', duration: 1800 },
            { agent: 'creative', task: 'Draft messaging, positioning, and content plan', duration: 2000 },
            { agent: 'critic', task: 'Review strategy for gaps and risks', duration: 1200 },
            { agent: 'synthesizer', task: 'Compile complete launch playbook', duration: 1500 }
        ]
    },
    debug: {
        agents: ['orchestrator', 'analyst', 'coder', 'researcher', 'critic', 'synthesizer'],
        steps: [
            { agent: 'orchestrator', task: 'Parse incident description and classify severity', duration: 800 },
            { agent: 'analyst', task: 'Analyze logs and metrics for anomaly patterns', duration: 2000 },
            { agent: 'researcher', task: 'Search knowledge base for similar past incidents', duration: 1500 },
            { agent: 'coder', task: 'Identify root cause in codebase and propose fix', duration: 2000 },
            { agent: 'critic', task: 'Validate fix doesn\'t introduce regressions', duration: 1200 },
            { agent: 'synthesizer', task: 'Generate incident report with remediation steps', duration: 1500 }
        ]
    },
    content: {
        agents: ['orchestrator', 'researcher', 'creative', 'analyst', 'critic', 'planner', 'synthesizer'],
        steps: [
            { agent: 'orchestrator', task: 'Define content goals, audience, and channels', duration: 1000 },
            { agent: 'researcher', task: 'Analyze trending topics and content gaps', duration: 1800 },
            { agent: 'analyst', task: 'Map audience preferences and engagement patterns', duration: 1500 },
            { agent: 'creative', task: 'Generate content ideas and draft key pieces', duration: 2500 },
            { agent: 'planner', task: 'Build editorial calendar with distribution plan', duration: 1500 },
            { agent: 'critic', task: 'Review content for brand alignment and quality', duration: 1200 },
            { agent: 'synthesizer', task: 'Package complete content strategy document', duration: 1500 }
        ]
    },
    custom: {
        agents: ['orchestrator', 'researcher', 'analyst', 'creative', 'critic', 'synthesizer'],
        steps: [
            { agent: 'orchestrator', task: 'Parse goal and identify required capabilities', duration: 1000 },
            { agent: 'researcher', task: 'Gather relevant information and context', duration: 2000 },
            { agent: 'analyst', task: 'Analyze gathered data for actionable insights', duration: 1800 },
            { agent: 'creative', task: 'Generate solutions and recommendations', duration: 2000 },
            { agent: 'critic', task: 'Review outputs for quality and completeness', duration: 1200 },
            { agent: 'synthesizer', task: 'Compile final deliverable', duration: 1500 }
        ]
    }
};

// Simulated agent outputs for each step
const SIMULATED_OUTPUTS = {
    'orchestrator': [
        'Parsed goal into {n} subtasks with {m} dependency chains',
        'Identified {n} key questions to address',
        'Mapped task graph: {n} parallel paths, {m} sequential gates',
    ],
    'researcher': [
        'Found {n} relevant sources across {m} domains',
        'Extracted {n} data points, {m} verified citations',
        'Cross-referenced {n} claims — {m} confirmed, {k} flagged',
    ],
    'analyst': [
        'Identified {n} patterns in dataset, {m} statistically significant',
        'Generated {n} insights with confidence scores > 0.85',
        'Detected {n} trends, {m} anomalies requiring attention',
    ],
    'creative': [
        'Generated {n} content variations across {m} formats',
        'Drafted {n} messaging options with A/B test recommendations',
        'Created {n} creative concepts with brand alignment scores',
    ],
    'critic': [
        'Reviewed {n} claims — {m} verified, {k} need revision',
        'Quality score: {score}/100 — {m} improvements suggested',
        'Found {n} logical gaps, {m} bias indicators addressed',
    ],
    'synthesizer': [
        'Merged {n} agent outputs into {m} coherent sections',
        'Resolved {n} conflicts, achieved {m}% coherence score',
        'Final deliverable: {n} sections, {m} actionable recommendations',
    ],
    'coder': [
        'Analyzed {n} files, identified root cause in {m} locations',
        'Proposed fix: {n} lines changed across {m} files',
        'Generated {n} test cases to validate the fix',
    ],
    'planner': [
        'Created {n}-phase timeline with {m} milestones',
        'Allocated resources across {n} workstreams',
        'Identified {n} risks with mitigation strategies',
    ]
};

// Generate realistic simulated output
function generateOutput(agentId) {
    const templates = SIMULATED_OUTPUTS[agentId] || SIMULATED_OUTPUTS['orchestrator'];
    const template = templates[Math.floor(Math.random() * templates.length)];
    return template
        .replace('{n}', Math.floor(Math.random() * 12) + 3)
        .replace('{m}', Math.floor(Math.random() * 8) + 2)
        .replace('{k}', Math.floor(Math.random() * 4) + 1)
        .replace('{score}', Math.floor(Math.random() * 15) + 85);
}
