import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3104,
  slug: "find-longest-self-contained-substring",
  title: "Find Longest Self-Contained Substring",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-longest-self-contained-substring/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
