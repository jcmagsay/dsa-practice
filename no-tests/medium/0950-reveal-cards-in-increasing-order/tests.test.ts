import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 950,
  slug: "reveal-cards-in-increasing-order",
  title: "Reveal Cards In Increasing Order",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reveal-cards-in-increasing-order/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
