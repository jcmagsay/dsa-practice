import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1042,
  slug: "flower-planting-with-no-adjacent",
  title: "Flower Planting With No Adjacent",
  difficulty: "medium",
  url: "https://leetcode.com/problems/flower-planting-with-no-adjacent/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
