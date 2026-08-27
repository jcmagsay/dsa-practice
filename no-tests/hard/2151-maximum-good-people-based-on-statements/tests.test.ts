import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2151,
  slug: "maximum-good-people-based-on-statements",
  title: "Maximum Good People Based on Statements",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-good-people-based-on-statements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
