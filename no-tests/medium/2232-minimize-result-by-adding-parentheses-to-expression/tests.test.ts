import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2232,
  slug: "minimize-result-by-adding-parentheses-to-expression",
  title: "Minimize Result by Adding Parentheses to Expression",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimize-result-by-adding-parentheses-to-expression/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
