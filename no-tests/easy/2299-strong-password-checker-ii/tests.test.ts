import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2299,
  slug: "strong-password-checker-ii",
  title: "Strong Password Checker II",
  difficulty: "easy",
  url: "https://leetcode.com/problems/strong-password-checker-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
