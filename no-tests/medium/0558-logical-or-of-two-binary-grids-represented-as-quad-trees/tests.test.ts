import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 558,
  slug: "logical-or-of-two-binary-grids-represented-as-quad-trees",
  title: "Logical OR of Two Binary Grids Represented as Quad-Trees",
  difficulty: "medium",
  url: "https://leetcode.com/problems/logical-or-of-two-binary-grids-represented-as-quad-trees/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
