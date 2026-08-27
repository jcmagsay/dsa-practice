import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1675,
  slug: "minimize-deviation-in-array",
  title: "Minimize Deviation in Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimize-deviation-in-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
