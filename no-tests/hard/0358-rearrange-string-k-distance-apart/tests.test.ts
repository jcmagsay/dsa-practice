import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 358,
  slug: "rearrange-string-k-distance-apart",
  title: "Rearrange String k Distance Apart",
  difficulty: "hard",
  url: "https://leetcode.com/problems/rearrange-string-k-distance-apart/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
