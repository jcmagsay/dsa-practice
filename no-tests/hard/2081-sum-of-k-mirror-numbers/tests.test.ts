import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2081,
  slug: "sum-of-k-mirror-numbers",
  title: "Sum of k-Mirror Numbers",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sum-of-k-mirror-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
