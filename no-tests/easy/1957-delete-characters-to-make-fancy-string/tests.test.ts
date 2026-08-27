import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1957,
  slug: "delete-characters-to-make-fancy-string",
  title: "Delete Characters to Make Fancy String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/delete-characters-to-make-fancy-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
