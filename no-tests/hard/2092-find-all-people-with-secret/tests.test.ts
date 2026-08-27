import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2092,
  slug: "find-all-people-with-secret",
  title: "Find All People With Secret",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-all-people-with-secret/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
