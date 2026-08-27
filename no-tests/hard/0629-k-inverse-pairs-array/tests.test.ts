import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 629,
  slug: "k-inverse-pairs-array",
  title: "K Inverse Pairs Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/k-inverse-pairs-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
