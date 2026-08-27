import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 757,
  slug: "set-intersection-size-at-least-two",
  title: "Set Intersection Size At Least Two",
  difficulty: "hard",
  url: "https://leetcode.com/problems/set-intersection-size-at-least-two/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
