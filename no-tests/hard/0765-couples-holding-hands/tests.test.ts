import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 765,
  slug: "couples-holding-hands",
  title: "Couples Holding Hands",
  difficulty: "hard",
  url: "https://leetcode.com/problems/couples-holding-hands/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
