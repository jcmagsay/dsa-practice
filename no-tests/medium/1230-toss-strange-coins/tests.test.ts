import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1230,
  slug: "toss-strange-coins",
  title: "Toss Strange Coins",
  difficulty: "medium",
  url: "https://leetcode.com/problems/toss-strange-coins/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
