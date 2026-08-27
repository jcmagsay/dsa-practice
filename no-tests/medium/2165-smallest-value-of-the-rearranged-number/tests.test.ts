import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2165,
  slug: "smallest-value-of-the-rearranged-number",
  title: "Smallest Value of the Rearranged Number",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-value-of-the-rearranged-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
