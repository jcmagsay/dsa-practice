import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2414,
  slug: "length-of-the-longest-alphabetical-continuous-substring",
  title: "Length of the Longest Alphabetical Continuous Substring",
  difficulty: "medium",
  url: "https://leetcode.com/problems/length-of-the-longest-alphabetical-continuous-substring/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
