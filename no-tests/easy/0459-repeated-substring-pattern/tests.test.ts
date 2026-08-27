import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 459,
  slug: "repeated-substring-pattern",
  title: "Repeated Substring Pattern",
  difficulty: "easy",
  url: "https://leetcode.com/problems/repeated-substring-pattern/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
