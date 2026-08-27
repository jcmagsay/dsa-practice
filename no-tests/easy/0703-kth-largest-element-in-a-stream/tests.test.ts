import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 703,
  slug: "kth-largest-element-in-a-stream",
  title: "Kth Largest Element in a Stream",
  difficulty: "easy",
  url: "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
