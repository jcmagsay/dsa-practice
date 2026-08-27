import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1969,
  slug: "minimum-non-zero-product-of-the-array-elements",
  title: "Minimum Non-Zero Product of the Array Elements",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-non-zero-product-of-the-array-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
