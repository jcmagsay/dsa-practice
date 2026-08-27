import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1539,
  slug: "kth-missing-positive-number",
  title: "Kth Missing Positive Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/kth-missing-positive-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
