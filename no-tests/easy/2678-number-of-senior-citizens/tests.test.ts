import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2678,
  slug: "number-of-senior-citizens",
  title: "Number of Senior Citizens",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-senior-citizens/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
