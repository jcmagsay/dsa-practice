import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3253,
  slug: "construct-string-with-minimum-cost-easy",
  title: "Construct String with Minimum Cost (Easy)",
  difficulty: "medium",
  url: "https://leetcode.com/problems/construct-string-with-minimum-cost-easy/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
