import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1316,
  slug: "distinct-echo-substrings",
  title: "Distinct Echo Substrings",
  difficulty: "hard",
  url: "https://leetcode.com/problems/distinct-echo-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
