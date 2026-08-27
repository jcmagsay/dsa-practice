import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3307,
  slug: "find-the-k-th-character-in-string-game-ii",
  title: "Find the K-th Character in String Game II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-k-th-character-in-string-game-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
