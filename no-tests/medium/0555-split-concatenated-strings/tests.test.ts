import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 555,
  slug: "split-concatenated-strings",
  title: "Split Concatenated Strings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/split-concatenated-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
