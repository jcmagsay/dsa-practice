import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1834,
  slug: "single-threaded-cpu",
  title: "Single-Threaded CPU",
  difficulty: "medium",
  url: "https://leetcode.com/problems/single-threaded-cpu/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
