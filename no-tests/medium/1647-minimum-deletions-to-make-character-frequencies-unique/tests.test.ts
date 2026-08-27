import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1647,
  slug: "minimum-deletions-to-make-character-frequencies-unique",
  title: "Minimum Deletions to Make Character Frequencies Unique",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
