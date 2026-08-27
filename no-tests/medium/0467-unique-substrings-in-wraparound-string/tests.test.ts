import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 467,
  slug: "unique-substrings-in-wraparound-string",
  title: "Unique Substrings in Wraparound String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/unique-substrings-in-wraparound-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
