import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2936,
  slug: "number-of-equal-numbers-blocks",
  title: "Number of Equal Numbers Blocks",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-equal-numbers-blocks/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
