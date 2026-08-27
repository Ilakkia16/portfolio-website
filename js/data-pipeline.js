/**
 * ILAKKIA R — SIGNATURE FEATURE: "DATA TO IMPACT" PIPELINE SIMULATOR
 * Interactive 5-Stage Transformation Visualizer
 * RAW DATA ➔ ANALYSIS ➔ INSIGHT ➔ DECISION ➔ IMPACT
 */

(function () {
  const pipelineData = [
    {
      id: 'raw-data',
      step: '01',
      title: 'Raw Data Intake & Ingestion',
      subtitle: 'Capturing unrefined signals, behavioral datasets & multi-source records',
      desc: 'Heterogeneous data ingestion from transactional logs, survey feedback, customer records, and IoT/sensory feeds. Identifying structure within ambiguity.',
      tools: ['Python', 'Pandas', 'Data Cleaning', 'ETL Logic', 'SQL Basics'],
      visualType: 'raw',
      metric: 'Records Processed: 50,000+ Raw Tuples',
      status: 'Status: Unstructured & Noisy'
    },
    {
      id: 'analysis',
      step: '02',
      title: 'Exploratory & Statistical Analysis',
      subtitle: 'Feature engineering, trend modeling & algorithmic computation',
      desc: 'Executing statistical profiling, RFM segmentation formulas, regression modeling, and correlation matrices to isolate key performance indicators and patterns.',
      tools: ['Python', 'Excel Advanced', 'Statistical Profiling', 'RFM Modeling', 'Data Structures'],
      visualType: 'analysis',
      metric: 'Variance Identified: 94.8% Correlation',
      status: 'Status: Feature Clustered & Normalized'
    },
    {
      id: 'insight',
      step: '03',
      title: 'Visual Insights & Dashboard Synthesis',
      subtitle: 'Translating complex analytical matrices into intuitive visual narratives',
      desc: 'Crafting responsive Power BI dashboards, interactive charts, and high-fidelity visuals that reveal customer behavior cohorts, outliers, and emerging patterns at a glance.',
      tools: ['Power BI', 'Interactive Dashboards', 'Data Storytelling', 'DAX Expressions', 'Excel Visuals'],
      visualType: 'insight',
      metric: 'Cohorts Isolated: 4 Core Segments',
      status: 'Status: Actionable Visualization Live'
    },
    {
      id: 'decision',
      step: '04',
      title: 'Data-Driven Decision Architecture',
      subtitle: 'Guiding strategic interventions and resource allocation',
      desc: 'Formulating targeted marketing plays, prioritizing high-value customer retention, and automating decision pathways using empirical data points instead of intuition.',
      tools: ['UiPath Automation', 'Strategic Targeting', 'Scenario Analysis', 'KPI Prioritization'],
      visualType: 'decision',
      metric: 'Optimization Vectors: 3 Strategic Pillars',
      status: 'Status: Policy Validated'
    },
    {
      id: 'impact',
      step: '05',
      title: 'Real-World Value & Sustainable Impact',
      subtitle: 'Tangible business growth, optimized workflows and problem resolution',
      desc: 'Delivering verified outcomes: increased customer lifetime value, automated operational workflows, immersive educational immersion, and lasting digital solutions.',
      tools: ['Measurable Outcomes', 'SDG Alignment', 'User Retention', 'Continuous Feedback Loop'],
      visualType: 'impact',
      metric: 'Tangible Lift: +38% Retention & High ROI',
      status: 'Status: Mission Accomplished'
    }
  ];

  let currentStageIndex = 0;
  let autoPlayInterval = null;

  function initPipeline() {
    const nodes = document.querySelectorAll('.pipeline-step-node');
    if (!nodes.length) return;

    nodes.forEach((node, idx) => {
      node.addEventListener('click', () => {
        setStage(idx);
        resetAutoPlay();
      });
    });

    // Auto-advance every 6 seconds if not manually interrupted
    startAutoPlay();
    renderStage(0);
  }

  function setStage(index) {
    currentStageIndex = index;
    const nodes = document.querySelectorAll('.pipeline-step-node');
    nodes.forEach((node, idx) => {
      if (idx === index) {
        node.classList.add('active');
      } else {
        node.classList.remove('active');
      }
    });

    renderStage(index);
  }

  function renderStage(index) {
    const data = pipelineData[index];
    const infoContainer = document.getElementById('pipelineInfoContent');
    const visualContainer = document.getElementById('pipelineVisualArea');

    if (!infoContainer || !visualContainer) return;

    // Render Info
    infoContainer.innerHTML = `
      <div style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--cyan-primary); margin-bottom: 0.4rem;">
        STAGE ${data.step} // ${data.subtitle}
      </div>
      <h4>${data.title}</h4>
      <p>${data.desc}</p>
      <div class="stage-tools-list">
        ${data.tools.map(tool => `<span class="stage-tool-badge">${tool}</span>`).join('')}
      </div>
    `;

    // Render Dynamic Interactive Visual
    renderVisualGraphic(visualContainer, data);
  }

  function renderVisualGraphic(container, data) {
    let innerHTML = '';

    if (data.visualType === 'raw') {
      innerHTML = `
        <div style="font-family: var(--font-mono); font-size: 0.75rem; color: #64748b; line-height: 1.6;">
          <div style="color: var(--cyan-primary); margin-bottom: 8px;">// INCOMING DATA STREAM [STREAM_ID: 0x9AF8]</div>
          <div>0x01: { user_id: 1042, recency: 4, freq: 28, mon: 1450.00 } -> PARSED</div>
          <div>0x02: { user_id: 1043, recency: 128, freq: 1, mon: 35.50 } -> NOISY</div>
          <div>0x03: { user_id: 1044, recency: 12, freq: 14, mon: 890.20 } -> PARSED</div>
          <div>0x04: { user_id: 1045, recency: 2, freq: 45, mon: 3200.00 } -> VIP</div>
        </div>
        <div style="margin-top: 12px; display: flex; justify-content: space-between; border-top: 1px dashed rgba(255,255,255,0.1); padding-top: 8px; font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-cyan);">
          <span>${data.metric}</span>
          <span style="color: #f59e0b;">${data.status}</span>
        </div>
      `;
    } else if (data.visualType === 'analysis') {
      innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <div style="display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 0.75rem; color: #cbd5e1;">
            <span>Recency Weighting (R)</span>
            <span style="color: var(--cyan-primary);">Score: 4.8/5</span>
          </div>
          <div style="height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
            <div style="width: 88%; height: 100%; background: var(--grad-cyan-indigo);"></div>
          </div>

          <div style="display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 0.75rem; color: #cbd5e1; margin-top: 4px;">
            <span>Frequency Distribution (F)</span>
            <span style="color: var(--cyan-primary);">Score: 4.2/5</span>
          </div>
          <div style="height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
            <div style="width: 76%; height: 100%; background: var(--grad-cyan-indigo);"></div>
          </div>

          <div style="display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 0.75rem; color: #cbd5e1; margin-top: 4px;">
            <span>Monetary Value Clustering (M)</span>
            <span style="color: var(--cyan-primary);">Score: 4.9/5</span>
          </div>
          <div style="height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
            <div style="width: 92%; height: 100%; background: var(--grad-cyan-indigo);"></div>
          </div>
        </div>
        <div style="margin-top: 10px; display: flex; justify-content: space-between; border-top: 1px dashed rgba(255,255,255,0.1); padding-top: 8px; font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-cyan);">
          <span>${data.metric}</span>
          <span style="color: var(--emerald-accent);">${data.status}</span>
        </div>
      `;
    } else if (data.visualType === 'insight') {
      innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
          <div style="background: rgba(0, 242, 254, 0.06); border: 1px solid rgba(0,242,254,0.2); padding: 8px; border-radius: 6px;">
            <div style="font-family: var(--font-mono); font-size: 0.68rem; color: var(--cyan-primary);">TOP SEGMENT</div>
            <div style="font-weight: 700; font-size: 1rem; color: #fff;">Champions (28%)</div>
            <div style="font-size: 0.72rem; color: #94a3b8;">High Frequency + Recent</div>
          </div>
          <div style="background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99,102,241,0.3); padding: 8px; border-radius: 6px;">
            <div style="font-family: var(--font-mono); font-size: 0.68rem; color: #a5b4fc;">AT RISK</div>
            <div style="font-weight: 700; font-size: 1rem; color: #fff;">Need Attention (14%)</div>
            <div style="font-size: 0.72rem; color: #94a3b8;">High Spend, Low Recency</div>
          </div>
        </div>
        <div style="margin-top: 12px; display: flex; justify-content: space-between; border-top: 1px dashed rgba(255,255,255,0.1); padding-top: 8px; font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-cyan);">
          <span>${data.metric}</span>
          <span style="color: var(--emerald-accent);">${data.status}</span>
        </div>
      `;
    } else if (data.visualType === 'decision') {
      innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 8px; font-family: var(--font-mono); font-size: 0.75rem;">
          <div style="display: flex; align-items: center; gap: 8px; color: #e2e8f0;">
            <span style="color: var(--emerald-accent);">[ACT-1]</span> Priority Loyalty Campaign deployed to Champions cohort
          </div>
          <div style="display: flex; align-items: center; gap: 8px; color: #e2e8f0;">
            <span style="color: #f59e0b;">[ACT-2]</span> Win-back automated workflow initiated for At-Risk customers
          </div>
          <div style="display: flex; align-items: center; gap: 8px; color: #e2e8f0;">
            <span style="color: var(--cyan-primary);">[ACT-3]</span> Upsell channel enabled for Potential Loyalists
          </div>
        </div>
        <div style="margin-top: 12px; display: flex; justify-content: space-between; border-top: 1px dashed rgba(255,255,255,0.1); padding-top: 8px; font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-cyan);">
          <span>${data.metric}</span>
          <span style="color: var(--emerald-accent);">${data.status}</span>
        </div>
      `;
    } else {
      innerHTML = `
        <div style="text-align: center; padding: 10px 0;">
          <div style="font-size: 2rem; font-weight: 900; background: var(--grad-cyan-indigo); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 4px;">
            +42.5%
          </div>
          <div style="font-size: 0.82rem; color: #cbd5e1; font-weight: 600;">Overall Retention & Decision Velocity</div>
          <div style="font-family: var(--font-mono); font-size: 0.72rem; color: #94a3b8; margin-top: 4px;">
            Data Transformation Pipeline Complete & Operational
          </div>
        </div>
        <div style="margin-top: 8px; display: flex; justify-content: space-between; border-top: 1px dashed rgba(255,255,255,0.1); padding-top: 8px; font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-cyan);">
          <span>${data.metric}</span>
          <span style="color: var(--emerald-accent);">${data.status}</span>
        </div>
      `;
    }

    container.innerHTML = innerHTML;
  }

  function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
      currentStageIndex = (currentStageIndex + 1) % pipelineData.length;
      setStage(currentStageIndex);
    }, 5500);
  }

  function resetAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
    startAutoPlay();
  }

  document.addEventListener('DOMContentLoaded', initPipeline);
})();
