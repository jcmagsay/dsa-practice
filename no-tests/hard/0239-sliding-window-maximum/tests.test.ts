import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 239,
  slug: "sliding-window-maximum",
  title: "Sliding Window Maximum",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sliding-window-maximum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
