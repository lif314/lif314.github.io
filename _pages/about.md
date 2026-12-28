---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

<div class="intro-card" markdown="1">
<div class="intro-kicker">PHYSICAL AI &nbsp;&middot;&nbsp; EMBODIED PERCEPTION &nbsp;&middot;&nbsp; ROBOT LEARNING</div>
<div class="intro-title">Building multimodal intelligence for robots in the physical world.</div>

<!-- PhD -->
I am a fourth-year PhD student in Computer Science and Technology at [Tongji University](https://en.tongji.edu.cn/p/#/). I work in the [MAP-Group](https://cslinzhang.github.io/home/), advised by Prof. [Lin Zhang](https://scholar.google.com/citations?user=8VOk_S4AAAAJ&hl=en) and Prof. [Ying Shen](https://scholar.google.com/citations?user=A0N_mS0AAAAJ&hl=en). I earned my bachelor's degree in Software Engineering from Tongji in 2023.

<!-- research interest -->
My research in <strong>Physical AI</strong> investigates how robots can <strong>represent</strong>, <strong>perceive</strong>, and <strong>act in</strong> the physical world. I develop continuous representations of visual, auditory, and tactile signals and study how robots integrate these signals to understand the geometry and semantics of 3D scenes. For language-guided manipulation, I investigate how robots can ground human intent in the physical properties of objects, from identifying functional parts to predicting contact points and interaction poses.

<div class="research-tags" aria-label="Research interests">
  <span>Multimodal Representation</span>
  <span>Embodied Perception</span>
  <span>Embodied Manipulation</span>
</div>

<div class="availability"><span class="availability-dot"></span><strong>Open to research internships and collaborations.</strong></div>

<div class="intro-actions">
  <a class="intro-button" href="https://scholar.google.com/citations?user=V-ugTYUAAAAJ&hl=en">Google Scholar</a>
  <a class="intro-button" href="https://github.com/lif314">GitHub</a>
</div>
</div>

<section class="technical-expertise" aria-labelledby="expertise-title">
  <h2 class="section-eyebrow" id="expertise-title">Technical Expertise</h2>
  <dl>
    <div>
      <dt>MLLM Post-Training</dt>
      <dd class="research-tags">
        <span>Qwen2.5-VL</span>
        <span>SFT</span>
        <span>LoRA</span>
        <span>PyTorch</span>
      </dd>
    </div>
    <div>
      <dt>Reinforcement Learning</dt>
      <dd class="research-tags">
        <span>GRPO</span>
        <span>GSPO</span>
        <span>Reward Design</span>
      </dd>
    </div>
    <div>
      <dt>3D Spatial Perception</dt>
      <dd class="research-tags">
        <span>Semantic SLAM</span>
        <span>3D Reconstruction</span>
        <span>6-DoF Pose Estimation</span>
      </dd>
    </div>
    <div>
      <dt>Robotics &amp; Hardware</dt>
      <dd class="research-tags">
        <span>Franka FR3</span>
        <span>Unitree G1</span>
        <span>Tactile Sensing</span>
        <span>Sensor Integration</span>
      </dd>
    </div>
  </dl>
</section>

<section class="research-trajectory" aria-labelledby="research-trajectory-title">
  <div class="section-heading">
    <span class="section-eyebrow">RESEARCH TRAJECTORY</span>
    <h1 id="research-trajectory-title">From representation to physical interaction</h1>
    <p>My work follows a progressive path from modeling multimodal signals, to understanding embodied environments, to producing interaction-ready predictions for robots.</p>
  </div>

  <div class="trajectory-grid">
    <article class="trajectory-card trajectory-card--representation">
      <div class="trajectory-index">01</div>
      <div class="trajectory-icon" aria-hidden="true">R</div>
      <h2>Multimodal Representation</h2>
      <p>Efficient, continuous, and high-fidelity representations of images, audio, features, and 3D scenes.</p>
      <div class="trajectory-projects">INR-Bench &middot; SmartSplat &middot; Neural Amplitude Fields &middot; RaysUp</div>
    </article>

    <article class="trajectory-card trajectory-card--perception">
      <div class="trajectory-index">02</div>
      <div class="trajectory-icon" aria-hidden="true">P</div>
      <h2>Embodied Perception</h2>
      <p>Multimodal scene understanding, semantic mapping, localization, and robust perception in complex environments.</p>
      <div class="trajectory-projects">GS3LAM &middot; ENMuS3 &middot; RaysUp</div>
    </article>

    <article class="trajectory-card trajectory-card--action">
      <div class="trajectory-index">03</div>
      <div class="trajectory-icon" aria-hidden="true">A</div>
      <h2>Embodied Manipulation</h2>
      <p>Grounding language into affordances, contact points, and interaction poses for language-guided manipulation.</p>
      <div class="trajectory-projects">RealVLG-R1 &middot; UniRAP</div>
    </article>
  </div>
</section>

# News
<div id="news-container">
<ul>
<li><em>2026.12</em>: &nbsp;<a href="/projects/lifelongtouch/">LifelongTouch</a> was accepted to ICLR 2027.</li>
<li><em>2026.09</em>: &nbsp;<a href="/projects/unirap/">UniRAP</a> was accepted to NeurIPS 2026.</li>
<li><em>2026.06</em>: &nbsp;Invited to serve on the Program Committee for AAAI 2027.</li>
<li><em>2026.06</em>: &nbsp;<a href="/projects/raysup/">RaysUp</a> was accepted to ECCV 2026.</li>
<li><em>2026.03</em>: &nbsp;Invited to serve as a reviewer for NeurIPS 2026.</li>
<li><em>2026.02</em>: &nbsp;Invited to serve as a reviewer for ECCV 2026.</li>
<li><em>2026.02</em>: &nbsp;<a href="/projects/realvlg_r1/">RealVLG-R1</a> was accepted to CVPR 2026.</li>
<li><em>2025.11</em>: &nbsp;<a href="https://smartsplat.github.io/SmartSplat-Website/">SmartSplat</a> was accepted to AAAI 2026.</li>
<li><em>2024.12</em>: &nbsp;<a href="/projects/neaf/">Neural Amplitude Fields</a> was accepted to AAAI 2025.</li>
<li><em>2024.12</em>: &nbsp;<a href="https://ojs.aaai.org/index.php/AAAI/article/view/33608">ENMuS3</a> was accepted to AAAI 2025.</li>
<li><em>2024.07</em>: &nbsp;<a href="/projects/gs3lam/">GS3LAM</a> was accepted to ACM MM 2024.</li>
</ul>
<span id="news-toggle" role="button" tabindex="0" aria-expanded="false" onclick="toggleNews()">Show all news ↓</span>
</div>

<style>
:root {
  --about-accent: #2457a7;
  --about-accent-dark: #173f7a;
  --about-ink: #172033;
  --about-muted: #64748b;
  --about-line: #e2e8f0;
  --about-surface: #f8fafc;
}

.intro-card {
  position: relative;
  overflow: hidden;
  margin: 0 0 2.4rem;
  padding: 1.8rem 2rem;
  border: 1px solid #dbe7f5;
  border-radius: 18px;
  background:
    radial-gradient(circle at 100% 0, rgba(36, 87, 167, 0.13), transparent 34%),
    linear-gradient(135deg, #ffffff 0%, #f7faff 100%);
  box-shadow: 0 12px 32px rgba(30, 64, 110, 0.08);
}
.intro-card p {
  margin: 0.7rem 0;
  color: #344056;
  font-size: 1rem;
  line-height: 1.72;
}
.intro-kicker {
  margin-bottom: 0.55rem;
  color: var(--about-accent);
  font-size: 0.73rem;
  font-weight: 700;
  letter-spacing: 0.09em;
}
.intro-title {
  max-width: 760px;
  margin-bottom: 1rem;
  color: var(--about-ink);
  font-size: clamp(1.4rem, 3vw, 2rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.025em;
}
.research-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.1rem 0;
}
.research-tags span {
  padding: 0.35rem 0.7rem;
  border: 1px solid #d7e3f4;
  border-radius: 999px;
  color: var(--about-accent-dark);
  background: #f3f7fd;
  font-size: 0.82rem;
  font-weight: 600;
}
.availability {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin-top: 1rem;
  color: #166534;
  font-size: 0.9rem;
}
.availability-dot {
  width: 0.58rem;
  height: 0.58rem;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.14);
}
.intro-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 1.15rem;
}
.intro-button {
  display: inline-flex;
  align-items: center;
  min-height: 2.35rem;
  padding: 0.48rem 0.85rem;
  border: 1px solid #cdd9e9;
  border-radius: 8px;
  color: var(--about-accent-dark) !important;
  background: #fff;
  font-size: 0.86rem;
  font-weight: 600;
  text-decoration: none !important;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}
