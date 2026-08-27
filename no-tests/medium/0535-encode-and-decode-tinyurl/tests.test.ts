import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 535,
  slug: "encode-and-decode-tinyurl",
  title: "Encode and Decode TinyURL",
  difficulty: "medium",
  url: "https://leetcode.com/problems/encode-and-decode-tinyurl/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
