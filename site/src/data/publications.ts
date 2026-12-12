export type Paper = {
  id: string;
  name: string;
  title: string;
  authors: string[];
  equal?: string[];
  corresponding?: string[];
  venue: string;
  status: "Accepted" | "Preprint";
  arxiv: string;
  summary: string;
  figure: { width: number; height: number; alt: string };
};

export const papers: Paper[] = [
  {
    id: "covemem",
    name: "CoVeMem",
    title: "When Memory Takes Gradients: Collaborative Vector Memory for Agentic Recommender Systems",
    authors: ["Hanchong Chen", "Xing Tang", "Lingjie Li", "Xiongfeng Shan", "Xiuqiang He"],
    venue: "AAAI 2027",
    status: "Accepted",
    arxiv: "2608.26895",
    summary:
      "CoVeMem represents patterns in user–item interactions as trainable memory vectors. A recommendation agent retrieves this memory to help decide which items to recommend.",
    figure: {
      width: 1720,
      height: 830,
      alt: "CoVeMem retrieves collaborative vector memories and uses them to guide an agent’s recommendations.",
    },
  },
  {
    id: "tcbsa",
    name: "TCBSA",
    title: "From Item Scores to Semantic Tokens: Test-Time Collaborative Adaptation for Generative Recommendation",
    authors: ["Xiongfeng Shan", "Xing Tang", "Hanchong Chen", "Fuyuan Lyu", "Lingjie Li", "Jingyan Jiang", "Dugang Liu", "Xiuqiang He"],
    equal: ["Xiongfeng Shan", "Xing Tang"],
    corresponding: ["Xing Tang", "Xiuqiang He"],
    venue: "arXiv 2026",
    status: "Preprint",
    arxiv: "2610.32098",
    summary:
      "TCBSA uses item scores from a discriminative recommender to guide a generative model as it selects semantic tokens. It adapts the beam search at test time without retraining either model.",
    figure: {
      width: 1800,
      height: 938,
      alt: "TCBSA maps item scores to semantic paths and adjusts the beam search while keeping both models frozen.",
    },
  },
];
