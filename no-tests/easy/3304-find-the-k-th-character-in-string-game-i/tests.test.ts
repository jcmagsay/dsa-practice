import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3304,
  slug: "find-the-k-th-character-in-string-game-i",
  title: "Find the K-th Character in String Game I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-k-th-character-in-string-game-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
