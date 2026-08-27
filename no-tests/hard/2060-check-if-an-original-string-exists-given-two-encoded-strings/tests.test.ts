import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2060,
  slug: "check-if-an-original-string-exists-given-two-encoded-strings",
  title: "Check if an Original String Exists Given Two Encoded Strings",
  difficulty: "hard",
  url: "https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
