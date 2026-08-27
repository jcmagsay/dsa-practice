import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2821,
  slug: "delay-the-resolution-of-each-promise",
  title: "Delay the Resolution of Each Promise",
  difficulty: "medium",
  url: "https://leetcode.com/problems/delay-the-resolution-of-each-promise/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
