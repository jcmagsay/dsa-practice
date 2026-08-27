import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1718,
  slug: "construct-the-lexicographically-largest-valid-sequence",
  title: "Construct the Lexicographically Largest Valid Sequence",
  difficulty: "medium",
  url: "https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
