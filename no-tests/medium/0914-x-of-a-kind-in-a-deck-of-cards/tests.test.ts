import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 914,
  slug: "x-of-a-kind-in-a-deck-of-cards",
  title: "X of a Kind in a Deck of Cards",
  difficulty: "medium",
  url: "https://leetcode.com/problems/x-of-a-kind-in-a-deck-of-cards/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
