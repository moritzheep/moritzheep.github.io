---
title: An Adaptive Screen-Space Meshing Approach for Normal Integration
date: 2024-10-01
publishDate: 2024-09-01
authors:
  - moritzheep
  - eduardzell
venue: European Conference on Computer Vision (ECCV)
venueShort: ECCV 2024
abstract: Reconstructing surfaces from normals is a key component of photometric stereo. This work introduces an adaptive surface triangulation in the image domain and afterwards performs the normal integration on a triangle mesh. Our key insight is that surface curvature can be computed from normals. Based on the curvature, we identify flat areas and aggregate pixels into triangles. Compared to pixel grids, our triangle meshes adapt locally to surface details and yield much sparser representations. We derive a mesh-based formulation of the normal integration problem. Here, the sparser representations yield major runtime benefits.
links:
  - name: Preprint
    icon: file-lines
    url: https://arxiv.org/abs/2409.16907
  - name: Code
    icon: github
    url: https://github.com/moritzheep/adaptive-screen-meshing
  - name: Poster
    icon: image
    url: poster.pdf
  - name: Video
    icon: youtube
    url: https://www.youtube.com/watch?v=6m2SKqb1M5M
  - name: DOI
    icon: link
    url: https://doi.org/10.1007/978-3-031-72920-1_25
tags:
  - Normal Integration
aliases:
  - /adaptive-screen-meshing/
---

## Motivation
Increasing the resolution of the normal map improves the accuracy of fine structures but increases computational complexity. In smooth, featureless regions, this added complexity yields little additional information. 

<div style="display: flex; justify-content: space-between;">
  <figure style="margin: 0; text-align: left;">
    <img src="overview.svg" alt="Output of our Adaptive Screen-Space Meshign Approach at different quality settings." style="width: 100%;">
    <figcaption>Our screen-space remeshing pipeline decimates smooth, featureless areas efficiently before the normal integration while preserving high-frequency details. Depicted results illustrate high, mid and low-resolution triangulations.</figcaption>
  </figure>
</div>

We introduce an adaptive screen-space meshing approach to reduce complexity before integration and give a full derivation of the normal integration on general triangle meshes.

By focusing on fine details and removing redundant information, we can avoid the quadratic growth of variables with increasing geometric resolution in pixel-based methods. 

## Overview
{{< youtube-on-click id="6m2SKqb1M5M" title="An Adaptive Screen-Space Meshing Approach for Normal Integration" >}}

To create a feature-adaptive mesh before the actual surface integration, we must reliably predict detailed surface areas and adjust the density of the triangle mesh accordingly. We extract the surface curvature from the normal maps and use it to calculate an optimal edge length to keep the expected deviation between the triangle mesh and the underlying smooth surface below a user defined threshold.

## Results

{{< image-comparison imageA="images/david_heep2022.png" imageB="images/david_ours.png" titleA="Pixel-Wise" titleB="Ours" caption="Integration results for pixel-based integration and mesh-based integration with 20k pixels/vertices respectively. Our adaptive vertex placement preserves high-frequency details much better than the regular pixel grid.">}}
