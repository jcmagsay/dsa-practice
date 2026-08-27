import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 957,
  slug: "prison-cells-after-n-days",
  title: "Prison Cells After N Days",
  difficulty: "medium",
  url: "https://leetcode.com/problems/prison-cells-after-n-days/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
