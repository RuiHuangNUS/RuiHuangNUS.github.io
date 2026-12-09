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

I work on **robot learning**: vision-language-action (VLA) models, reinforcement learning, and scalable simulation data generation, with a focus on getting learned policies to work on real robots. My background in agile and fault-tolerant control of aerial robots lets me take methods all the way from simulation to hardware.

<!-- My research interest includes robotics and XXX. I have published more than 100 papers at the top international AI conferences with total <a href='https://scholar.google.com/citations?user=DhtAFkwAAAAJ'>google scholar citations <strong><span id='total_cit'>260000+</span></strong></a> (You can also use google scholar badge <a href='https://scholar.google.com/citations?user=DhtAFkwAAAAJ'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>). -->


# News
- *2026.09* Our paper titled ["AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations"](https://arxiv.org/abs/2609.36915) is now on arXiv. Check out the [project page](https://ruihuangnus.github.io/AeroManip-VLA-page/) for demo videos of every task!
- *2026.06* Our paper titled ["AION: Aerial Indoor Object-Goal Navigation Using Dual-Policy Reinforcement Learning"](https://arxiv.org/pdf/2601.15614) has been accepted by <strong>IROS 2026</strong>!
- *2026.02* Our paper titled ["TransforMARS: Fault-Tolerant Self-Reconfiguration for Arbitrarily Shaped Modular Aerial Robot Systems"](https://arxiv.org/pdf/2509.14025) and ["AERO-MPPI: Anchor-Guided Ensemble Trajectory Optimization for Agile Mapless Drone Navigation"](https://arxiv.org/pdf/2509.17340) have been accepted by <strong>ICRA 2026</strong>. See you in Vienna, Austria!!
- *2025.10* Our <strong>Modular Flyer</strong> team was awarded the [<strong>Rising Star Award</strong>](https://cde.nus.edu.sg/ece/news/rising-star-award-in-the-low-altitude-economy-innovation-challenge/) in Hangzhou in October 2025 by <strong>MEITUAN@IROS 2025</strong>.
- *2025.09* Our paper titled ["MARS2: Enabling Agile and Robust Flight in Modular Aerial Robot Systems"](https://nus-core.github.io/assets/standalone/MARS2/index.html) has been accepted by <strong>IROS Workshop 2025</strong>. We will participate in the [IROS Workshop on Challenges and Application Prospects for Reconfigurable Modular Robots](https://sites.google.com/view/reconfigurable-robots-workshop/home) in Hangzhou in October 2025, where we will present the latest progress of our MARS project.
- *2025.08* We will participate in the [Workshop on Advanced Aerial Robotics](http://www.dragon.t.u-tokyo.ac.jp/all-events/workshop-aar-2025/) at the University of Tokyo in October 2025, where we will present the latest progress of our MARS project.
- *2025.06* Our paper titled ["MARS-FTCP: Robust Fault-Tolerant Control and Agile Trajectory Planning for Modular Aerial Robot Systems"](https://arxiv.org/abs/2503.09351) has been accepted by <strong>IROS 2025</strong>. See you in Hangzhou, China! 
- *2025.04* Our team won the Judge’s Commendation Award in the Singapore Amazing Flying Machine Competition Category E: Drone Swarm Search and Rescue.
- *2025.01* Our paper titled ["Robust Self-Reconfiguration for Fault-Tolerant Control of Modular Aerial Robot Systems"](https://arxiv.org/abs/2503.09376) has been accepted by <strong>ICRA 2025</strong>! 
- *2025.01* I’m happy to share that I’ve started my Doctor of Philosophy - PhD at National University of Singapore!
{: .timeline}

# Research

<div class="research-grid">
  <div class="research-card">
    <div class="research-icon"><i class="fas fa-robot" aria-hidden="true"></i></div>
    <h3>VLA models &amp; scalable robot data</h3>
    <p>GPU-parallel simulation and RL-generated demonstrations for training and evaluating vision-language-action policies.</p>
    <p class="research-works"><a href="#paper-aeromanip-vla">AeroManip-VLA</a></p>
  </div>
  <div class="research-card">
    <div class="research-icon"><i class="fas fa-route" aria-hidden="true"></i></div>
    <h3>Reinforcement learning for embodied navigation</h3>
    <p>Vision-based object-goal, image-goal and safety-aware navigation for drones, trained in simulation and deployed onboard.</p>
    <p class="research-works"><a href="#paper-aion">AION</a> · <a href="#paper-sign">SIGN</a> · <a href="#paper-omni-ign">Omni-IGN</a></p>
  </div>
  <div class="research-card">
    <div class="research-icon"><i class="fas fa-helicopter" aria-hidden="true"></i></div>
    <h3>Agile &amp; robust control on real robots</h3>
    <p>Fault-tolerant control, self-reconfiguration and agile planning for modular aerial robots, validated in real-world flight.</p>
    <p class="research-works"><a href="#paper-transformars">TransforMARS</a> · <a href="#paper-mars-ftcp">MARS-FTCP</a> · <a href="#paper-mars2">MARS2</a> · <a href="#paper-mars-dragonfly">MARS-Dragonfly</a></p>
  </div>
</div>

# Preprints

<!-- Under Review: AeroManip-VLA -->
<div class='paper-box' id='paper-aeromanip-vla'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">arXiv 2026</div>
      <video src='images/media/AeroManip-VLA.mp4' poster='images/media/AeroManip-VLA.jpg' aria-label="AeroManip-VLA demo video" autoplay loop muted playsinline></video>
    </div>
  </div>
  <div class='paper-box-text'>
    <a href="https://arxiv.org/abs/2609.36915">AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations</a> arXiv preprint, 2026.
    <br><strong>Rui Huang</strong>, Yanlin Mu, Lidong Li, Yucong Wang, Zichen Yan, Lin Zhao.
    <br>A GPU-parallel benchmark for aerial manipulation data generation and VLA policy evaluation, with 80K+ RL-generated demonstrations and no human teleoperation.
    <br>
    <a href="https://ruihuangnus.github.io/AeroManip-VLA-page/" target="_blank"><img src="https://img.shields.io/badge/Project-Page-e8862a?logo=googlechrome&logoColor=white" alt="Project Page Badge"></a>
    <a href="https://github.com/RuiHuangNUS/AeroManip-VLA"><img src="https://img.shields.io/github/stars/RuiHuangNUS/AeroManip-VLA?style=social&label=Code+Stars" alt="GitHub Stars Badge"></a>
    <a href="https://www.youtube.com/watch?v=1uljytfGFI4" target="_blank"><img src="https://img.shields.io/badge/Watch%20Video-Youtube-red?logo=youtube" alt="YouTube Video Badge"></a>
    <a href="https://www.bilibili.com/video/BV18Qad6oEY7" target="_blank"><img src="https://img.shields.io/badge/观看-Bilibili-pink?logo=bilibili&logoColor=white" alt="Bilibili Badge"></a>
  </div>
</div>

- {: #paper-aerowam} [AeroWAM: Progress-Aware World Action Model for Long-Horizon Aerial Vision-Language Navigation](https://arxiv.org/abs/2612.12981)
- {: #paper-omni-ign} [Omni-IGN: Onboard Image-Goal Navigation for Drones with Omnidirectional Vision](https://arxiv.org/abs/2610.36968)
- {: #paper-mars-dragonfly} [MARS-Dragonfly: Agile and Robust Flight Control of Modular Aerial Robot Systems](https://arxiv.org/pdf/2604.05499)
- Many Modules, One Virtual Quadrotor: Load-Aware Predictive Control for Agile Transport
- Adapting on the Fly: Data-Driven Switching Control for Quadrotors under Unknown Changes in Dynamics
- [Stabilization of Nonlinear Systems with State-Dependent Representation: From Model-Based to Direct Data-Driven Control](https://arxiv.org/pdf/2510.16451)

# Publications

## First-Author Papers

<!-- Paper 6: ICRA2026 -->
<div class='paper-box' id='paper-transformars'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">ICRA 2026</div>
      <video src='images/media/TransforMARS.mp4' poster='images/media/TransforMARS.jpg' aria-label="TransforMARS demo video" autoplay loop muted playsinline></video>
    </div>
  </div>
  <div class='paper-box-text'>
    <a href="https://arxiv.org/pdf/2509.14025">TransforMARS: Fault-Tolerant Self-Reconfiguration for Arbitrarily Shaped Modular Aerial Robot Systems</a> 2026 International Conference on Robotics and Automation (ICRA 2026).
    <br><strong>Rui Huang</strong>, Zhiyu Gao, Siyu Tang, Jialin Zhang, Lei He, Ziqian Zhang, Lin Zhao.
    <br>
    <a href="https://github.com/RuiHuangNUS/TransforMARS"><img src="https://img.shields.io/github/stars/RuiHuangNUS/TransforMARS?style=social&label=Code+Stars" alt="GitHub Stars Badge"></a>
    <a href="https://www.bilibili.com/video/BV1P4Vh6AEaL" target="_blank"><img src="https://img.shields.io/badge/观看-Bilibili-pink?logo=bilibili&logoColor=white" alt="Bilibili Badge"></a>
  </div>
</div>

<!-- Paper 4: IROS2025 Workshop -->
<div class='paper-box' id='paper-mars2'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">IROS Workshop 2025</div>
      <video src='images/media/MARS2.mp4' poster='images/media/MARS2.jpg' aria-label="MARS2 demo video" autoplay loop muted playsinline></video>
    </div>
  </div>
  <div class='paper-box-text'>
    <a href="https://nus-core.github.io/assets/standalone/MARS2/index.html">MARS2: Enabling Agile and Robust Flight in Modular Aerial Robot Systems</a> 2025 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS), Workshop on Challenges and Application Prospects for Reconfigurable Modular Robots
    <br><strong>Rui Huang</strong>, Zhiqian Cai, Siyu Tang, Jialin Zhang, Zhenyu Zhang and Lin Zhao.
    <br>
    <a href="https://nus-core.github.io/assets/standalone/MARS2/index.html" target="_blank"><img src="https://img.shields.io/badge/Project-Page-e8862a?logo=googlechrome&logoColor=white" alt="Project Page Badge"></a>
  </div>
</div>

<!-- Paper 3: IROS2025 -->
<div class='paper-box' id='paper-mars-ftcp'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">IROS 2025</div>
      <video src='images/media/MARS_FTCP.mp4' poster='images/media/MARS_FTCP.jpg' aria-label="MARS_FTCP demo video" autoplay loop muted playsinline></video>
    </div>
  </div>
  <div class='paper-box-text'>
    <a href="https://arxiv.org/abs/2503.09351">MARS-FTCP: Robust Fault-Tolerant Control and Agile Trajectory Planning for Modular Aerial Robot Systems</a> 2025 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)
    <br><strong>Rui Huang</strong>, Zhenyu Zhang, Siyu Tang, Zhiqian Cai, and Lin Zhao.
    <br>
    <a href="https://github.com/RuiHuangNUS/MARS-FTCP"><img src="https://img.shields.io/github/stars/RuiHuangNUS/MARS-FTCP?style=social&label=Code+Stars" alt="GitHub Stars Badge"></a>
    <a href="https://www.youtube.com/watch?v=H8Fmif7PbdM" target="_blank"><img src="https://img.shields.io/badge/Watch%20Video-Youtube-red?logo=youtube" alt="YouTube Video Badge"></a>
    <a href="https://www.bilibili.com/video/BV1vQuhzHEXj" target="_blank"><img src="https://img.shields.io/badge/观看-Bilibili-pink?logo=bilibili&logoColor=white" alt="Bilibili Badge"></a>
    <a href="https://www.bilibili.com/video/BV1Vx3BzgEKM" target="_blank"><img src="https://img.shields.io/badge/观看-Bilibili-pink?logo=bilibili&logoColor=white" alt="Bilibili Badge"></a>
  </div>
</div>

<!-- Paper 2: ICRA2025 -->
<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">ICRA 2025</div>
      <video src='images/media/MARS_Reconfig_3x2_full_track.mp4' poster='images/media/MARS_Reconfig_3x2_full_track.jpg' aria-label="MARS_Reconfig_3x2_full_track demo video" autoplay loop muted playsinline></video>
    </div>
  </div>
  <div class='paper-box-text'>
    <a href="https://arxiv.org/abs/2503.09376">Robust Self-Reconfiguration for Fault-Tolerant Control of Modular Aerial Robot Systems.</a> 2025 International Conference on Robotics and Automation (ICRA 2025).
    <br><strong>Rui Huang</strong>, Siyu Tang, Zhiqian Cai, and Lin Zhao.
    <br>
    <a href="https://github.com/RuiHuangNUS/MARS-Reconfig"><img src="https://img.shields.io/github/stars/RuiHuangNUS/MARS-Reconfig?style=social&label=Code+Stars" alt="GitHub Stars Badge"></a>
    <a href="https://www.youtube.com/watch?v=R7IvXotEuXU" target="_blank"><img src="https://img.shields.io/badge/Watch%20Video-Youtube-red?logo=youtube" alt="YouTube Video Badge"></a>
    <a href="https://www.bilibili.com/video/BV1ofJGzFEBg" target="_blank"><img src="https://img.shields.io/badge/观看-Bilibili-pink?logo=bilibili&logoColor=white" alt="Bilibili Badge"></a>
  </div>
</div>

## Co-Authored Papers

<!-- Paper 7: IROS2026 -->
<div class='paper-box' id='paper-aion'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">IROS 2026</div>
      <video src='images/media/AION.mp4' poster='images/media/AION.jpg' aria-label="AION demo video" autoplay loop muted playsinline></video>
    </div>
  </div>
  <div class='paper-box-text'>
    <a href="https://arxiv.org/pdf/2601.15614">AION: Aerial Indoor Object-Goal Navigation Using Dual-Policy Reinforcement Learning</a> 2026 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS 2026).
    <br>Zichen Yan, Yuchen Hou, Shenao Wang, Yichao Gao, <strong>Rui Huang</strong>, Lin Zhao.
    <br>
    <a href="https://github.com/Zichen-Yan/AION"><img src="https://img.shields.io/github/stars/Zichen-Yan/AION?style=social&label=Code+Stars" alt="GitHub Stars Badge"></a>
    <a href="https://youtu.be/TgsUm6bb7zg" target="_blank"><img src="https://img.shields.io/badge/Watch%20Video-Youtube-red?logo=youtube" alt="YouTube Video Badge"></a>
    <a href="https://www.bilibili.com/video/BV1coj86eEWF" target="_blank"><img src="https://img.shields.io/badge/观看-Bilibili-pink?logo=bilibili&logoColor=white" alt="Bilibili Badge"></a>
  </div>
</div>

<!-- Paper 5: ICRA2026 -->
<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">ICRA 2026</div>
      <video src='images/media/AERO-MPPI.mp4' poster='images/media/AERO-MPPI.jpg' aria-label="AERO-MPPI demo video" autoplay loop muted playsinline></video>
    </div>
  </div>
  <div class='paper-box-text'>
    <a href="https://arxiv.org/pdf/2509.17340">AERO-MPPI: Anchor-Guided Ensemble Trajectory Optimization for Agile Mapless Drone Navigation</a> 2026 International Conference on Robotics and Automation (ICRA 2026).
    <br>Xin Chen, <strong>Rui Huang</strong>, Longbin Tang, Lin Zhao
    <br>
    <a href="https://github.com/XinChen-stars/AERO_MPPI"><img src="https://img.shields.io/github/stars/XinChen-stars/AERO_MPPI?style=social&label=Code+Stars" alt="GitHub Stars Badge"></a>
    <a href="https://www.youtube.com/watch?v=Ao7u16MGATU" target="_blank"><img src="https://img.shields.io/badge/Watch%20Video-Youtube-red?logo=youtube" alt="YouTube Video Badge"></a>
    <a href="https://www.bilibili.com/video/BV1wSAwzBEZU" target="_blank"><img src="https://img.shields.io/badge/观看-Bilibili-pink?logo=bilibili&logoColor=white" alt="Bilibili Badge"></a>
  </div>
</div>

<!-- Paper 4: RAL -->
<div class='paper-box' id='paper-sign'>
  <div class='paper-box-image'>
    <div>
      <div class="badge">RAL 2026</div>
      <video src='images/media/SIGN.mp4' poster='images/media/SIGN.jpg' aria-label="SIGN demo video" autoplay loop muted playsinline></video>
    </div>
  </div>
  <div class='paper-box-text'>
    <a href="https://arxiv.org/abs/2508.12394">SIGN: Safety-Aware Image-Goal Navigation for Autonomous Drones via Reinforcement Learning</a> IEEE Robotics and Automation Letters (RA-L).
    <br>Zichen Yan, <strong>Rui Huang</strong>, Lei He, Shao Guo and Lin Zhao.
    <br>
    <a href="https://github.com/Zichen-Yan/SIGN"><img src="https://img.shields.io/github/stars/Zichen-Yan/SIGN?style=social&label=Code+Stars" alt="GitHub Stars Badge"></a>
    <a href="https://www.youtube.com/watch?v=86hjDQnQ83Q" target="_blank"><img src="https://img.shields.io/badge/Watch%20Video-Youtube-red?logo=youtube" alt="YouTube Video Badge"></a>
    <a href="https://www.bilibili.com/video/BV1gs69BTEKo" target="_blank"><img src="https://img.shields.io/badge/观看-Bilibili-pink?logo=bilibili&logoColor=white" alt="Bilibili Badge"></a>
  </div>
</div>

# Honors and Awards
- *2024.04* Outstanding Graduate of Jiangsu Province. 
- *2023.10* National Scholarship.
- *2022.10* Conprofe Scholarship.
{: .timeline}

# Competitions
- *2025.10* [Low-Altitude Economy Innovation Challenge](https://cde.nus.edu.sg/ece/news/rising-star-award-in-the-low-altitude-economy-innovation-challenge/), MEITUAN@IROS 2025 - Rising Star Award
- *2025.04*	Singapore Amazing Flying Machine Competition Category E: Drone Swarm Search and Rescue, Judge’s Commendation Award.
- *2023.08*	The 9th Graduate Future Flight Vehicle Innovation Competition in China, Second prize (Team leader)
- *2023.06*	[Air Force Aviation Creative Challenge](https://news.qq.com/rain/a/20231103A01LI400) - First Prize (0.6%), Second prize
- *2021.06* The 7th AVIC Cup international UAV Innovation grand prix - runner-up
- *2021.05* National, international aircraft design challenge in China - Third Prize
- *2020.08* [The 15th national university student intelligent vehicle competition in China](https://newsweb.nuaa.edu.cn/2020/0827/c738a213157/pagem.htm) - First Prize (First time our university has won the award, Team leader).
{: .timeline}

<div class="media-row">
  <video src='images/media/competition_car.mp4' poster='images/media/competition_car.jpg' aria-label="competition car" autoplay loop muted playsinline></video>
  <video src='images/media/competition_intelligent_vehicle.mp4' poster='images/media/competition_intelligent_vehicle.jpg' aria-label="competition intelligent vehicle" autoplay loop muted playsinline></video>
  <video src='images/media/competition_intelligent_vehicle_obstacle.mp4' poster='images/media/competition_intelligent_vehicle_obstacle.jpg' aria-label="competition intelligent vehicle obstacle" autoplay loop muted playsinline></video>
</div>

- *2020.06* Baidu Inc. [Crowd counting detection](https://aistudio.baidu.com/competition/detail/37/0/leaderboard) and [Traffic light detection](https://aistudio.baidu.com/competition/detail/38/0/leaderboard) - Champion (1/253, Team leader)
- *2019.08* The 12th national university student social practice and science contest on energy saving & emission reduction in China - Third Prize
{: .timeline}

# Educations
- *2025.01 - Present* Ph.D in Electrical and Computer Engineering, National University of Singapore (NUS).
- *2021.09 - 2024.06* M.Eng. in Aeronautical and Astronautical Science and Technology, Nanjing University of Aeronautics and Astronautics (NUAA).
- *2017.09 - 2021.06* B.Eng. in Aircraft Power Engineering, Nanjing University of Aeronautics and Astronautics (NUAA).
{: .timeline .timeline--wide}