.intro-button:hover {
  border-color: #91add2;
  box-shadow: 0 5px 14px rgba(36, 87, 167, 0.12);
  transform: translateY(-1px);
}
.intro-button--primary {
  border-color: var(--about-accent);
  color: #fff !important;
  background: var(--about-accent);
}

.technical-expertise {
  margin-bottom: 2.4rem;
}
.technical-expertise .section-eyebrow {
  margin: 0 0 0.8rem;
  text-transform: uppercase;
}
.technical-expertise dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.6rem;
  margin: 0;
}
.technical-expertise dt {
  padding-top: 0.7rem;
  border-top: 1px solid var(--about-line);
  color: var(--about-ink);
  font-weight: 700;
}
.technical-expertise dd {
  margin: 0.45rem 0 0;
  gap: 0.35rem;
}
.technical-expertise dd span {
  padding: 0.2rem 0.55rem;
  font-size: 0.78rem;
}

.research-trajectory {
  margin: 2.7rem 0 3rem;
}
.section-heading {
  max-width: 760px;
  margin-bottom: 1.25rem;
}
.section-eyebrow {
  display: block;
  margin-bottom: 0.35rem;
  color: var(--about-accent);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.11em;
}
.section-heading h1 {
  margin: 0 0 0.45rem;
  color: var(--about-ink);
  font-size: clamp(1.45rem, 3vw, 1.9rem);
  line-height: 1.25;
  letter-spacing: -0.025em;
}
.section-heading p {
  margin: 0;
  color: var(--about-muted);
  line-height: 1.65;
}
.trajectory-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}
.trajectory-card {
  position: relative;
  min-width: 0;
  padding: 1.25rem;
  border: 1px solid var(--about-line);
  border-top: 4px solid var(--thread-color);
  border-radius: 14px;
  background: linear-gradient(145deg, #fff 35%, var(--thread-tint) 100%);
  box-shadow: 0 7px 22px rgba(30, 41, 59, 0.05);
}
.trajectory-card:not(:last-child)::after {
  position: absolute;
  z-index: 2;
  top: 2.05rem;
  right: -1.42rem;
  width: 1.75rem;
  color: #94a3b8;
  background: #fff;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.35rem;
  text-align: center;
  content: "→";
}
.trajectory-card--representation {
  --thread-color: #2563a8;
  --thread-tint: #f1f7ff;
}
.trajectory-card--perception {
  --thread-color: #0f766e;
  --thread-tint: #effcf9;
}
.trajectory-card--action {
  --thread-color: #9a5b13;
  --thread-tint: #fff8eb;
}
.trajectory-index {
  position: absolute;
  top: 1.15rem;
  right: 1.15rem;
  color: var(--thread-color);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  opacity: 0.65;
}
.trajectory-icon {
  display: grid;
  width: 2.2rem;
  height: 2.2rem;
  margin-bottom: 0.85rem;
  border-radius: 9px;
  color: #fff;
  background: var(--thread-color);
  font-size: 0.78rem;
  font-weight: 800;
  place-items: center;
}
.trajectory-card h2 {
  margin: 0 0 0.5rem;
  color: var(--about-ink);
  font-size: 1.02rem;
  line-height: 1.35;
}
.trajectory-card p {
  margin: 0 0 0.85rem;
  color: #526078;
  font-size: 0.86rem;
  line-height: 1.6;
}
.trajectory-projects {
  padding-top: 0.75rem;
  border-top: 1px solid rgba(100, 116, 139, 0.17);
  color: var(--thread-color);
  font-size: 0.73rem;
  font-weight: 700;
  line-height: 1.5;
}

.page__content > h1 {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin: 2.7rem 0 1.2rem;
  padding-bottom: 0.65rem;
  border-bottom: 1px solid var(--about-line);
  color: var(--about-ink);
  font-size: 1.55rem;
  letter-spacing: -0.02em;
}

#news-container {
  padding: 0.35rem 1.1rem;
  border: 1px solid var(--about-line);
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 7px 24px rgba(30, 41, 59, 0.05);
}
#news-container ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
#news-container li {
  position: relative;
  margin: 0;
  padding: 0.78rem 0 0.78rem 7.1rem;
  border-bottom: 1px solid #eef2f7;
  color: #3c485d;
  line-height: 1.55;
}
#news-container li:last-child {
  border-bottom: 0;
}
#news-container li::before {
  position: absolute;
  top: 1.16rem;
  left: 6.15rem;
  width: 0.42rem;
  height: 0.42rem;
  border-radius: 50%;
  background: var(--about-accent);
  box-shadow: 0 0 0 4px rgba(36, 87, 167, 0.1);
  content: "";
}
#news-container li em {
  position: absolute;
  left: 0;
  color: var(--about-accent-dark);
  font-style: normal;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
