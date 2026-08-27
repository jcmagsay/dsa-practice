import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 433,
  slug: "minimum-genetic-mutation",
  title: "Minimum Genetic Mutation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-genetic-mutation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
