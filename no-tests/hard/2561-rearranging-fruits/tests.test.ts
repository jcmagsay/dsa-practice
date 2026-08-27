import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2561,
  slug: "rearranging-fruits",
  title: "Rearranging Fruits",
  difficulty: "hard",
  url: "https://leetcode.com/problems/rearranging-fruits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
