import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1401,
  slug: "circle-and-rectangle-overlapping",
  title: "Circle and Rectangle Overlapping",
  difficulty: "medium",
  url: "https://leetcode.com/problems/circle-and-rectangle-overlapping/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
