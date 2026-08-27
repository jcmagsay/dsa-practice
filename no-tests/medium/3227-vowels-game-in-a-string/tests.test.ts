import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3227,
  slug: "vowels-game-in-a-string",
  title: "Vowels Game in a String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/vowels-game-in-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
