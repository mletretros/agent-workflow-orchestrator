// Orchestrator — manages the workflow simulation
class WorkflowOrchestrator {
    constructor() {
        this.isRunning = false;
        this.startTime = null;
        this.agentsUsed = new Set();
        this.taskCount = 0;
        this.tokenCount = 0;
        this.currentTemplate = null;
    }

    // Detect goal type from user input
    classifyGoal(goal) {
        const lower = goal.toLowerCase();
        if (lower.includes('research') || lower.includes('competitor') || lower.includes('analyze market')) {
            return 'research';
        }
        if (lower.includes('launch') || lower.includes('product release') || lower.includes('go-to-market')) {
            return 'launch';
        }
        if (lower.includes('debug') || lower.includes('incident') || lower.includes('outage') || lower.includes('bug')) {
            return 'debug';
        }
        if (lower.includes('content') || lower.includes('blog') || lower.includes('social media') || lower.includes('marketing')) {
            return 'content';
        }
        return 'custom';
    }

    // Start the orchestration
    async run(goal, onProgress, onLog, onComplete) {
        if (this.isRunning) return;
        this.isRunning = true;
        this.startTime = Date.now();
        this.agentsUsed.clear();
        this.taskCount = 0;
        this.tokenCount = 0;

        const goalType = this.classifyGoal(goal);
        this.currentTemplate = DECOMPOSITION_TEMPLATES[goalType];

        // Phase 1: Orchestrator parses the goal
        onLog('orchestrator', `Received goal: "${goal.substring(0, 60)}..."`, 'info');
        await this.sleep(600);
        onLog('orchestrator', `Classified as: ${goalType} workflow`, 'info');
        await this.sleep(400);
        onLog('orchestrator', `Selected ${this.currentTemplate.agents.length} agents for this task`, 'info');
        this.agentsUsed.add('orchestrator');
        this.tokenCount += 150;

        // Phase 2: Activate agents
        for (const agentId of this.currentTemplate.agents) {
            const agent = AGENTS[agentId];
            onProgress('activate', agentId);
            onLog(agentId, `${agent.name} agent activated — ${agent.role}`, 'info');
            await this.sleep(300);
            this.tokenCount += 50;
        }

        // Phase 3: Execute steps
        for (let i = 0; i < this.currentTemplate.steps.length; i++) {
            const step = this.currentTemplate.steps[i];
            const agent = AGENTS[step.agent];

            onProgress('step-start', { index: i, agentId: step.agent, task: step.task });
            onLog(step.agent, `Starting: ${step.task}`, 'warn');

            // Simulate work with progress dots
            const workDuration = step.duration;
            const intervals = 5;
            for (let j = 0; j < intervals; j++) {
                await this.sleep(workDuration / intervals);
                this.tokenCount += Math.floor(Math.random() * 200) + 100;
                onProgress('step-progress', { index: i, progress: (j + 1) / intervals });
            }

            // Generate output
            const output = generateOutput(step.agent);
            onLog(step.agent, `Completed: ${output}`, 'success');
            
            this.agentsUsed.add(step.agent);
            this.taskCount++;
            onProgress('step-done', { index: i, agentId: step.agent });
            
            // Brief pause between steps
            if (i < this.currentTemplate.steps.length - 1) {
                await this.sleep(300);
            }
        }

        // Phase 4: Final synthesis
        onLog('synthesizer', 'Generating final deliverable...', 'info');
        await this.sleep(800);
        onLog('orchestrator', 'All agents completed. Workflow finished.', 'success');

        const totalTime = ((Date.now() - this.startTime) / 1000).toFixed(1);

        this.isRunning = false;

        onComplete({
            goalType,
            agentsUsed: this.agentsUsed.size,
            taskCount: this.taskCount,
            totalTime,
            tokenCount: this.tokenCount,
            template: this.currentTemplate
        });
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Generate result card content based on goal type
    generateResult(goal, goalType) {
        const results = {
            research: {
                title: 'Research Report',
                sections: [
                    { heading: 'Executive Summary', content: 'Comprehensive analysis of the research topic with 8 key findings across 3 domains. Primary insight: market opportunity identified with 73% confidence.' },
                    { heading: 'Key Findings', items: ['Competitor landscape mapped — 5 direct competitors, 12 indirect', 'Market size estimated at $2.4B with 18% CAGR', '3 untapped opportunities identified in adjacent segments', 'User sentiment analysis: 67% positive, areas for differentiation found'] },
                    { heading: 'Recommendations', items: ['Proceed with differentiated positioning strategy', 'Focus on underserved customer segment (mid-market)', 'Conduct deeper analysis on pricing model before commitment'] }
                ]
            },
            launch: {
                title: 'Product Launch Playbook',
                sections: [
                    { heading: 'Launch Strategy', content: '3-phase launch plan: Pre-launch (4 weeks), Launch Week, Post-launch (8 weeks). Target: 500 signups in first 30 days.' },
                    { heading: 'Timeline', items: ['Week -4 to -2: Beta access, influencer seeding, content prep', 'Week -1: Email sequence, social buzz, PR outreach', 'Launch Day: Product Hunt, Twitter storm, live demo', 'Week +1 to +8: Onboarding optimization, feedback loop, iteration'] },
                    { heading: 'Channels', items: ['Primary: Product Hunt + Twitter/X (60% of expected traffic)', 'Secondary: Email list + Indie Hackers (25%)', 'Tertiary: Reddit + HackerNews (15%)'] }
                ]
            },
            debug: {
                title: 'Incident Analysis Report',
                sections: [
                    { heading: 'Root Cause', content: 'Identified cascading failure originating from database connection pool exhaustion under increased load. Trigger: deployment of v2.3.1 without updated connection limits.' },
                    { heading: 'Timeline', items: ['T+0: Deployment v2.3.1 rolled out to production', 'T+12min: Connection pool utilization exceeded 90%', 'T+18min: First timeout errors in API gateway', 'T+25min: Circuit breaker triggered, cascading to dependent services'] },
                    { heading: 'Remediation', items: ['Immediate: Rollback to v2.3.0 (completed)', 'Short-term: Add connection pool monitoring + alerts', 'Long-term: Implement graceful degradation for DB failures'] }
                ]
            },
            content: {
                title: 'Content Strategy Document',
                sections: [
                    { heading: 'Strategy Overview', content: 'Content engine designed for consistent output across 3 channels. Focus: educational content that positions brand as thought leader. Cadence: 3 blog posts/week, daily social, weekly newsletter.' },
                    { heading: 'Content Pillars', items: ['Pillar 1: Industry insights and trend analysis (40%)', 'Pillar 2: Practical how-to guides and tutorials (35%)', 'Pillar 3: Behind-the-scenes and company culture (25%)'] },
                    { heading: 'Distribution Plan', items: ['Blog: SEO-optimized long-form (organic traffic driver)', 'Twitter/X: Thread repurposing + engagement (community)', 'Newsletter: Weekly digest (retention + nurturing)'] }
                ]
            },
            custom: {
                title: 'Analysis & Recommendations',
                sections: [
                    { heading: 'Analysis Summary', content: 'Multi-agent analysis completed. Goal decomposed into core components, researched, analyzed, and synthesized into actionable recommendations.' },
                    { heading: 'Key Insights', items: ['3 primary dimensions analyzed with cross-agent validation', 'Pattern recognition identified 5 actionable opportunities', 'Risk assessment: 2 high-priority, 3 medium-priority mitigations needed'] },
                    { heading: 'Next Steps', items: ['Validate top recommendation with stakeholder input', 'Create detailed implementation plan for priority actions', 'Schedule follow-up analysis in 2 weeks to track progress'] }
                ]
            }
        };

        return results[goalType] || results.custom;
    }
}

const orchestrator = new WorkflowOrchestrator();
