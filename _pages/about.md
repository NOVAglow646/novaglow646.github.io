---
layout: academic-home
permalink: /
title: "Qixun Wang (王启迅)"
author_profile: false
classes: wide
coda_url: https://github.com/FrankYang-17/Coda
redirect_from:
  - /about/
  - /about.html
---

{% assign publications = site.data.selected_publications %}
{% assign davinci = publications.papers | where: "id", "coda-davinci" | first %}
<section id="about">
  <h1><strong>Qixun</strong> Wang <span lang="zh">王启迅</span></h1>

  <div class="academic-profile">
    <img src="/images/wqx5.jpg" alt="Portrait of Qixun Wang">
  </div>

  <div class="academic-intro">
    <p>
      I am a fourth-year Ph.D. student in the School of Intelligence Science and Technology at
      <strong>Peking University</strong>.
    </p>

    <p>
      My current research focuses on advancing the core capabilities of <strong>multimodal large language
      models (MLLMs)</strong> and their downstream applications. I am particularly interested in post-training
      methods that strengthen perception and reasoning, including reasoning in latent space
      (<a href="https://arxiv.org/abs/2511.21395">Monet</a>,
      <a href="https://arxiv.org/pdf/2605.19342">SLVR</a>,
      <a href="https://arxiv.org/pdf/2612.07173">FMLR</a>) and reasoning with visual tools
      (<a href="https://arxiv.org/pdf/2607.28595">Beacon</a>). I also apply MLLMs to audio-video
      captioning and understanding (<a href="https://arxiv.org/pdf/2611.04916">Kling-MLLM</a>,
      <a href="https://arxiv.org/pdf/2611.03602">Reviso</a>, <a href="https://arxiv.org/pdf/2607.28509">RefCaptioner</a>)
      and to detecting AI-generated videos
      (<a href="https://arxiv.org/pdf/2605.18984">Artifact-Bench</a>, <a href="https://arxiv.org/pdf/2610.30866">Verus-Insight</a>).
    </p>

    <p>
      At <strong>Kling AI</strong>, I currently work on code-driven multimodal generation and content creation.
      I have been deeply involved in <a href="{{ page.coda_url }}">Coda</a> (Code-Driven Video Generation Artist),
      where we are developing a new paradigm for video generation. In <a href="{{ davinci.url }}">Coda-DaVinci</a>,
      for example, we use code to build and animate 3D scenes that guide a video generation model.
    </p>

    <p>
      Previously, I focused on <strong>out-of-distribution (OOD) generalization</strong>, conducting theoretical
      analysis and designing algorithms for visual recognition
      (<a href="https://arxiv.org/pdf/2210.06807">MAT &amp; LDAT</a>), graph tasks
      (<a href="https://arxiv.org/pdf/2411.02847">CIA-LRA</a>), and in-context learning in large language
      models (<a href="https://openreview.net/pdf?id=INe4otjryz">ICL-OOD</a>). This background continues
      to inform my efforts to develop more robust and generalizable methods for MLLMs.
    </p>

    <div class="academic-social" aria-label="Contact links">
      <a href="mailto:qixun.wang@pku.edu.cn" title="Email" aria-label="Email">
        <i class="fas fa-envelope" aria-hidden="true"></i>
      </a>
      <a href="https://scholar.google.com/citations?user=a_dDoucAAAAJ&amp;hl=en" title="Google Scholar" aria-label="Google Scholar">
        <i class="ai ai-google-scholar" aria-hidden="true"></i>
      </a>
      <a href="https://github.com/NOVAglow646" title="GitHub" aria-label="GitHub">
        <i class="fab fa-github" aria-hidden="true"></i>
      </a>
    </div>
  </div>
</section>

