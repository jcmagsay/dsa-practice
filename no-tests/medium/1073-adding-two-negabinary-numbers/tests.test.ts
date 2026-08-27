import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1073,
  slug: "adding-two-negabinary-numbers",
  title: "Adding Two Negabinary Numbers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/adding-two-negabinary-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
