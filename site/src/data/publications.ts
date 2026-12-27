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
    id: "reqsteer",
    name: "ReqSteer",
    title: "Say What You Want, Skip What You Don’t: Steering Generative Recommenders via Decoupled Reading and Descendant Look-Ahead",
    authors: ["Kairan Zhang", "Haoran Wang", "Xiongfeng Shan", "Hanchong Chen", "Xing Tang", "Xiuqiang He"],
    equal: ["Kairan Zhang", "Haoran Wang"],
    corresponding: ["Xiuqiang He"],
    venue: "arXiv 2026",
    status: "Preprint",
    arxiv: "2612.29876",
    summary:
      "ReqSteer lets users tell a generative recommender what to include and what to avoid. A separate model interprets the request, then ReqSteer looks ahead at candidate items to guide decoding without retraining the recommender.",
    figure: {
      width: 2016,
      height: 864,
      alt: "ReqSteer interprets a request to skip sports articles and steers a frozen recommender toward finance and health news.",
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
