import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1648,
  slug: "sell-diminishing-valued-colored-balls",
  title: "Sell Diminishing-Valued Colored Balls",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sell-diminishing-valued-colored-balls/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
