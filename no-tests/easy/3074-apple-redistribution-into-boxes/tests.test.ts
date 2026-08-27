import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3074,
  slug: "apple-redistribution-into-boxes",
  title: "Apple Redistribution into Boxes",
  difficulty: "easy",
  url: "https://leetcode.com/problems/apple-redistribution-into-boxes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
