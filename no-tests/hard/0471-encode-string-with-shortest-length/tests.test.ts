import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 471,
  slug: "encode-string-with-shortest-length",
  title: "Encode String with Shortest Length",
  difficulty: "hard",
  url: "https://leetcode.com/problems/encode-string-with-shortest-length/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
