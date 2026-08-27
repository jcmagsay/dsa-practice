import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2345,
  slug: "finding-the-number-of-visible-mountains",
  title: "Finding the Number of Visible Mountains",
  difficulty: "medium",
  url: "https://leetcode.com/problems/finding-the-number-of-visible-mountains/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
