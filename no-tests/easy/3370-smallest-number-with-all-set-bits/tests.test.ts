import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3370,
  slug: "smallest-number-with-all-set-bits",
  title: "Smallest Number With All Set Bits",
  difficulty: "easy",
  url: "https://leetcode.com/problems/smallest-number-with-all-set-bits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
