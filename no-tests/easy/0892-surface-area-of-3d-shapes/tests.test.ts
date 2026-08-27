import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 892,
  slug: "surface-area-of-3d-shapes",
  title: "Surface Area of 3D Shapes",
  difficulty: "easy",
  url: "https://leetcode.com/problems/surface-area-of-3d-shapes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
