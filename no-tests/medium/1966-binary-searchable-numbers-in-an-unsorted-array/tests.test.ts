import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1966,
  slug: "binary-searchable-numbers-in-an-unsorted-array",
  title: "Binary Searchable Numbers in an Unsorted Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-searchable-numbers-in-an-unsorted-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
