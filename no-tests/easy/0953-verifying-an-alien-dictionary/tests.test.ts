import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 953,
  slug: "verifying-an-alien-dictionary",
  title: "Verifying an Alien Dictionary",
  difficulty: "easy",
  url: "https://leetcode.com/problems/verifying-an-alien-dictionary/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
