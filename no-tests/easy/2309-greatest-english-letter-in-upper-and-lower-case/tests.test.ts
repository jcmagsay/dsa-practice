import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2309,
  slug: "greatest-english-letter-in-upper-and-lower-case",
  title: "Greatest English Letter in Upper and Lower Case",
  difficulty: "easy",
  url: "https://leetcode.com/problems/greatest-english-letter-in-upper-and-lower-case/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
