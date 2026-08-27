/**
 * ILAKKIA R — PROJECT INTERACTIVE SIMULATORS
 * 1. 3D Space Orbit & Telemetry Canvas (AR/VR Space Platform)
 * 2. RFM Customer Segmentation Matrix (Analytics Project)
 */

document.addEventListener('DOMContentLoaded', () => {
  initSpaceCanvas();
  initRfmWidget();
});

/* ==========================================================================
   1. AR/VR SPACE ORBIT SIMULATION CANVAS
   ========================================================================== */
function initSpaceCanvas() {
  const canvas = document.getElementById('spaceOrbitCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let rotationAngle = 0;
  let rotSpeed = 0.015;
  let scanActive = true;
  let scanLineY = 0;

  // Starfield background points
  let stars = [];
  const STAR_COUNT = 45;

  function resize() {
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
    initStars();
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.8 + 0.2
      });
    }
  }

  window.addEventListener('resize', resize);
  resize();

  // Control buttons
  const speedBtn = document.getElementById('toggleOrbitSpeed');
  const scanBtn = document.getElementById('toggleScanMode');

  if (speedBtn) {
    speedBtn.addEventListener('click', () => {
      rotSpeed = rotSpeed === 0.015 ? 0.04 : 0.015;
      speedBtn.textContent = rotSpeed === 0.04 ? 'Speed: Fast' : 'Speed: Normal';
    });
  }

  if (scanBtn) {
    scanBtn.addEventListener('click', () => {
      scanActive = !scanActive;
      scanBtn.textContent = scanActive ? 'Scan: Active' : 'Scan: Off';
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;
    const planetRadius = Math.min(width, height) * 0.22;

    // Draw Stars
    ctx.save();
    stars.forEach(s => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
      ctx.fill();
    });
    ctx.restore();

    // Orbital Ellipse 1
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, planetRadius * 1.9, planetRadius * 0.7, Math.PI / 6, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.35)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Orbital Ellipse 2
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, planetRadius * 2.3, planetRadius * 0.9, -Math.PI / 4, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.3)';
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Central Planet Body
    ctx.save();
    const planetGrad = ctx.createRadialGradient(
      centerX - planetRadius * 0.3,
      centerY - planetRadius * 0.3,
      planetRadius * 0.1,
      centerX,
      centerY,
      planetRadius
    );
    planetGrad.addColorStop(0, '#00f2fe');
    planetGrad.addColorStop(0.5, '#4f46e5');
    planetGrad.addColorStop(1, '#070b19');

    ctx.beginPath();
    ctx.arc(centerX, centerY, planetRadius, 0, Math.PI * 2);
    ctx.fillStyle = planetGrad;
    ctx.shadowBlur = 30;
    ctx.shadowColor = 'rgba(0, 242, 254, 0.5)';
    ctx.fill();

    // Planet Grid Lines (3D wireframe feel)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;

    for (let angle = 0; angle < Math.PI; angle += Math.PI / 4) {
      ctx.beginPath();
      const currentA = angle + rotationAngle;
      ctx.ellipse(centerX, centerY, planetRadius * Math.cos(currentA), planetRadius, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Satellite 1 on Orbit 1
    const sat1Angle = rotationAngle * 1.5;
    const sat1X = centerX + Math.cos(sat1Angle) * (planetRadius * 1.9) * Math.cos(Math.PI / 6) - Math.sin(sat1Angle) * (planetRadius * 0.7) * Math.sin(Math.PI / 6);
    const sat1Y = centerY + Math.cos(sat1Angle) * (planetRadius * 1.9) * Math.sin(Math.PI / 6) + Math.sin(sat1Angle) * (planetRadius * 0.7) * Math.cos(Math.PI / 6);

    ctx.save();
    ctx.beginPath();
    ctx.arc(sat1X, sat1Y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#00f2fe';
    ctx.shadowBlur = 12;
    ctx.shadowColor = '#00f2fe';
    ctx.fill();

    // Satellite Tag
    ctx.font = '10px "JetBrains Mono"';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText('NODE_ALPHA', sat1X + 8, sat1Y + 3);
    ctx.restore();

    // Scanning Line Effect
    if (scanActive) {
      scanLineY = (scanLineY + 1.5) % height;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, scanLineY);
      ctx.lineTo(width, scanLineY);
      ctx.strokeStyle = 'rgba(0, 242, 254, 0.25)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    rotationAngle += rotSpeed;
    requestAnimationFrame(draw);
  }

  draw();
}

/* ==========================================================================
   2. RFM CUSTOMER SEGMENTATION INTERACTIVE WIDGET
   ========================================================================== */
function initRfmWidget() {
  const segmentData = {
    all: {
      name: 'All Cohorts Overview',
      count: '5,000 Customers',
      avgSpend: '$485.50',
      frequency: '3.8 Orders/yr',
      recency: '38 Days avg',
      strategy: 'Holistic portfolio optimization across 4 distinct customer clusters.'
    },
    champions: {
      name: 'Champions (R: 5, F: 5, M: 5)',
      count: '1,400 Customers (28%)',
      avgSpend: '$1,240.00',
      frequency: '8.4 Orders/yr',
      recency: '8 Days avg',
      strategy: 'Reward high loyalty with early access to new releases & dedicated ambassador status.'
    },
    loyal: {
      name: 'Loyal Customers (R: 4, F: 4, M: 4)',
      count: '1,600 Customers (32%)',
      avgSpend: '$620.00',
      frequency: '5.2 Orders/yr',
      recency: '22 Days avg',
      strategy: 'Upsell higher value packages and recommend personalized complementary services.'
    },
    atrisk: {
      name: 'At Risk (R: 1-2, F: 4, M: 4)',
      count: '700 Customers (14%)',
      avgSpend: '$780.00',
      frequency: '4.6 Orders/yr',
      recency: '115 Days avg',
      strategy: 'Send targeted win-back email sequences, reactivation discounts, and feedback surveys.'
    },
    potential: {
      name: 'Potential Loyalists (R: 4, F: 2, M: 2)',
      count: '1,300 Customers (26%)',
      avgSpend: '$310.00',
      frequency: '2.1 Orders/yr',
      recency: '15 Days avg',
      strategy: 'Offer membership perks and onboarding incentives to increase purchase cadence.'
    }
  };

  const tabs = document.querySelectorAll('.rfm-tab-btn');
  const clusterCards = document.querySelectorAll('.rfm-cluster-card');
  const metricBar = document.getElementById('rfmMetricBar');

  if (!tabs.length || !metricBar) return;

  function updateDisplay(key) {
    const data = segmentData[key] || segmentData.all;

    metricBar.innerHTML = `
      <div><strong>${data.name}</strong></div>
      <div>Count: <span style="color: var(--cyan-primary);">${data.count}</span> | Avg Spend: <span style="color: var(--emerald-accent);">${data.avgSpend}</span></div>
    `;

    // Highlight active card
    clusterCards.forEach(c => {
      if (c.dataset.segment === key) {
        c.classList.add('active');
      } else {
        c.classList.remove('active');
      }
    });

    // Highlight active tab
    tabs.forEach(t => {
      if (t.dataset.segment === key) {
        t.classList.add('active');
      } else {
        t.classList.remove('active');
      }
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      updateDisplay(tab.dataset.segment);
    });
  });

  clusterCards.forEach(card => {
    card.addEventListener('click', () => {
      updateDisplay(card.dataset.segment);
    });
  });

  // Default to all
  updateDisplay('all');
}
