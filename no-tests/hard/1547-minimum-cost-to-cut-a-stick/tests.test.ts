import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1547,
  slug: "minimum-cost-to-cut-a-stick",
  title: "Minimum Cost to Cut a Stick",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
