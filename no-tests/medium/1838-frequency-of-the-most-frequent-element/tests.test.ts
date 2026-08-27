import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1838,
  slug: "frequency-of-the-most-frequent-element",
  title: "Frequency of the Most Frequent Element",
  difficulty: "medium",
  url: "https://leetcode.com/problems/frequency-of-the-most-frequent-element/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
