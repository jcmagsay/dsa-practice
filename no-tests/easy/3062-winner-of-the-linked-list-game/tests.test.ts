import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3062,
  slug: "winner-of-the-linked-list-game",
  title: "Winner of the Linked List Game",
  difficulty: "easy",
  url: "https://leetcode.com/problems/winner-of-the-linked-list-game/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
