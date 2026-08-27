import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1313,
  slug: "decompress-run-length-encoded-list",
  title: "Decompress Run-Length Encoded List",
  difficulty: "easy",
  url: "https://leetcode.com/problems/decompress-run-length-encoded-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
