import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1052,
  slug: "grumpy-bookstore-owner",
  title: "Grumpy Bookstore Owner",
  difficulty: "medium",
  url: "https://leetcode.com/problems/grumpy-bookstore-owner/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
