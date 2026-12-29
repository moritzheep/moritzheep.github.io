---
title: Image Segmentation from Shadow-Hints using Minimum Spanning Trees
date: 2024-07-25
publishDate: 2024-07-25
authors:
  - moritzheep
  - eduardzell
venue: ACM SIGGRAPH 2024 Posters
venueShort: SIGGRAPH 2024 Posters
abstract: We propose a novel image segmentation method from shadow masks. These shadow masks are used to detect outline points which are Delaunay triangulated. Our algorithm operates on these triangulations to close incomplete contours and create an image segmentation.
links:
  - name: Preprint
    icon: file-lines
    url: https://arxiv.org/pdf/2411.06530
  - name: PDF
    icon: file-lines
    url: https://dl.acm.org/doi/pdf/10.1145/3641234.3671025
  - name: Poster
    icon: image
    url: https://dl.acm.org/doi/suppl/10.1145/3641234.3671025/suppl_file/SIGGRAPH24_Poster.pdf
  - name: DOI
    icon: link
    url: https://doi.org/10.1145/3641234.3671025
tags:
  - Shadow Segmentation
---

## Overview
![screen reader text](overview.png "Starting from a set of shadow masks, we use templates to extract light-to-shadow transitions. After combining these transitions into an edge strength and direction, we apply non-maximum suppression to obtain thin outlines. The segmentation is performed on a Delaunay triangulation of the detected outline points.")

## ⭐ACM Student Research Competition
This poster won third place in the graduate student category of the ACM Student Research Competition at SIGGRAPH 2024 in Denver.
