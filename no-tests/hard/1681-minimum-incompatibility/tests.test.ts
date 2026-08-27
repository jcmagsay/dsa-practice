import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1681,
  slug: "minimum-incompatibility",
  title: "Minimum Incompatibility",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-incompatibility/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
