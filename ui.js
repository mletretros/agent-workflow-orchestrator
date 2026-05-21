// UI Controller — manages all DOM interactions
const presets = {
    research: 'Research our top 3 competitors in the AI agent platform space and identify differentiation opportunities',
    launch: 'Plan a product launch for a developer tool — target: indie hackers and small startups',
    debug: 'Debug a production incident: API response times spiked 10x after last deployment, users reporting timeouts',
    content: 'Create a content strategy for a B2B SaaS company targeting engineering managers'
};

function setPreset(key) {
    document.getElementById('goalInput').value = presets[key];
    document.getElementById('goalInput').focus();
}

// Initialize agent pool display
function initAgentPool() {
    const grid = document.getElementById('agentsGrid');
    grid.innerHTML = '';
    for (const [id, agent] of Object.entries(AGENTS)) {
        const card = document.createElement('div');
        card.className = 'agent-card';
        card.id = `agent-card-${id}`;
        card.innerHTML = `
            <div class="agent-icon">${agent.icon}</div>
            <div class="agent-name">${agent.name}</div>
            <div class="agent-role">${agent.role}</div>
        `;
        card.title = agent.description;
        grid.appendChild(card);
    }
}

// Clear all UI state
function resetUI() {
    document.getElementById('workflowSection').style.display = 'none';
    document.getElementById('terminalSection').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('statsSection').style.display = 'none';
    document.getElementById('workflowNodes').innerHTML = '';
    document.getElementById('terminalBody').innerHTML = '';
    document.getElementById('resultsCard').innerHTML = '';

    // Reset agent cards
    document.querySelectorAll('.agent-card').forEach(card => {
        card.classList.remove('active');
    });
}

// Add log line to terminal
function addLogLine(agentId, message, type) {
    const body = document.getElementById('terminalBody');
    const line = document.createElement('div');
    line.className = 'log-line';

    const now = new Date();
    const time = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
    const agent = AGENTS[agentId];

    line.innerHTML = `
        <span class="log-time">${time}</span>
        <span class="log-agent" style="color:${agent.color}">${agent.icon} ${agent.name}</span>
        <span class="log-msg ${type}">${message}</span>
    `;

    body.appendChild(line);
    body.scrollTop = body.scrollHeight;
}

// Build workflow visualization
function buildWorkflowCanvas(template) {
    const container = document.getElementById('workflowNodes');
    container.innerHTML = '';

    // Goal input row
    const goalRow = document.createElement('div');
    goalRow.className = 'workflow-row';
    goalRow.innerHTML = `
        <div class="wf-node" id="wf-goal" style="border-color: var(--accent); min-width: 280px;">
            <div class="wf-node-icon">🎯</div>
            <div class="wf-node-name">User Goal</div>
            <div class="wf-node-task">${document.getElementById('goalInput').value.substring(0, 50)}...</div>
        </div>
    `;
    container.appendChild(goalRow);

    // Arrow
    const arrow1 = document.createElement('div');
    arrow1.className = 'arrow-row';
    arrow1.textContent = '↓';
    container.appendChild(arrow1);

    // Orchestrator row
    const orchRow = document.createElement('div');
    orchRow.className = 'workflow-row';
    orchRow.innerHTML = `
        <div class="wf-node pending" id="wf-step-0">
            <div class="wf-node-icon">${AGENTS.orchestrator.icon}</div>
            <div class="wf-node-name">${AGENTS.orchestrator.name}</div>
            <div class="wf-node-task">Decompose & Plan</div>
            <div class="wf-node-status pending">pending</div>
        </div>
    `;
    container.appendChild(orchRow);

    // Arrow
    const arrow2 = document.createElement('div');
    arrow2.className = 'arrow-row';
    arrow2.textContent = '↓ ↓ ↓';
    container.appendChild(arrow2);

    // Worker agents row
    const workerRow = document.createElement('div');
    workerRow.className = 'workflow-row';
    const workerAgents = template.agents.filter(a => a !== 'orchestrator' && a !== 'synthesizer');
    workerAgents.forEach((agentId, i) => {
        const agent = AGENTS[agentId];
        const stepIndex = template.steps.findIndex(s => s.agent === agentId);
        workerRow.innerHTML += `
            <div class="wf-node pending" id="wf-step-${stepIndex >= 0 ? stepIndex : i + 1}">
                <div class="wf-node-icon">${agent.icon}</div>
                <div class="wf-node-name">${agent.name}</div>
                <div class="wf-node-task">${template.steps.find(s => s.agent === agentId)?.task.substring(0, 40) || agent.role}...</div>
                <div class="wf-node-status pending">pending</div>
            </div>
        `;
    });
    container.appendChild(workerRow);

    // Arrow
    const arrow3 = document.createElement('div');
    arrow3.className = 'arrow-row';
    arrow3.textContent = '↓';
    container.appendChild(arrow3);

    // Synthesizer row
    const synthRow = document.createElement('div');
    synthRow.className = 'workflow-row';
    const synthIndex = template.steps.findIndex(s => s.agent === 'synthesizer');
    synthRow.innerHTML = `
        <div class="wf-node pending" id="wf-step-${synthIndex >= 0 ? synthIndex : template.steps.length - 1}">
            <div class="wf-node-icon">${AGENTS.synthesizer.icon}</div>
            <div class="wf-node-name">${AGENTS.synthesizer.name}</div>
            <div class="wf-node-task">Merge & Deliver</div>
            <div class="wf-node-status pending">pending</div>
        </div>
    `;
    container.appendChild(synthRow);
}

