import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2375,
  slug: "construct-smallest-number-from-di-string",
  title: "Construct Smallest Number From DI String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/construct-smallest-number-from-di-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
