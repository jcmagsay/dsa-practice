import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1694,
  slug: "reformat-phone-number",
  title: "Reformat Phone Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/reformat-phone-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
