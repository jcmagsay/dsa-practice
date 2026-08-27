import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2195,
  slug: "append-k-integers-with-minimal-sum",
  title: "Append K Integers With Minimal Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/append-k-integers-with-minimal-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
