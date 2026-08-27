import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1022,
  slug: "sum-of-root-to-leaf-binary-numbers",
  title: "Sum of Root To Leaf Binary Numbers",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sum-of-root-to-leaf-binary-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
