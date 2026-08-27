import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1910,
  slug: "remove-all-occurrences-of-a-substring",
  title: "Remove All Occurrences of a Substring",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-all-occurrences-of-a-substring/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
