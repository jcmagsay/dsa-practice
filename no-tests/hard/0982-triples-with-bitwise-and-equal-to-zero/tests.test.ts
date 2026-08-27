import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 982,
  slug: "triples-with-bitwise-and-equal-to-zero",
  title: "Triples with Bitwise AND Equal To Zero",
  difficulty: "hard",
  url: "https://leetcode.com/problems/triples-with-bitwise-and-equal-to-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
