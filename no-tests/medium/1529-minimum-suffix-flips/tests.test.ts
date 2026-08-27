import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1529,
  slug: "minimum-suffix-flips",
  title: "Minimum Suffix Flips",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-suffix-flips/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
