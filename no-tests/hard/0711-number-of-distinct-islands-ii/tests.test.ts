import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 711,
  slug: "number-of-distinct-islands-ii",
  title: "Number of Distinct Islands II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-distinct-islands-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
