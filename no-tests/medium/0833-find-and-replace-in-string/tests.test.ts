import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 833,
  slug: "find-and-replace-in-string",
  title: "Find And Replace in String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-and-replace-in-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