#news-container ul li:nth-child(n+7) {
  display: none;
}
#news-container.expanded ul li:nth-child(n+7) {
  display: list-item;
}
#news-toggle {
  display: inline-flex;
  margin: 0.65rem 0 0.85rem;
  padding: 0.35rem 0.65rem;
  border-radius: 7px;
  color: #224b8d;
  background: #f1f5fb;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
}
#news-toggle:hover {
  text-decoration: underline;
}
#news-toggle:focus-visible,
.abstract-toggle:focus-visible,
.bibtex-toggle:focus-visible,
.contribution-toggle:focus-visible {
  outline: 3px solid rgba(36, 87, 167, 0.2);
  outline-offset: 2px;
}
.abstract-toggle, .bibtex-toggle , .contribution-toggle {
  display: inline-flex;
  align-items: center;
  margin: 0.15rem 0.18rem 0.15rem 0;
  padding: 0.25rem 0.5rem;
  border: 1px solid #d5dfed;
  border-radius: 6px;
  color: var(--about-accent-dark);
  background: #f8fafc;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}
.abstract-toggle:hover, .bibtex-toggle:hover , .contribution-toggle:hover {
  border-color: #9cb4d4;
  background: #f1f5fb;
}
.abstract-content, .bibtex-content, .contribution-content {
  display: none;
  position: static;
  width: 100%;
  max-width: none;
  margin-top: 0.75rem;
  padding: 0.85rem 1rem;
  border: 1px solid #dfe7f1;
  border-left: 3px solid var(--about-accent);
  border-radius: 0 8px 8px 0;
  color: #475569;
  background: var(--about-surface);
  box-shadow: none;
  font-size: 0.86em;
  line-height: 1.65;
}
.bibtex-content {
  font-family: monospace;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.abstract-content.show, .bibtex-content.show , .contribution-content.show {
  display: block;
}
.paper-box-text {
  position: relative;
}
.paper-box-text a {
  text-decoration: none;
}
.paper-box-text a:hover {
  text-decoration: underline;
}

.paper-box {
  display: grid !important;
  grid-template-columns: minmax(210px, 34%) minmax(0, 1fr);
  gap: 1.5rem;
  align-items: center;
  margin-bottom: 1.1rem;
  padding: 1.25rem !important;
  border: 1px solid var(--about-line) !important;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 7px 22px rgba(30, 41, 59, 0.05);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}
.paper-box[id] {
  scroll-margin-top: 6rem;
}
.paper-box:hover {
  border-color: #c8d6e8 !important;
  box-shadow: 0 13px 30px rgba(30, 64, 110, 0.09);
  transform: translateY(-2px);
}
.paper-box .paper-box-image {
  width: 100% !important;
  min-width: 0 !important;
  max-width: none !important;
  order: initial !important;
}
.paper-box .paper-box-image > div {
  position: relative;
  width: 100%;
}
.paper-box-image .badge {
  pointer-events: none;
}
.paper-box-image a {
  display: block;
  cursor: zoom-in;
  border-radius: 9px;
}
.paper-box-image a:focus-visible {
  outline: 3px solid var(--about-accent);
  outline-offset: 3px;
}
.paper-box .paper-box-image img {
  height: auto;
  display: block;
  width: 100%;
  max-width: none !important;
  aspect-ratio: 5 / 3;
  border: 1px solid #e5eaf1;
  border-radius: 9px;
  background: #f8fafc;
  box-shadow: none !important;
  object-fit: contain;
}
.paper-box .paper-box-text {
  min-width: 0;
  max-width: none !important;
  padding-left: 0 !important;
  order: initial !important;
}
.paper-box-text > p {
  margin: 0.55rem 0;
  line-height: 1.55;
}
.paper-box-text > p:first-child {
  margin-top: 0;
  font-size: 1.03rem;
  line-height: 1.4;
}
.paper-box-text > p:first-child a {
  color: var(--about-ink);
}
.research-domain {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin: 0.7rem 0 0.6rem;
}
.domain-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.23rem 0.52rem;
  border: 1px solid currentColor;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 750;
  line-height: 1.2;
  letter-spacing: 0.025em;
}
.domain-pill--representation {
  color: #2563a8;
  background: #f1f7ff;
}
.domain-pill--perception {
  color: #0f766e;
  background: #effcf9;
}
.domain-pill--action {
  color: #9a5b13;
  background: #fff8eb;
}
.publications-note {
  margin: -0.45rem 0 1.35rem;
  color: var(--about-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}
.badge {
  z-index: 2;
  margin: 0.65rem 0 0 0.65rem !important;
  padding: 0.3rem 0.62rem !important;
  border-radius: 6px;
  background: var(--about-accent) !important;
  box-shadow: 0 3px 9px rgba(23, 63, 122, 0.22);
  font-size: 0.72rem !important;
  font-weight: 700;
  letter-spacing: 0.02em;
}

@media (max-width: 700px) {
  .intro-card {
    padding: 1.3rem 1.15rem;
    border-radius: 14px;
  }
  .intro-title {
    font-size: 1.45rem;
  }
  #news-container li {
    padding: 0.8rem 0 0.8rem 0.95rem;
  }
  #news-container li::before {
    top: 1.05rem;
    left: 0;
  }
  #news-container li em {
    position: static;
    display: block;
    margin-bottom: 0.15rem;
  }
  .paper-box {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 1rem !important;
  }
  .technical-expertise dl,
  .trajectory-grid {
    grid-template-columns: 1fr;
  }
  .trajectory-card:not(:last-child)::after {
    top: auto;
    right: 50%;
    bottom: -1.42rem;
    transform: translateX(50%) rotate(90deg);
  }
  .paper-box .paper-box-image {
    max-width: 460px !important;
  }
}

