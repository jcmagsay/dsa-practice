import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2143,
  slug: "choose-numbers-from-two-arrays-in-range",
  title: "Choose Numbers From Two Arrays in Range",
  difficulty: "hard",
  url: "https://leetcode.com/problems/choose-numbers-from-two-arrays-in-range/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
