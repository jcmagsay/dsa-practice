import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2129,
  slug: "capitalize-the-title",
  title: "Capitalize the Title",
  difficulty: "easy",
  url: "https://leetcode.com/problems/capitalize-the-title/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
