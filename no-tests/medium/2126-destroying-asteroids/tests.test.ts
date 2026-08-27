import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2126,
  slug: "destroying-asteroids",
  title: "Destroying Asteroids",
  difficulty: "medium",
  url: "https://leetcode.com/problems/destroying-asteroids/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
