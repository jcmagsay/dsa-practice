import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 492,
  slug: "construct-the-rectangle",
  title: "Construct the Rectangle",
  difficulty: "easy",
  url: "https://leetcode.com/problems/construct-the-rectangle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
