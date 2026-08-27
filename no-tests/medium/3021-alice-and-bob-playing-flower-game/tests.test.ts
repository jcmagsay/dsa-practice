import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3021,
  slug: "alice-and-bob-playing-flower-game",
  title: "Alice and Bob Playing Flower Game",
  difficulty: "medium",
  url: "https://leetcode.com/problems/alice-and-bob-playing-flower-game/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
