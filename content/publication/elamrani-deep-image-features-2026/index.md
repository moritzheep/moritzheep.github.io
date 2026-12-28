---
title: Manifold Embedding of Deep Image Features for Image Matching via Neural Adjoint Maps
date: 2026-12-06
publishDate: 2026-11-03
externalUrl: https://arxiv.org/abs/2611.05083
authors:
  - nafieelamrani
  - moritzheep
  - florianbernard
venue: Advances in Neural Information Processing Systems (NeurIPS)
venueShort: NeurIPS 2026
abstract: Estimating semantic correspondences between different object instances of similar categories in real-world images is a fundamental challenge in computer vision. While the recent progress in foundation models has significantly advanced solutions for such difficult image correspondence problems, respective methods are often insufficiently regularised. For example, common nearest-neighbour matching with foundation model features often results in noisy correspondences, which is particularly prominent when solving for dense correspondences. In this work, we tackle image matching via functional maps, which have been popularised for 3D shape matching due to their powerful spectral formalism utilising an efficient low-dimensional linear representation. However, functional maps require that domains (in our cases the rectangular image grids) are equipped with an informative and non-trivial geometry. To define a meaningful manifold structure for images, we use Galerkin's method from finite elements to derive a discrete Laplace-Beltrami operator (LBO) based on a manifold embedding of deep image features. Further, we leverage a neural adjoint map that allows to represent non-linear mappings. We demonstrate that our method sets the new state of the art among zero-shot image correspondence methods on multiple dense correspondence benchmarks of real-world images.
links:
  - name: Preprint
    icon: file-lines
    url: https://arxiv.org/abs/2611.05083
  - name: PDF
    icon: file-lines
    url: https://arxiv.org/pdf/2611.05083
  - name: Code
    icon: github
    url: https://github.com/NafieAmrani/NAMI
tags:
  - Image Matching
  - Functional Maps
  - Finite Elements
---

For additional information, please read the [preprint](https://arxiv.org/pdf/2611.05083).
