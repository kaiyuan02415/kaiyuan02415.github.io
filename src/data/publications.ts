// Single source of truth for publications.
// Used by the home page (selected) and /publications (all).
// Wrap own name in **…** to bold it; mark equal contribution with *.

export interface PubLink {
  label: "arXiv" | "Code" | "Project" | "PDF";
  href: string;
}

export interface Pub {
  title: string;
  /** Short name, e.g. "TRACER"; lowercased, it is the anchor on /publications. */
  short?: string;
  authors: string;
  venue: string;
  year: number;
  /** Show on the home page. */
  selected?: boolean;
  /** First-author paper. */
  first?: boolean;
  abstract: string;
  links?: PubLink[];
}

export const publications: Pub[] = [
  {
    title:
      "Your Unlearning Gives You Away: Identifying Erased Concepts in Diffusion Models",
    short: "TRACER",
    authors:
      "**Kaiyuan Deng**, Yuchen Li, Yang Xiao, Bo Hui, Geng Yuan, Xiaolong Ma",
    venue: "ICLR 2027",
    year: 2027,
    selected: true,
    first: true,
    abstract:
      "TRACER asks which concepts have been erased from an unlearned diffusion model, and how many, without knowing the targets in advance. It combines lightweight spectral analysis of weight footprints with a footprint-coverage objective for sequential discovery, and estimates the number of erased concepts from a sharp decline in candidate confidence. Needing no knowledge of the unlearning algorithm, it identifies erased concepts in seconds across text-to-image and text-to-video backbones, with 150–137,000× and 133–20,000× speedups over MIA and brute-force search, respectively.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2610.05601" },
      { label: "Code", href: "https://github.com/kaiyuan02415/Tracer" },
    ],
  },
  {
    title:
      "Forget-It-All: Multi-Concept Machine Unlearning via Concept-Aware Neuron Masking",
    short: "Forget-It-All",
    authors:
      "**Kaiyuan Deng**, Bo Hui, Gen Li, Jie Ji, Minghai Qin, Geng Yuan, Xiaolong Ma",
    venue: "ICML 2026",
    year: 2026,
    selected: true,
    first: true,
    abstract:
      "FIA, a training-free framework for multi-concept unlearning in diffusion models leveraging model sparsity. Introduces Contrastive Concept Saliency to quantify each weight's contribution to a target concept, identifies Concept-Sensitive Neurons through temporal and spatial analysis, and fuses per-concept masks into a unified multi-concept mask. Operates at under 0.3% overall sparsity and achieves SOTA across multi-object, NSFW, and artistic-style unlearning tasks.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2601.06163" },
      { label: "Code", href: "https://github.com/kaiyuan02415/Forget-It-All" },
    ],
  },
  {
    title:
      "Forget Many, Forget Right: Scalable and Precise Concept Unlearning in Diffusion Models",
    short: "ScaPre",
    authors: "**Kaiyuan Deng**, Gen Li, Yang Xiao, Bo Hui, Xiaolong Ma",
    venue: "ICLR 2026",
    year: 2026,
    selected: true,
    first: true,
    abstract:
      "ScaPre, a unified closed-form framework for scalable and precise large-scale concept unlearning. Combines a conflict-aware stable design (spectral trace regularization + geometry alignment) with an Informax Decoupler that confines updates to concept-relevant subspaces. Without extra data or auxiliary modules, ScaPre unlearns up to 5× more concepts than the best baseline, completing 50 concepts in 120 seconds.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2601.06162" },
      { label: "Code", href: "https://github.com/kaiyuan02415/ScaPre" },
    ],
  },
  {
    title:
      "FADE: Frame-Aware Diffusion-Transformer-based Multi-Concept Erasure for Video Unlearning",
    short: "FADE",
    authors:
      "Yuchen Li*, **Kaiyuan Deng***, Chaoran Feng, Zhenyu Tang, Li Yuan",
    venue: "arXiv 2026",
    year: 2026,
    abstract:
      "FADE, a frame-aware framework for multi-concept unlearning in text-to-video diffusion models. A joint closed-form key/value edit first suppresses all target concepts; per-concept low-rank adapters, gated by frame index and denoising timestep, then remove residual per-frame leakage, and a similarity-based soft router combines them according to the prompt. With 16 concepts erased from Wan2.1-T2V-1.3B, FADE reduces residual accuracy on the object benchmark to 4.9%, against 15.5% for the strongest of eight baselines, while keeping the VBench average within 0.9% of the unedited model.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2610.03980" },
      { label: "Code", href: "https://github.com/INTOTHEMILD/FADE" },
    ],
  },
  {
    title:
      "Sculpting Memory: Multi-Concept Forgetting in Diffusion Models via Dynamic Mask and Concept-Aware Optimization",
    authors:
      "Gen Li, Yang Xiao, Jie Ji, **Kaiyuan Deng**, Bo Hui, Linke Guo, Xiaolong Ma",
    venue: "ICCV 2025",
    year: 2025,
    abstract:
      "A novel unlearning framework combining a Dynamic Mask and a Concept-Aware Loss for multi-concept forgetting in text-to-image diffusion models. The dynamic mask adaptively updates gradient masks during optimization for selective weight modifications; the concept-aware loss enforces semantic consistency via superclass alignment and uses distillation to prevent unlearned concepts from resurfacing.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2504.09039" },
      {
        label: "Code",
        href: "https://github.com/coulsonlee/Sculpting-Memory-ICCV-2025",
      },
    ],
  },
  {
    title:
      "GS2E: Gaussian Splatting is an Effective Data Generator for Event Stream Generation",
    authors:
      "Yuchen Li*, Chaoran Feng*, Zhenyu Tang, **Kaiyuan Deng**, Wangbo Yu, Yonghong Tian, Li Yuan",
    venue: "NeurIPS 2025 (Datasets & Benchmarks)",
    year: 2025,
    abstract:
      "GS2E, a large-scale synthetic event dataset for high-fidelity 3D event-based vision, comprising 1,150+ scenes. Reconstructs photorealistic static scenes via 3D Gaussian Splatting from sparse multi-view RGB images, then runs a physically-informed event simulation pipeline with adaptive trajectory interpolation and contrast-threshold modeling.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2505.15287" },
      { label: "Code", href: "https://github.com/PKU-YuanGroup/GS2E" },
      { label: "Project", href: "https://intothemild.github.io/GS2E.github.io/" },
    ],
  },
  {
    title:
      "Privacy-Preserving Detection Method for Transmission Lines Based on Edge Collaboration",
    authors: "Quan Shi*, **Kaiyuan Deng***",
    venue: "IEEE TrustCom 2024",
    year: 2024,
    abstract:
      "SecYOLOv7, a secure single-stage detector for privacy-preserving transmission-line inspection. Uses Shamir secret-sharing-based MPC across two non-colluding edge servers to perform Secure Feature Contraction, Secure Bounding-Box Prediction, and Secure Object Classification. Maintains computation error around 1e-4 with 2.113s runtime and 95.15 MB communication overhead.",
  },
];

export const selectedPublications = publications.filter((p) => p.selected);

/** Render **bold** markers in an author string to <strong>. */
export function renderAuthors(s: string): string {
  return s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

export const news: { tag: "Paper" | "Life"; html: string; date: string }[] = [
  {
    tag: "Paper",
    html: '<a class="bare under" href="/publications/#tracer"><em>TRACER</em></a> accepted to ICLR 2027.',
    date: "Dec 2026",
  },
  {
    tag: "Paper",
    html: '<a class="bare under" href="/publications/#forget-it-all"><em>Forget-It-All</em></a> accepted to ICML 2026.',
    date: "Apr 2026",
  },
  {
    tag: "Paper",
    html: '<a class="bare under" href="/publications/#scapre"><em>ScaPre</em></a> accepted to ICLR 2026.',
    date: "Jan 2026",
  },
  {
    tag: "Life",
    html: "Started Ph.D. at the University of Arizona.",
    date: "Aug 2025",
  },
  {
    tag: "Life",
    html: "Left Chengdu, the city I grew up in.",
    date: "Jul 2024",
  },
];
