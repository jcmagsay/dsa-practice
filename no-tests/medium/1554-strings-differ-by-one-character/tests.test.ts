import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1554,
  slug: "strings-differ-by-one-character",
  title: "Strings Differ by One Character",
  difficulty: "medium",
  url: "https://leetcode.com/problems/strings-differ-by-one-character/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
