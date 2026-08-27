import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3019,
  slug: "number-of-changing-keys",
  title: "Number of Changing Keys",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-changing-keys/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
