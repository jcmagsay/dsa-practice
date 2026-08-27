import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1363,
  slug: "largest-multiple-of-three",
  title: "Largest Multiple of Three",
  difficulty: "hard",
  url: "https://leetcode.com/problems/largest-multiple-of-three/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
