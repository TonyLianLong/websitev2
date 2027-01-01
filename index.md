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
            <a href="mailto:longlian@berkeley.edu"><i class="fas fa-envelope"></i><span>Email</span></a>
            <a href="https://scholar.google.com/citations?user=eOLxyqUAAAAJ"><i class="fas fa-graduation-cap"></i><span>Google Scholar</span></a>
            <a href="https://twitter.com/LongTonyLian"><i class="fab fa-twitter"></i><span>Twitter</span></a>
            <a href="https://www.linkedin.com/in/longlian"><i class="fab fa-linkedin"></i><span>LinkedIn</span></a>
            <a href="https://github.com/TonyLianLong"><i class="fab fa-github"></i><span>GitHub</span></a>
        </div>
    </div>
</header>

<section id="projects">
    <h2 class="section-heading">Projects</h2>
    <article class="research">
        <a class="project-art" href="https://thinkingmachines.ai/news/introducing-inkling/">
            <img src="{{ '/assets/cover_images/inkling.png' | relative_url }}" alt="Introducing Inkling">
        </a>
        <h3><a href="https://thinkingmachines.ai/news/introducing-inkling/">Inkling series</a></h3>
        <div class="publication-links">
            <a href="https://thinkingmachines.ai/news/introducing-inkling/">Inkling</a>
            <a href="https://thinkingmachines.ai/news/inkling-2-small/">Inkling 2 Small</a>
        </div>
    </article>
    <article class="research">
        <a class="project-art" href="https://x.com/thinkymachines/status/2053938903510565326">
            <img src="{{ '/assets/cover_images/interaction.jpg' | relative_url }}" alt="Watch the Interaction Models demo on X">
        </a>
        <h3><a href="https://thinkingmachines.ai/blog/interaction-models/">Interaction Models</a></h3>
        <div class="publication-links">
            <a href="https://thinkingmachines.ai/blog/interaction-models/">Research preview</a>
            <a class="demo-link" href="https://x.com/thinkymachines/status/2053938903510565326">Demo on X</a>
        </div>
    </article>
</section>

<section id="publications">
    <div class="section-heading">
        <div class="heading-title"><h2>Publications</h2><small>* Equal contribution</small></div>
        <div id="filters" role="group" aria-label="Filter publications" hidden>
            <button type="button" data-filter="selected" aria-pressed="true">Selected</button>
            <button type="button" data-filter="all" aria-pressed="false">All</button>
        </div>
    </div>
    {% assign papers = site.publications | sort: "date" %}
    {% for publication in papers reversed %}
        {% include publication_item.html %}
    {% endfor %}
</section>

<dialog id="image-viewer" aria-label="Publication image">
    <form method="dialog">
        <button type="button" aria-pressed="false">Zoom in</button>
        <button autofocus>Close</button>
    </form>
    <div class="image-scroll"><img alt=""></div>
</dialog>

<details id="side-projects">
    <summary>Previous Side Projects</summary>
    <div class="projects-list">
        <div class="project-item">
            <h3 class="project-title">Stable Diffusion XL Demo WebUI</h3>
            <p>A gradio-based WebUI that allows playing around with <a href="https://arxiv.org/abs/2307.01952">SDXL</a> locally and on Colab for free.</p>
            <div class="publication-links">
                <a href="https://github.com/TonyLianLong/stable-diffusion-xl-demo">Code</a>
                <a target="_blank" href="https://colab.research.google.com/github/TonyLianLong/stable-diffusion-xl-demo/blob/main/Stable_Diffusion_XL_Demo.ipynb">Demo</a>
            </div>
        </div>
        <div class="project-item">
            <h3 class="project-title">AnimeGAN.js</h3>
            <p>An implementation of AnimeGAN, which converts photos to anime style online, with <a href="https://github.com/tensorflow/tfjs">tf.js</a>.</p>
            <div class="publication-links">
                <a href="https://github.com/TonyLianLong/AnimeGAN.js">Code</a>
                <a target="_blank" href="https://animegan.js.org/">Demo</a>
            </div>
        </div>
        <div class="project-item">
            <h3 class="project-title">Rainbow</h3>
            <p>An implementation of Rainbow algorithm with <a href="https://github.com/PaddlePaddle/PARL">PARL</a> reinforcement learning framework.</p>
            <div class="publication-links">
                <a href="https://github.com/TonyLianLong/Rainbow">Code</a>
            </div>
        </div>
    </div>
</details>
