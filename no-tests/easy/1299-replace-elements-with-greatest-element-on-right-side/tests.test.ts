import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1299,
  slug: "replace-elements-with-greatest-element-on-right-side",
  title: "Replace Elements with Greatest Element on Right Side",
  difficulty: "easy",
  url: "https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
