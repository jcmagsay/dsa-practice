import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 764,
  slug: "largest-plus-sign",
  title: "Largest Plus Sign",
  difficulty: "medium",
  url: "https://leetcode.com/problems/largest-plus-sign/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
