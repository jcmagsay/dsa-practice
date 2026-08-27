import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2938,
  slug: "separate-black-and-white-balls",
  title: "Separate Black and White Balls",
  difficulty: "medium",
  url: "https://leetcode.com/problems/separate-black-and-white-balls/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
