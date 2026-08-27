import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1346,
  slug: "check-if-n-and-its-double-exist",
  title: "Check If N and Its Double Exist",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-n-and-its-double-exist/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
