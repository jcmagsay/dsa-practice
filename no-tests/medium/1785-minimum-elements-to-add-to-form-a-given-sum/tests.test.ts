import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1785,
  slug: "minimum-elements-to-add-to-form-a-given-sum",
  title: "Minimum Elements to Add to Form a Given Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-elements-to-add-to-form-a-given-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
