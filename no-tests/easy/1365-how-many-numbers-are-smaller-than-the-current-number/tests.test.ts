import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1365,
  slug: "how-many-numbers-are-smaller-than-the-current-number",
  title: "How Many Numbers Are Smaller Than the Current Number",
  difficulty: "easy",
  url: "https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
