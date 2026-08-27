import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 387,
  slug: "first-unique-character-in-a-string",
  title: "First Unique Character in a String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/first-unique-character-in-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
