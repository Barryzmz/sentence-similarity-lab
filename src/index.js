import { createEmbedding } from "./embedding.js";
import { cosineSimilarity } from "./similarity.js";

const testGroups = [
  {
    name: "第 1 組：語意相近的句子",
    sentences: [
      "我喜歡喝咖啡。",
      "咖啡的香氣很迷人。",
      "我每天早上都要喝一杯咖啡。",
    ],
  },
  {
    name: "第 2 組：語意不同的句子",
    sentences: [
      "高鐵快要進站了。",
      "這部電影很好看。",
      "手機快沒電了。",
    ],
  },
  {
    name: "第 3 組：自己設計的測試案例",
    sentences: [
      "我正在準備軟體工程師面試。",
      "明天要練習 C# 和 SQL 題目。",
      "週末想去夜市吃美食。",
    ],
  },
];

async function runExperiment() {
  for (const group of testGroups) {
    console.log(`\n${group.name}`);
    console.log("----------------------------------------");

    const embeddings = [];

    for (const sentence of group.sentences) {
      const embedding = await createEmbedding(sentence);
      embeddings.push({ sentence, embedding });
    }

    for (let i = 0; i < embeddings.length; i++) {
      for (let j = i + 1; j < embeddings.length; j++) {
        const score = cosineSimilarity(
          embeddings[i].embedding,
          embeddings[j].embedding
        );

        console.log(`句子 A：${embeddings[i].sentence}`);
        console.log(`句子 B：${embeddings[j].sentence}`);
        console.log(`相似度：${score.toFixed(4)}`);
        console.log("");
      }
    }
  }
}

runExperiment().catch((error) => {
  console.error("程式執行失敗：", error.message);
});
