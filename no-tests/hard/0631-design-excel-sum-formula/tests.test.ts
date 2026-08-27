import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 631,
  slug: "design-excel-sum-formula",
  title: "Design Excel Sum Formula",
  difficulty: "hard",
  url: "https://leetcode.com/problems/design-excel-sum-formula/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
