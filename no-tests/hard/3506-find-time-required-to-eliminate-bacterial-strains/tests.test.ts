import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3506,
  slug: "find-time-required-to-eliminate-bacterial-strains",
  title: "Find Time Required to Eliminate Bacterial Strains",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-time-required-to-eliminate-bacterial-strains/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
