import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1432,
  slug: "max-difference-you-can-get-from-changing-an-integer",
  title: "Max Difference You Can Get From Changing an Integer",
  difficulty: "medium",
  url: "https://leetcode.com/problems/max-difference-you-can-get-from-changing-an-integer/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
