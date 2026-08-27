import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2125,
  slug: "number-of-laser-beams-in-a-bank",
  title: "Number of Laser Beams in a Bank",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-laser-beams-in-a-bank/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
