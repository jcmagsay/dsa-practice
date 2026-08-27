import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1067,
  slug: "digit-count-in-range",
  title: "Digit Count in Range",
  difficulty: "hard",
  url: "https://leetcode.com/problems/digit-count-in-range/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
