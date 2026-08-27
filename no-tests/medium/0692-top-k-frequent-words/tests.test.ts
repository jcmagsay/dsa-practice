import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 692,
  slug: "top-k-frequent-words",
  title: "Top K Frequent Words",
  difficulty: "medium",
  url: "https://leetcode.com/problems/top-k-frequent-words/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
