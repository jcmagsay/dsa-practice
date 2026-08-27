import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2582,
  slug: "pass-the-pillow",
  title: "Pass the Pillow",
  difficulty: "easy",
  url: "https://leetcode.com/problems/pass-the-pillow/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
