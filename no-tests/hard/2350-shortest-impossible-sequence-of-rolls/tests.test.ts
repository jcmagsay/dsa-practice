import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2350,
  slug: "shortest-impossible-sequence-of-rolls",
  title: "Shortest Impossible Sequence of Rolls",
  difficulty: "hard",
  url: "https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
