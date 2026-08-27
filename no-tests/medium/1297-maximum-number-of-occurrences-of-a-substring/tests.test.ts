import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1297,
  slug: "maximum-number-of-occurrences-of-a-substring",
  title: "Maximum Number of Occurrences of a Substring",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-occurrences-of-a-substring/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