img.mfp-img[src$="aaai26_smartsplat.gif"] {
  width: min(90vw, 1280px);
  object-fit: contain;
}

@media (prefers-reduced-motion: reduce) {
  .paper-box,
  .intro-button {
    transition: none;
  }
}
</style>

<script>
function toggleNews() {
  var container = document.getElementById('news-container');
  var toggle = document.getElementById('news-toggle');
  if (container.classList.contains('expanded')) {
    container.classList.remove('expanded');
    toggle.textContent = 'Show all news ↓';
    toggle.setAttribute('aria-expanded', 'false');
  } else {
    container.classList.add('expanded');
    toggle.textContent = 'Show less ↑';
    toggle.setAttribute('aria-expanded', 'true');
  }
}

function toggleAbstract(element) {
  var content = element.parentElement.querySelector('.abstract-content');
  if (content) {
    content.classList.toggle('show');
    element.setAttribute('aria-expanded', content.classList.contains('show'));
  }
}

function toggleContribution(element) {
  var content = element.parentElement.querySelector('.contribution-content');
  if (content) {
    content.classList.toggle('show');
    element.setAttribute('aria-expanded', content.classList.contains('show'));
  }
}

function toggleBibtex(element) {
  var content = element.parentElement.querySelector('.bibtex-content');
  if (content) {
    content.classList.toggle('show');
    element.setAttribute('aria-expanded', content.classList.contains('show'));
  }
}

document.addEventListener('DOMContentLoaded', function () {
  var controls = document.querySelectorAll('#news-toggle, .abstract-toggle, .bibtex-toggle, .contribution-toggle');
  controls.forEach(function (control) {
    control.setAttribute('role', 'button');
    control.setAttribute('tabindex', '0');
    if (!control.hasAttribute('aria-expanded')) {
      control.setAttribute('aria-expanded', 'false');
    }
    control.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        control.click();
      }
    });
  });
});
</script>

# Publications
<p class="publications-note">Select any image to enlarge it. Use the arrow keys to browse the gallery.</p>

<!-- 9 -->
<div class='paper-box' id="lifelongtouch"><div class='paper-box-image'><div><div class="badge">ICLR 2027</div><a href="images/lifelongtouch_teaser.png" aria-label="Enlarge LifelongTouch figure"><img src="images/lifelongtouch_teaser.png" alt="LifelongTouch — Tactile sensors under changes in lighting, stains and wear" width="500" height="300"></a></div></div>
<div class='paper-box-text' markdown="1">

