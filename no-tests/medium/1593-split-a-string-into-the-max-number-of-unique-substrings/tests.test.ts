import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1593,
  slug: "split-a-string-into-the-max-number-of-unique-substrings",
  title: "Split a String Into the Max Number of Unique Substrings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
