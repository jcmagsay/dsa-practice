import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 616,
  slug: "add-bold-tag-in-string",
  title: "Add Bold Tag in String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/add-bold-tag-in-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
