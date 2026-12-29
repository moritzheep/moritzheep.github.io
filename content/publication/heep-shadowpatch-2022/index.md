---
title: "ShadowPatch: Shadow Based Segmentation for Reliable Depth Discontinuities in Photometric Stereo"
date: 2022-10-01
publishDate: 2024-06-17
authors:
  - moritzheep
  - eduardzell
venue: Computer Graphics Forum (CGF)
venueShort: CGF 2022
abstract: "Photometric stereo is a well‐established method to recover surface details and material properties. However, computing absolute depth by integrating surface normals from a single view is inherently ill-defined. In general, self‐shadowing is considered an unavoidable complication to estimating normals. However, we observe that shadow boundaries correlate strongly with depth discontinuities and exploit self‐shadowing to create a segmentation into continuous surface patches. We deeply integrate photometric stereo with depth‐from‐stereo: Detecting continuous surface patches allows us to reduce the computational cost for correspondence search in depth‐from‐stereo. To speed‐up computation further, we merge segments into larger meta‐segments during an iterative depth optimization."
links:
  - name: PDF
    icon: file-lines
    url: https://onlinelibrary.wiley.com/doi/epdf/10.1111/cgf.14707
  - name: Video
    icon: youtube
    url: https://youtu.be/XYmJOfnWTHg?si=3G22FUG2L24ZBlOh
  - name: DOI
    icon: link
    url: https://doi.org/10.1111/cgf.14707
tags:
  - Photometric Stereo
  - Normal Integration
  - Shadow Segmentation
---

{{< youtube-on-click id="XYmJOfnWTHg" title="ShadowPatch paper trailer" >}}