// Update workflow node status
function updateNodeStatus(stepIndex, status, progress) {
    const node = document.getElementById(`wf-step-${stepIndex}`);
    if (!node) return;

    node.className = `wf-node ${status}`;
    const statusEl = node.querySelector('.wf-node-status');
    if (statusEl) {
        statusEl.className = `wf-node-status ${status}`;
        if (status === 'running') {
            statusEl.textContent = `running ${Math.round(progress * 100)}%`;
        } else if (status === 'done') {
            statusEl.textContent = '✓ done';
        }
    }
}

// Activate agent card
function activateAgentCard(agentId) {
    const card = document.getElementById(`agent-card-${agentId}`);
    if (card) card.classList.add('active');
}

// Show results
function showResults(goal, result) {
    const section = document.getElementById('resultsSection');
    const card = document.getElementById('resultsCard');
    section.style.display = '';

    const data = orchestrator.generateResult(goal, result.goalType);
    let html = `<h3>✓ ${data.title}</h3>`;

    for (const section of data.sections) {
        html += `<div class="result-block"><h4>${section.heading}</h4>`;
        if (section.content) {
            html += `<p>${section.content}</p>`;
        }
        if (section.items) {
            html += '<ul>' + section.items.map(item => `<li>${item}</li>`).join('') + '</ul>';
        }
        html += '</div>';
    }

    card.innerHTML = html;

    // Show stats
    document.getElementById('statsSection').style.display = '';
    document.getElementById('statAgents').textContent = result.agentsUsed;
    document.getElementById('statTasks').textContent = result.taskCount;
    document.getElementById('statTime').textContent = result.totalTime + 's';
    document.getElementById('statTokens').textContent = result.tokenCount.toLocaleString();
}

// Main orchestration entry point
async function startOrchestration() {
    const goalInput = document.getElementById('goalInput');
    const goal = goalInput.value.trim();
    if (!goal) {
        goalInput.focus();
        return;
    }

    const runBtn = document.getElementById('runBtn');
    if (orchestrator.isRunning) return;

    // Reset and prepare UI
    resetUI();
    runBtn.disabled = true;
    runBtn.classList.add('running');
    runBtn.querySelector('.btn-text').textContent = 'Running...';

    // Show sections
    document.getElementById('workflowSection').style.display = '';
    document.getElementById('terminalSection').style.display = '';

    // Detect and build workflow
    const goalType = orchestrator.classifyGoal(goal);
    const template = DECOMPOSITION_TEMPLATES[goalType];
    buildWorkflowCanvas(template);

    // Run orchestration
    await orchestrator.run(
        goal,
        // onProgress
        (type, data) => {
            if (type === 'activate') {
                activateAgentCard(data);
            } else if (type === 'step-start') {
                updateNodeStatus(data.index, 'running', 0);
            } else if (type === 'step-progress') {
                updateNodeStatus(data.index, 'running', data.progress);
            } else if (type === 'step-done') {
                updateNodeStatus(data.index, 'done');
            }
        },
        // onLog
        (agentId, message, type) => {
            addLogLine(agentId, message, type);
        },
        // onComplete
        (result) => {
            showResults(goal, result);
            runBtn.disabled = false;
            runBtn.classList.remove('running');
            runBtn.querySelector('.btn-text').textContent = 'Run Agent Swarm';
        }
    );
}

// Allow Enter key to run (Ctrl+Enter for textarea)
document.getElementById('goalInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        startOrchestration();
    }
});

// Initialize
initAgentPool();
