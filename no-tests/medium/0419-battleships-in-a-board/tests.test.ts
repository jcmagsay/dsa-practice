import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 419,
  slug: "battleships-in-a-board",
  title: "Battleships in a Board",
  difficulty: "medium",
  url: "https://leetcode.com/problems/battleships-in-a-board/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