<section id="news">
  <h2>News</h2>
  <div class="news-scroll">
    <table class="news-table">
      <tbody>
        <tr>
          <th scope="row">December, 2026</th>
          <td>
            Two papers (<a href="https://arxiv.org/pdf/2612.07173">latent visual reasoning</a> &amp;
            <a href="https://arxiv.org/pdf/2610.30866">AI video detection</a>) were accepted to ICLR 2027.
          </td>
        </tr>
        <tr>
          <th scope="row">November, 2026</th>
          <td>
            Our paper <a href="{{ davinci.url }}">{{ davinci.title | escape }}</a> appeared on arXiv
            and was featured on WeChat by <a href="{{ davinci.jiqizhixin | escape }}" lang="zh">机器之心</a>.
          </td>
        </tr>
        <tr>
          <th scope="row">November, 2026</th>
          <td>
            We released the <a href="{{ page.coda_url }}">Coda</a> repository on GitHub.
          </td>
        </tr>
        <tr>
          <th scope="row">November, 2026</th>
          <td>
            Our technical report, <a href="https://arxiv.org/pdf/2611.04916">Behind Video Generation: Observations and Insights on Multimodal Understanding from Kling</a>, was released on arXiv.
          </td>
        </tr>
        <tr>
          <th scope="row">July, 2026</th>
          <td>
            One paper, <a href="https://arxiv.org/pdf/2607.28595">Beacon</a>, on improving reasoning-mode adaptiveness and achieving genuine tool-induced performance gains in agentic visual reasoning, was released on arXiv.
          </td>
        </tr>
        <tr>
          <th scope="row">May, 2026</th>
          <td>
            A paper entitled <a href="https://arxiv.org/pdf/2605.18984">Artifact-Bench</a>, which evaluates MLLMs for AI-generated video detection, was released on arXiv.
          </td>
        </tr>
        <tr>
          <th scope="row">May, 2026</th>
          <td>
            Our paper <a href="https://arxiv.org/pdf/2605.19342">Semantic-Enriched Latent Visual Reasoning</a>
            was accepted to ICML 2026.
          </td>
        </tr>
        <tr>
          <th scope="row">March, 2026</th>
          <td>I joined the Kling Team at Kuaishou Technology as a research intern.</td>
        </tr>
        <tr>
          <th scope="row">February, 2026</th>
          <td>
            Two papers were accepted to CVPR 2026, covering reasoning in latent visual space and a
            benchmark for unified multimodal models.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<section id="publications" aria-labelledby="publications-title">
  <div class="publications-heading">
    <h2 id="publications-title">Selected Publications</h2>
    <a href="https://scholar.google.com/citations?user=a_dDoucAAAAJ&amp;hl=en">
      Google Scholar<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 18 18 6M7 6h11v11"></path></svg>
    </a>
  </div>

  <div class="publication-filters" role="group" aria-label="Filter by research area" hidden>
    <button type="button" data-filter="all" aria-pressed="true">All <span>{{ publications.papers.size }}</span></button>
    {% for topic in publications.topics %}
      {% assign count = publications.papers | where: "topic", topic[0] | size %}
      <button type="button" data-filter="{{ topic[0] }}" aria-pressed="false">{{ topic[1] }} <span>{{ count }}</span></button>
    {% endfor %}
  </div>

  <ol class="publications-list">
    {% assign first_preprint = publications.papers | where: "preprint", true | first %}
    {% for paper in publications.papers %}
      <li class="publication-item" data-topic="{{ paper.topic }}"{% if paper == first_preprint %} id="preprints"{% endif %}>
        <a class="publication-thumbnail" href="{{ paper.url | default: paper.pdf | escape }}" aria-label="Read {{ paper.title | escape }}">
          <img src="{{ paper.image | prepend: '/images/publications/' | relative_url }}" alt="{{ paper.alt | escape }}"
               width="{{ paper.width }}" height="{{ paper.height }}" loading="lazy" decoding="async">
        </a>
        <div class="publication-body">
          <div class="publication-badges">
            <span class="publication-badge{% if paper.preprint %} preprint{% endif %}">{{ paper.venue }}</span>
            {% if paper.distinction %}
              <span class="publication-badge {{ paper.distinction | slugify }}">{{ paper.distinction }}</span>
            {% endif %}
            <span class="publication-topic">{{ publications.topics[paper.topic] }}</span>
          </div>
          <h3 class="publication-title"><a href="{{ paper.pdf | escape }}">{{ paper.title | escape }}</a></h3>
          <div class="publication-authors">{{ paper.authors }}</div>
          <div class="publication-links">
            <a href="{{ paper.pdf | escape }}">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-7-7Z M13 2v7h7M8 13h8m-8 4h6"></path></svg>
              PDF
            </a>
            {% if paper.code %}
              <a href="{{ paper.code | escape }}">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6.5 6.5-5 5.5 5 5.5M17.5 6.5l5 5.5-5 5.5M14 3 10 21"></path></svg>
                Code
              </a>
            {% endif %}
            {% if paper.jiqizhixin %}
              <a href="{{ paper.jiqizhixin | escape }}" lang="zh">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 21h14a2 2 0 0 0 2-2V7h-4M5 21a2 2 0 0 1-2-2V3h14v16a2 2 0 0 0 2 2M7 8h6M7 12h6M7 16h4"></path></svg>
                机器之心
              </a>
            {% endif %}
            {% if paper.highlights %}
              <button type="button" aria-expanded="false" aria-controls="highlights-{{ forloop.index }}" hidden>
                Highlights <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 9 7 7 7-7"></path></svg>
              </button>
            {% endif %}
          </div>
          {% if paper.highlights %}
            <ul class="publication-highlights" id="highlights-{{ forloop.index }}">
              {% for highlight in paper.highlights %}
                <li>{{ highlight | escape }}</li>
              {% endfor %}
            </ul>
          {% endif %}
        </div>
      </li>
    {% endfor %}
  </ol>
</section>

<section id="experiences">
  <h2>Experience</h2>
  <ul class="compact-list">
    <li>
      <strong>Kling Team, Kuaishou Technology</strong> — Research Intern
      (March 2026–present)<br>
      Working on multimodal agents.
    </li>
  </ul>
</section>

<section id="education">
  <h2>Education</h2>
  <ul class="compact-list">
    <li>
      Ph.D. Candidate in Machine Learning and Computer Vision, School of Intelligence Science and
      Technology, <strong>Peking University</strong> (2023–present)
    </li>
    <li>
      B.S. in Intelligence Science and Technology, EECS, <strong>Peking University</strong> (2019–2023)
    </li>
  </ul>
</section>

<section id="awards">
  <h2>Awards</h2>
  <ul class="compact-list">
    <li>The Third-Class Scholarship of Peking University (2025)</li>
    <li>Merit Student at Peking University (2025)</li>
    <li>Outstanding Graduate of Peking University (2023)</li>
    <li>Yanchuang Capital Scholarship, Top 6% (2022)</li>
    <li>Merit Student at Peking University, Top 6% (2022)</li>
    <li>Academic Innovation Award at Peking University, Top 1% (2022)</li>
    <li>Award for Academic Excellence (2021)</li>
  </ul>
</section>