[**LifelongTouch: Lifecycle-Invariant Tactile Representation**](https://openreview.net/pdf?id=cAafuwRHAN)

**Linfei Li**, Lin Zhang, Zhong Wang, Tianjun Zhang, Ying Shen

<div class="research-domain"><span class="domain-pill domain-pill--representation">Tactile Representation</span><span class="domain-pill domain-pill--perception">Embodied Perception</span></div>

LifelongTouch compares each touch image with a no-contact reference from the same sensor to recover contact geometry as the sensor ages.

[[webpage]](/projects/lifelongtouch/)
[[code]](https://github.com/lif314/LifelongTouch)
[[PDF]](https://openreview.net/pdf?id=cAafuwRHAN)
[[bibtex]](/projects/lifelongtouch/#bibtex)
<span class="abstract-toggle" onclick="toggleAbstract(this)">[abstract]</span>
<span class="abstract-content">
Vision-based tactile sensors (VBTSs) provide rich contact information, yet their observations are susceptible to variations across sensors and state changes during long-term use. Existing tactile representation learning methods primarily focus on cross-sensor generalization, typically treating each sensor as a static domain and thus struggling with evolving sensor states during long-term deployment. To address this limitation, we propose <strong>LifelongTouch</strong>, a lifecycle-invariant tactile representation learning framework for generalization across sensors and lifecycle states. LifelongTouch jointly models contact observations and no-contact references under the current sensor state, and combines <em>reference-conditioned physical canonicalization</em>, <em>physical geometry supervision</em>, and <em>sensor-state physical alignment</em> to learn consistent physical representations across sensors and lifecycle states. Furthermore, we develop a lifecycle-aligned tactile simulation engine that provides cross-sensor, cross-state tactile observations with geometric supervision for representation learning. Experiments on object classification, contact pose estimation, force distribution estimation, and surface reconstruction demonstrate that LifelongTouch generalizes robustly to unseen sensors and lifecycle states, providing an effective approach toward reliable lifelong tactile perception.
</span>

<small>Data coming soon</small>

</div>
</div>

<!-- 8 -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">NeurIPS 2026</div><a href="images/UniRAP_NeurIPS_2026_framework.png" aria-label="Enlarge UniRAP figure"><img src="images/UniRAP_NeurIPS_2026_framework.png" alt="UniRAP — Part segmentation and interaction pose prediction" width="500" height="300"></a></div></div>
<div class='paper-box-text' markdown="1">

[**UniRAP: Towards Unified Part-level Physical Affordance Reasoning and Actionable Perception**](https://arxiv.org/abs/2610.29768)

**Linfei Li**, Ruining Hu, Lin Zhang, Zhong Wang, Fengyi Zhang, Ying Shen, Binqiang Wang, Xin Zhang

<div class="research-domain"><span class="domain-pill domain-pill--action">Embodied Manipulation</span><span class="domain-pill domain-pill--perception">Embodied Perception</span></div>

UniRAP uses a language instruction to identify which part of an object to interact with and predict the pose for that interaction.

[[webpage]](/projects/unirap/)
[[code]](https://github.com/lif314/UniRAP)
[[weights]](https://huggingface.co/3David14/UniRAP/tree/main)
[[arXiv]](https://arxiv.org/abs/2610.29768)
<span class="abstract-toggle" onclick="toggleAbstract(this)">[abstract]</span>
<span class="bibtex-toggle" onclick="toggleBibtex(this)">[bibtex]</span>
<span class="abstract-content">
Vision-language perception has achieved impressive progress in aligning natural language with visual observations, yet grounding high-level semantics into part-level physical interaction remains challenging. To address this gap, we propose UniRAP, a unified model for inferring part-level physical affordances and mapping language instructions to actionable geometric representations. UniRAP formulates this problem as a conditional multimodal generation task, integrating visual inputs, textual instructions, and optional prompts into a shared spatiotemporal representation space through a unified interface token mechanism. To predict executable contact geometry, we introduce a Unified Affordance Decoder (UAD), which jointly performs object detection, part-level affordance segmentation, and 4-DoF interaction pose estimation by leveraging intermediate segmentation features. In addition, we propose a curriculum-based transfer training strategy that progressively adapts the model from general visual parsing to interaction-aware perception, improving data efficiency under limited textual annotations. Experiments show that UniRAP achieves state-of-the-art performance on referring expression segmentation, affordance grounding, and interaction pose estimation, while maintaining strong spatiotemporal consistency in dynamic video scenarios. These results demonstrate the effectiveness of UniRAP as a unified perception framework for language-guided physical manipulation.
</span>
<span class="bibtex-content">
@inproceedings{li2026unirap,
  title     = {UniRAP: Towards Unified Part-level Physical Affordance Reasoning and Actionable Perception},
  author    = {Li, Linfei and Hu, Ruining and Zhang, Lin and Wang, Zhong and Zhang, Fengyi and Shen, Ying and Wang, Binqiang and Zhang, Xin},
  booktitle = {Advances in Neural Information Processing Systems},
  year      = {2026},
  url       = {https://arxiv.org/abs/2610.29768}
}
</span>

</div>
</div>



<!-- 7 -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ECCV 2026</div><a href="images/raysup_eccv2026.png" aria-label="Enlarge RaysUp figure"><img src="images/raysup_eccv2026.png" alt="RaysUp — Ray-guided feature upsampling" width="500" height="300"></a></div></div>
<div class='paper-box-text' markdown="1">

[**RaysUp: Ultra-light Universal Feature Upsampling via Geometry-Aware Ray Representation**](https://arxiv.org/abs/2606.22749)

Yuchuan Ding, **Linfei Li** (co-first author), Lin Zhang, Ying Shen

<div class="research-domain"><span class="domain-pill domain-pill--representation">Multimodal Representation</span><span class="domain-pill domain-pill--perception">Embodied Perception</span></div>

RaysUp uses camera ray geometry to reconstruct high-resolution feature maps from coarse vision model outputs.

[[webpage]](https://lif314.github.io/projects/raysup/)
[[code]](https://github.com/MAP-RaysUp/RaysUp)
[[arXiv]](https://arxiv.org/abs/2606.22749)
<span class="abstract-toggle" onclick="toggleAbstract(this)">[abstract]</span>
<span class="bibtex-toggle" onclick="toggleBibtex(this)">[bibtex]</span>
<span class="contribution-toggle" onclick="toggleContribution(this)">[contribution]</span>
<span class="abstract-content">
Pre-trained Vision Foundation Models (VFMs) have become central to modern computer vision due to their powerful semantic representations and strong generalization ability. However, their patchified or pooled outputs are inherently low-resolution, limiting their effectiveness in tasks requiring fine-grained, pixel-level reasoning. Existing feature upsampling approaches either degrade semantic fidelity or rely on VFM-specific retraining and heavy architectures, hindering efficiency and scalability. To address these challenges, we propose RaysUp, an ultra-lightweight, task-agnostic, and VFM-agnostic feature upsampling framework that reconstructs high-resolution feature maps at arbitrary resolutions. Unlike conventional 2D interpolation or attention-based schemes, RaysUp lifts feature reconstruction into a geometry-aware ray domain. Specifically, we introduce a Spatially Decoupled Guidance Encoder for direction-aware guidance encoding, an Any-Resolution Cross-Attention mechanism for resolution-flexible reconstruction, and a novel Ray Positional Encoding (RayPE) that injects implicit 3D geometric priors via 6D Plücker ray coordinates. Finally, A Geometry-Aware Neighborhood Attention module further ensures content-adaptive bilateral aggregation while preserving geometric consistency. Extensive experiments across diverse dense prediction tasks demonstrate that RaysUp achieves state-of-the-art performance while using only 16% of the parameters of AnyUp and delivering approximately 7 times faster inference. These results highlight a substantially improved accuracy–efficiency trade-off and establish RaysUp as a practical and scalable solution for universal feature upsampling.
</span>
<span class="bibtex-content">
@article{li2026raysup,
  title={RaysUp: Ultra-light Universal Feature Upsampling via Geometry-Aware Ray Representation},
  author={Ding, Yuchuan and Li, Linfei and Zhang, Lin and Shen, Ying},
  journal={ECCV},
  year={2026}
}
</span>
<span class="contribution-content">
As a co-first author, I proposed the core scientific question of this study and established the overall research framework and technical roadmap. I completed the writing of the manuscript and the conceptualization and creation of all figures, and led the formulation of the response strategy and the writing of the full rebuttal during the peer review stage.
</span>

</div>
</div>

<!-- 6 -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CVPR 2026</div><a href="images/cvpr26_realvlg_r1.png" aria-label="Enlarge RealVLG-R1 figure"><img src="images/cvpr26_realvlg_r1.png" alt="RealVLG-R1 — Language-guided object localization and grasp prediction" width="500" height="300"></a></div></div>
<div class='paper-box-text' markdown="1">

[**RealVLG-R1: A Large-Scale Real-World Visual-Language Grounding Benchmark for Robotic Perception and Manipulation**](https://arxiv.org/abs/2603.14880)

**Linfei Li**, Lin Zhang, Ying Shen

<div class="research-domain"><span class="domain-pill domain-pill--action">Embodied Manipulation</span><span class="domain-pill domain-pill--perception">Embodied Perception</span></div>

RealVLG-R1 learns from real-world grasp examples to locate an object described in words and predict where and how to grasp it.

[[webpage]](https://lif314.github.io/projects/realvlg_r1)
[[code]](https://github.com/lif314/RealVLG-R1)
[[arXiv]](https://arxiv.org/abs/2603.14880)
<span class="abstract-toggle" onclick="toggleAbstract(this)">[abstract]</span>
<span class="bibtex-toggle" onclick="toggleBibtex(this)">[bibtex]</span>
<span class="abstract-content">
Visual-language grounding aims to establish semantic correspondences between natural language and visual entities, enabling models to accurately identify and localize target objects based on textual instructions. Existing VLG approaches focus on coarse-grained, object-level localization, while traditional robotic grasping methods rely predominantly on geometric cues and lack language guidance, which limits their applicability in language-driven manipulation scenarios. To address these limitations, we propose the RealVLG framework, which integrates the RealVLG-11B dataset and the RealVLG-R1 model to unify real-world visual-language grounding and grasping tasks. RealVLG-11B dataset provides multi-granularity annotations including bounding boxes, segmentation masks, grasp poses, contact points, and human-verified fine-grained language descriptions, covering approximately 165,000 images, over 800 object instances, 1.3 million segmentation, detection, and language annotations, and roughly 11 billion grasping examples. Building on this dataset, RealVLG-R1 employs Reinforcement Fine-tuning on pretrained large-scale vision-language models to predict bounding boxes, segmentation masks, grasp poses, and contact points in a unified manner given natural language instructions. Experimental results demonstrate that RealVLG supports zero-shot perception and manipulation in real-world unseen environments, establishing a unified semantic-visual multimodal benchmark that provides a comprehensive data and evaluation platform for language-driven robotic perception and grasping policy learning.
</span>
<span class="bibtex-content">
@article{li2026realvlg,
  title={RealVLG-R1: A Large-Scale Real-World Visual-Language Grounding Benchmark for Robotic Perception and Manipulation},
  author={Li, Linfei and Zhang, Lin and Shen, Ying},
  journal={arXiv preprint arXiv:2603.14880},
  year={2026}
}
</span>

</div>
</div>

<!-- 5 -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Preprint</div><a href="images/arxiv25_inrbench.png" aria-label="Enlarge INR-Bench figure"><img src="images/arxiv25_inrbench.png" alt="INR-Bench — Benchmark of implicit neural representations" width="500" height="300"></a></div></div>
<div class='paper-box-text' markdown="1">

[**INR-Bench: A Unified Benchmark for Implicit Neural Representations in Multi-Domain Regression and Reconstruction**](https://arxiv.org/abs/2510.10188)

**Linfei Li**, Fengyi Zhang, Zhong Wang, Lin Zhang, Ying Shen

<div class="research-domain"><span class="domain-pill domain-pill--representation">Multimodal Representation</span></div>

INR-Bench compares 78 neural network variants across nine tasks to test how well they represent and reconstruct different types of signals.

[[code]](https://github.com/lif314/INR-Bench)
[[arXiv]](https://arxiv.org/abs/2510.10188)
<span class="abstract-toggle" onclick="toggleAbstract(this)">[abstract]</span>
<span class="bibtex-toggle" onclick="toggleBibtex(this)">[bibtex]</span>
<span class="abstract-content">
Implicit Neural Representations (INRs) have gained success in various signal processing tasks due to their advantages of continuity and infinite resolution. However, the factors influencing their effectiveness and limitations remain underexplored. To better understand these factors, we leverage insights from Neural Tangent Kernel (NTK) theory to analyze how model architectures (classic MLP and emerging KAN), positional encoding, and nonlinear primitives affect the response to signals of varying frequencies. Building on this analysis, we introduce INR-Bench, the first comprehensive benchmark specifically designed for multimodal INR tasks. It includes 56 variants of Coordinate-MLP models (featuring 4 types of positional encoding and 14 activation functions) and 22 Coordinate-KAN models with distinct basis functions, evaluated across 9 implicit multimodal tasks. These tasks cover both forward and inverse problems, offering a robust platform to highlight the strengths and limitations of different neural models, thereby establishing a solid foundation for future research. 
</span>
<span class="bibtex-content">
@article{li2025inr,
  title={INR-Bench: A Unified Benchmark for Implicit Neural Representations in Multi-Domain Regression and Reconstruction},
  author={Li, Linfei and Zhang, Fengyi and Wang, Zhong and Zhang, Lin and Shen, Ying},
  journal={arXiv preprint arXiv:2510.10188},
  year={2025}
}
</span>

</div>
</div>


<!-- 4 -->
<div class="paper-box">
<div class="paper-box-image">
  <div>
    <div class="badge">AAAI 2026</div>
    <a href="images/aaai26_smartsplat.gif" aria-label="Enlarge SmartSplat animation">
      <img src="images/aaai26_smartsplat.gif" alt="Reconstruction quality and time for 3DGS, GaussianImage and SmartSplat over successive iterations" width="800" height="213">
    </a>
  </div>
</div>
<div class='paper-box-text' markdown="1">

[**SmartSplat: Feature-Smart Gaussians for Scalable Compression of Ultra-High-Resolution Images**](https://ojs.aaai.org/index.php/AAAI/article/view/37558)

**Linfei Li**, Lin Zhang, Zhong Wang, Ying Shen

<div class="research-domain"><span class="domain-pill domain-pill--representation">Multimodal Representation</span></div>

SmartSplat uses image gradients and color variation to place 2D Gaussians where they best preserve detail in compressed ultra-high-resolution images.

[[webpage]](https://smartsplat.github.io/SmartSplat-Website/)
[[code]](https://github.com/lif314/SmartSplat)
[[arXiv]](https://arxiv.org/abs/2512.20377)
<span class="abstract-toggle" onclick="toggleAbstract(this)">[abstract]</span>
<span class="bibtex-toggle" onclick="toggleBibtex(this)">[bibtex]</span>
<span class="abstract-content">
Recent advances in generative AI have accelerated the production of ultra-high-resolution visual content. However, traditional image formats face significant limitations in efficient compression and real-time decoding, which restricts their applicability on end-user devices. Inspired by 3D Gaussian Splatting, 2D Gaussian image models have achieved notable progress in enhancing image representation efficiency and quality. Nevertheless, existing methods struggle to balance compression ratios and reconstruction fidelity in ultra-high-resolution scenarios. To address these challenges, we propose SmartSplat, a highly adaptive and feature-aware GS-based image compression framework that effectively supports arbitrary image resolutions and compression ratios. By leveraging image-aware features such as gradients and color variances, SmartSplat introduces a Gradient-Color Guided Variational Sampling strategy alongside an Exclusion-based Uniform Sampling scheme, significantly improving the non-overlapping coverage of Gaussian primitives in pixel space. Additionally, a Scale-Adaptive Gaussian Color Sampling method is proposed to enhance the initialization of Gaussian color attributes across scales. Through joint optimization of spatial layout, scale, and color initialization, SmartSplat can efficiently capture both local structures and global textures of images using a limited number of Gaussians, achieving superior reconstruction quality under high compression ratios. Extensive experiments on DIV8K and a newly created 16K dataset demonstrate that SmartSplat significantly outperforms state-of-the-art methods at comparable compression ratios and surpasses their compression limits, exhibiting strong scalability and practical applicability. This framework can effectively alleviate the storage and transmission burdens of ultra-high-resolution images, providing a robust foundation for future high-efficiency visual content processing.
</span>
<span class="bibtex-content">
@article{Li2026smartsplat,
  title        = {SmartSplat: Feature-Smart Gaussians for Scalable Compression of Ultra-High-Resolution Images},
  volume       = {40},
  number       = {8},
  journal      = {Proceedings of the AAAI Conference on Artificial Intelligence},
  author       = {Li, Linfei and Zhang, Lin and Wang, Zhong and Shen, Ying},
  year         = {2026},
  pages        = {6315-6323}
}
</span>

</div>
</div>


<!-- 3 -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">AAAI 2025</div><a href="images/aaai2025_nerf.png" aria-label="Enlarge Neural Amplitude Fields figure"><img src="images/aaai2025_nerf.png" alt="Neural Amplitude Fields — Audio waveform representation with Fourier-ASR" width="500" height="300"></a></div></div>
<div class='paper-box-text' markdown="1">

[**Representing Sounds as Neural Amplitude Fields: A Benchmark of Coordinate-MLPs and a Fourier Kolmogorov-Arnold Framework**](https://ojs.aaai.org/index.php/AAAI/article/view/34624)

**Linfei Li**, Lin Zhang, Zhong Wang, Fengyi Zhang, Zelin Li, Ying Shen

<div class="research-domain"><span class="domain-pill domain-pill--representation">Multimodal Representation</span></div>

Fourier-ASR learns a continuous audio waveform from time coordinates using Fourier functions and a training strategy that adapts to signal frequency.

[[webpage]](https://lif314.github.io/projects/neaf/)
[[code]](https://github.com/lif314/Fourier-ASR)
[[arXiv]](https://arxiv.org/abs/2601.06406)
<span class="abstract-toggle" onclick="toggleAbstract(this)">[abstract]</span>
<span class="bibtex-toggle" onclick="toggleBibtex(this)">[bibtex]</span>
<span class="abstract-content">
Although Coordinate-MLP-based implicit neural representations have excelled in representing radiance fields, 3D shapes, and images, their application to audio signals remains underexplored. To fill this gap, we investigate existing implicit neural representations, from which we extract 3 types of positional encoding and 16 commonly used activation functions. Through combinatorial design, we establish the first benchmark for Coordinate-MLPs in audio signal representations. Our benchmark reveals that Coordinate-MLPs require complex hyperparameter tuning and frequency-dependent initialization, limiting their robustness. To address these issues, we propose Fourier-ASR, a novel framework based on the Fourier series theorem and the Kolmogorov-Arnold representation theorem. Fourier-ASR introduces Fourier Kolmogorov-Arnold Networks (Fourier-KAN), which leverage periodicity and strong nonlinearity to represent audio signals, eliminating the need for additional positional encoding. Furthermore, a Frequency-adaptive Learning Strategy (FaLS) is proposed to enhance the convergence of Fourier-KAN by capturing high-frequency components and preventing overfitting of low-frequency signals. Extensive experiments conducted on natural speech and music datasets reveal that: (1) well-designed positional encoding and activation functions in Coordinate-MLPs can effectively improve audio representation quality; and (2) Fourier-ASR can robustly represent complex audio signals without extensive hyperparameter tuning. Looking ahead, the continuity and infinite resolution of implicit audio representations make our research highly promising for tasks such as audio compression, synthesis, and generation.
</span>
<span class="bibtex-content">
@article{Li2025nerf,
   title={Representing Sounds as Neural Amplitude Fields: A Benchmark of Coordinate-MLPs and a Fourier Kolmogorov-Arnold Framework},
   volume={39},
   number={23},
   journal={Proceedings of the AAAI Conference on Artificial Intelligence},
   author={Li, Linfei and Zhang, Lin and Wang, Zhong and Zhang, Fengyi and Li, Zelin and Shen, Ying},
   year={2025},
   pages={24458–24466}
}
</span>

</div>
</div>


<!-- 2 -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">AAAI 2025</div><a href="images/aaai2025_audio_nav.png" aria-label="Enlarge ENMuS3 figure"><img src="images/aaai2025_audio_nav.png" alt="ENMuS3 — Navigation among multiple sound sources" width="500" height="300"></a></div></div>
<div class='paper-box-text' markdown="1">

[**Towards Audio-Visual Navigation in Noisy Environments: A Large-Scale Benchmark Dataset and an Architecture Considering Multiple Sound-Sources**](https://ojs.aaai.org/index.php/AAAI/article/view/33608)

Zhanbo Shi, Lin Zhang, **Linfei Li**, Ying Shen

<div class="research-domain"><span class="domain-pill domain-pill--perception">Embodied Perception</span></div>

ENMuS3 combines sound cues with visual memory to help a robot navigate toward a target sound while other sources compete for attention.

[[code]](https://github.com/ZhanboShiAI/ENMuS)
[[pdf]](https://ojs.aaai.org/index.php/AAAI/article/view/33608)
[[appendix]](https://github.com/ZhanboShiAI/ENMuS/blob/main/Appendix.pdf)
<span class="abstract-toggle" onclick="toggleAbstract(this)">[abstract]</span>
<span class="bibtex-toggle" onclick="toggleBibtex(this)">[bibtex]</span>
<span class="abstract-content">
Audio-visual navigation has received considerable attention in recent years. However, the majority of related investigations have focused on single sound-source scenarios. Studies in this field for multiple sound-source scenarios remain underexplored due to the limitations of two aspects. First, the existing audio-visual navigation dataset only has limited audio samples, making it difficult to simulate diverse multiple sound-source environments. Second, existing navigation frameworks are mainly designed for single sound-source scenarios, thus their performance is severely reduced in multiple sound-source scenarios. In this work, we make an attempt to fill in these two research gaps to some extent. First, we establish a large-scale BEnchmark Dataset for Audio-Vsual Navigation, namely BeDAViN. This dataset consists of 2,258 audio samples with a total duration of 10.8 hours, which is more than 33 times longer than the existing audio dataset employed in the audio-visual navigation task. Second, we propose a new Embodied Navigation framework for MUltiple Sound-Sources Scenarios called ENMuS3. There are mainly two essential components in ENMuS3, the sound event descriptor and the multi-scale scene memory transformer. The former component equips the agent with the ability to extract spatial and semantic features of the target sound-source among multiple sound-sources, while the latter provides the ability to track the target object effectively in noisy environments. Experimental results on our BeDAViN show that ENMuS3 strongly outperforms its counterparts with a significant improvement in success rates across diverse scenarios.
</span>
<span class="bibtex-content">
@article{Shi_Zhang_Li_Shen_2025,
  title        = {Towards Audio-Visual Navigation in Noisy Environments: A Large-Scale Benchmark Dataset and an Architecture Considering Multiple Sound-Sources},
  volume       = {39},
  number       = {14},
  journal      = {Proceedings of the AAAI Conference on Artificial Intelligence},
  author       = {Shi, Zhanbo and Zhang, Lin and Li, Linfei and Shen, Ying},
  year         = {2025},
  pages        = {14673-14680}
}
</span>

</div>
</div>

<!-- 1 -->
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ACM MM 2024</div><a href="images/mm2024_gs3lam.png" aria-label="Enlarge GS3LAM figure"><img src="images/mm2024_gs3lam.png" alt="GS3LAM — Camera tracking and 3D semantic mapping" width="500" height="300"></a></div></div>
<div class='paper-box-text' markdown="1">

[**GS3LAM: Gaussian Semantic Splatting SLAM**](https://dl.acm.org/doi/abs/10.1145/3664647.3680739)

**Linfei Li**, Lin Zhang, Zhong Wang, Ying Shen

<div class="research-domain"><span class="domain-pill domain-pill--representation">Multimodal Representation</span><span class="domain-pill domain-pill--perception">Embodied Perception</span></div>

GS3LAM tracks camera motion and builds a 3D map of labeled objects from color and depth images using Gaussian splatting.

[[webpage]](https://lif314.github.io/projects/gs3lam/)
[[pdf]](https://dl.acm.org/doi/abs/10.1145/3664647.3680739)
[[arXiv]](https://arxiv.org/abs/2603.27781)
[[code]](https://github.com/lif314/GS3LAM)
<span class="abstract-toggle" onclick="toggleAbstract(this)">[abstract]</span>
<span class="bibtex-toggle" onclick="toggleBibtex(this)">[bibtex]</span>
<span class="abstract-content">
Recently, the multi-modal fusion of RGB, depth, and semantics has shown great potential in the domain of dense Simultaneous Localization and Mapping (SLAM), as known as dense semantic SLAM. Yet a prerequisite for generating consistent and continuous semantic maps is the availability of dense, efficient, and scalable scene representations. To date, existing semantic SLAM systems based on explicit scene representations (points/meshes/surfels) are limited by their resolutions and inabilities to predict unknown areas, thus failing to generate dense maps. Contrarily, a few implicit scene representations (Neural Radiance Fields) to deal with these problems rely on time-consuming ray tracing-based volume rendering technique, which cannot meet the real-time rendering requirements of SLAM. Fortunately, the Gaussian Splatting scene representation has recently emerged, which inherits the efficiency and scalability of point/surfel representations while smoothly represents geometric structures in a continuous manner, showing promise in addressing the aforementioned challenges. To this end, we propose GS3LAM, a Gaussian Semantic Splatting SLAM framework, which takes multimodal data as input and can render consistent, continuous dense semantic maps in real-time. To fuse multimodal data, GS3LAM models the scene as a Semantic Gaussian Field (SG-Field), and jointly optimizes camera poses and the field by establishing error constraints between observed and predicted data. Furthermore, a Depth-adaptive Scale Regularization (DSR) scheme is proposed to tackle the problem of misalignment between scale-invariant Gaussians and geometric surfaces within the SG-Field. To mitigate the forgetting phenomenon, we propose an effective Random Sampling-based Keyframe Mapping (RSKM) strategy, which exhibits notable superiority over local covisibility optimization strategies commonly utilized in 3DGS-based SLAM systems. Extensive experiments conducted on the benchmark datasets reveal that compared with state-of-the-art competitors, GS3 LAM demonstrates increased tracking robustness, superior real-time rendering quality, and enhanced semantic reconstruction precision.
</span>
<span class="bibtex-content">
@inproceedings{li2024gs3lam,
      author = {Li, Linfei and Zhang, Lin and Wang, Zhong and Shen, Ying},
      title = {GS3LAM: Gaussian Semantic Splatting SLAM},
      year = {2024},
      booktitle = {Proceedings of the 32nd ACM International Conference on Multimedia},
      pages = {3019–3027},
      numpages = {9},
}
</span>

</div>
</div>


# Education
- *2023.09 - 2029.03 (expected)*, PhD, Computer Science and Technology, Tongji University.
- *2019.09 - 2023.07*, Undergraduate, Software Engineering, Tongji University.

# Honors and Awards
- *2025.12*, Tongji University Outstanding Doctoral Student Scholarship 
- *2025.11*, Tongji University Outstanding Doctoral Student
- *2023.08*, Outstanding Graduate of Tongji University
- *2023.07*, Outstanding Undergraduate Thesis of Tongji University

# Academic Services
- Reviewer: CVPR 2026, ECCV 2026, NeurIPS 2026, ICML 2025,  AAAI 2025/2026/2027, MM 2025

<!-- # 🤝 Project Experience
- Changchun City Science and Technology Tackling and Open Competition Program "Development of In-Vehicle High-Precision Augmented Reality (AR) Navigation Software Based on Multi-Sensor Fusion Technology" (24JB), 2025.01–2025.12, Changchun Municipal Bureau of Science and Technology. -->
