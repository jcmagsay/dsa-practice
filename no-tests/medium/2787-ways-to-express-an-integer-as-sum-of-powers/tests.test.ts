import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2787,
  slug: "ways-to-express-an-integer-as-sum-of-powers",
  title: "Ways to Express an Integer as Sum of Powers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/ways-to-express-an-integer-as-sum-of-powers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
