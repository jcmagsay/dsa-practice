import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2869,
  slug: "minimum-operations-to-collect-elements",
  title: "Minimum Operations to Collect Elements",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-operations-to-collect-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
