import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 842,
  slug: "split-array-into-fibonacci-sequence",
  title: "Split Array into Fibonacci Sequence",
  difficulty: "medium",
  url: "https://leetcode.com/problems/split-array-into-fibonacci-sequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
