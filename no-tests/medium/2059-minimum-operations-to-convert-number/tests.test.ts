import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2059,
  slug: "minimum-operations-to-convert-number",
  title: "Minimum Operations to Convert Number",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-convert-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
