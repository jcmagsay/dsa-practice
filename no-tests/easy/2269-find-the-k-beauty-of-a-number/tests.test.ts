import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2269,
  slug: "find-the-k-beauty-of-a-number",
  title: "Find the K-Beauty of a Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-k-beauty-of-a-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
