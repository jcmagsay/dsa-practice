import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1980,
  slug: "find-unique-binary-string",
  title: "Find Unique Binary String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-unique-binary-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
