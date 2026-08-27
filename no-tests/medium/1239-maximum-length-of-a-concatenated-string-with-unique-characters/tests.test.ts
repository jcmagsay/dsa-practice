import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1239,
  slug: "maximum-length-of-a-concatenated-string-with-unique-characters",
  title: "Maximum Length of a Concatenated String with Unique Characters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
