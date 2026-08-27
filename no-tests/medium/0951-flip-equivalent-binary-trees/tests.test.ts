import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 951,
  slug: "flip-equivalent-binary-trees",
  title: "Flip Equivalent Binary Trees",
  difficulty: "medium",
  url: "https://leetcode.com/problems/flip-equivalent-binary-trees/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
