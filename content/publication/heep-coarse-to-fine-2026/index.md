---
title: Fast Normal Integration for Photometric Stereo Using Coarse-to-Fine Meshing
date: 2027-01-04
publishDate: 2026-10-04
authors:
  - moritzheep
  - florianbernard
venue: IEEE Winter Conference on Applications of Computer Vision (WACV)
venueShort: WACV 2027
abstract: "Normal integration is a fundamental but computationally demanding step in photometric stereo. While recent mesh-based techniques have successfully mitigated the scaling issues of dense pixel grids by employing adaptive triangle meshes, they now suffer from a new bottleneck. By adopting a top-down strategy -- starting with a high-resolution grid and successively removing redundant vertices -- these methods spend a significant part of their total runtime on mesh generation rather than the integration step itself. In this paper, we propose a novel, coarse-to-fine adaptive meshing framework that resolves this overhead. Our method initially constructs a very low-resolution Conforming Delaunay Triangulation of the foreground contour and progressively refines the mesh from the bottom up, guided by quadric error metrics. Because the final mesh resolution is approached from below, our algorithm processes significantly fewer vertices during the intermediate stages. This structural shift drastically accelerates the mesh creation phase while preserving the state-of-the-art runtime benefits and geometric fidelity of mesh-based normal integration."
links:
  - name: Preprint
    icon: file-lines
    url: http://arxiv.org/abs/2612.30313
  - name: PDF
    icon: file-lines
    url: paper.pdf
  - name: Supplementary
    icon: file-lines
    url: supp.pdf
  - name: Poster
    icon: image
    url: poster.pdf
  - name: Video
    icon: youtube
    url: https://www.youtube.com/watch?v=ShcYQMU1riY
tags:
  - Normal Integration
aliases:
  - /coarse-to-fine-screen-meshing/
---

*Coming soon.*
