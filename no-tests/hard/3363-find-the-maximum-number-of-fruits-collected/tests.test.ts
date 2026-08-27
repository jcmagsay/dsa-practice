import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3363,
  slug: "find-the-maximum-number-of-fruits-collected",
  title: "Find the Maximum Number of Fruits Collected",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-maximum-number-of-fruits-collected/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
