import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1643,
  slug: "kth-smallest-instructions",
  title: "Kth Smallest Instructions",
  difficulty: "hard",
  url: "https://leetcode.com/problems/kth-smallest-instructions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
