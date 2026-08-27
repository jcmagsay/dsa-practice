import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 646,
  slug: "maximum-length-of-pair-chain",
  title: "Maximum Length of Pair Chain",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-length-of-pair-chain/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
