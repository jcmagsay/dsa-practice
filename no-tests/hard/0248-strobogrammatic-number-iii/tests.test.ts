import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 248,
  slug: "strobogrammatic-number-iii",
  title: "Strobogrammatic Number III",
  difficulty: "hard",
  url: "https://leetcode.com/problems/strobogrammatic-number-iii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
