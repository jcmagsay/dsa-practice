import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2184,
  slug: "number-of-ways-to-build-sturdy-brick-wall",
  title: "Number of Ways to Build Sturdy Brick Wall",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-ways-to-build-sturdy-brick-wall/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
