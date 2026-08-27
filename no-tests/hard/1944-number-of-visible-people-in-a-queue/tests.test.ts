import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1944,
  slug: "number-of-visible-people-in-a-queue",
  title: "Number of Visible People in a Queue",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-visible-people-in-a-queue/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
