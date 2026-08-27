import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2463,
  slug: "minimum-total-distance-traveled",
  title: "Minimum Total Distance Traveled",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-total-distance-traveled/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
