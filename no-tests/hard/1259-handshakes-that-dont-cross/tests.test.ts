import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1259,
  slug: "handshakes-that-dont-cross",
  title: "Handshakes That Don't Cross",
  difficulty: "hard",
  url: "https://leetcode.com/problems/handshakes-that-dont-cross/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
