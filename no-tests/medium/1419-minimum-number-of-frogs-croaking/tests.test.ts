import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1419,
  slug: "minimum-number-of-frogs-croaking",
  title: "Minimum Number of Frogs Croaking",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-frogs-croaking/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
