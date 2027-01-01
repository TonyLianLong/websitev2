---
layout: default
title: "Long (Tony) Lian's Personal Website"
---

<header id="about">
    <div class="identity">
        <h1>Long (Tony) Lian</h1>
        <div class="role">Member of Technical Staff at <a href="https://thinkingmachines.ai/">Thinking Machines Lab</a></div>
    </div>
    <img class="portrait" src="{{ '/assets/profile.jpg' | relative_url }}" alt="Long (Tony) Lian">
    <div class="intro">
        {% capture bio %}{% include bio.md %}{% endcapture %}
        {{ bio | markdownify }}
        <details>
            <summary>Education and past research</summary>
            {% capture background %}{% include background.md %}{% endcapture %}
            {{ background | markdownify }}
        </details>
        <div class="social-links">
            <a href="mailto:longlian@berkeley.edu"><i class="fas fa-envelope"></i> Email</a>
            <a href="https://scholar.google.com/citations?user=eOLxyqUAAAAJ"><i class="fas fa-graduation-cap"></i> Google Scholar</a>
            <a href="https://twitter.com/LongTonyLian"><i class="fab fa-twitter"></i> Twitter</a>
            <a href="https://www.linkedin.com/in/longlian"><i class="fab fa-linkedin"></i> LinkedIn</a>
            <a href="https://github.com/TonyLianLong"><i class="fab fa-github"></i> GitHub</a>
        </div>
    </div>
</header>

<section id="publications">
    <div class="section-heading">
        <h2>Publications</h2>
        <div id="filters" role="group" aria-label="Filter publications" hidden>
            <button type="button" data-filter="selected" aria-pressed="true">Selected</button>
            <button type="button" data-filter="all" aria-pressed="false">All</button>
        </div>
    </div>
    <small>* Equal contribution</small>
    {% assign papers = site.publications | sort: "date" %}
    {% for publication in papers reversed %}
        {% include publication_item.html %}
    {% endfor %}
</section>

<section id="projects">
    <h2 class="section-heading">Side Projects</h2>
    <div class="projects-list">
        <div class="project-item">
            <h3 class="project-title">Stable Diffusion XL Demo WebUI</h3>
            <p>A gradio-based WebUI that allows playing around with <a href="https://arxiv.org/abs/2307.01952">SDXL</a> locally and on Colab for free.</p>
            <div class="publication-links">
                <a href="https://github.com/TonyLianLong/stable-diffusion-xl-demo"><i class="fas fa-code"></i> Code</a>
                <a target="_blank" href="https://colab.research.google.com/github/TonyLianLong/stable-diffusion-xl-demo/blob/main/Stable_Diffusion_XL_Demo.ipynb"><i class="fas fa-play-circle"></i> Demo</a>
            </div>
        </div>
        <div class="project-item">
            <h3 class="project-title">AnimeGAN.js</h3>
            <p>An implementation of AnimeGAN, which converts photos to anime style online, with <a href="https://github.com/tensorflow/tfjs">tf.js</a>.</p>
            <div class="publication-links">
                <a href="https://github.com/TonyLianLong/AnimeGAN.js"><i class="fas fa-code"></i> Code</a>
                <a target="_blank" href="https://animegan.js.org/"><i class="fas fa-play-circle"></i> Demo</a>
            </div>
        </div>
        <div class="project-item">
            <h3 class="project-title">Rainbow</h3>
            <p>An implementation of Rainbow algorithm with <a href="https://github.com/PaddlePaddle/PARL">PARL</a> reinforcement learning framework.</p>
            <div class="publication-links">
                <a href="https://github.com/TonyLianLong/Rainbow"><i class="fas fa-code"></i> Code</a>
            </div>
        </div>
    </div>
</section>
