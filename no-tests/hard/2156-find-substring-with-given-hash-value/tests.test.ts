import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2156,
  slug: "find-substring-with-given-hash-value",
  title: "Find Substring With Given Hash Value",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-substring-with-given-hash-value/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
