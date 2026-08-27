import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2117,
  slug: "abbreviating-the-product-of-a-range",
  title: "Abbreviating the Product of a Range",
  difficulty: "hard",
  url: "https://leetcode.com/problems/abbreviating-the-product-of-a-range/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
