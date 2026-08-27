import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1948,
  slug: "delete-duplicate-folders-in-system",
  title: "Delete Duplicate Folders in System",
  difficulty: "hard",
  url: "https://leetcode.com/problems/delete-duplicate-folders-in-system/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
