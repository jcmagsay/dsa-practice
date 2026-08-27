import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 14,
  slug: "longest-common-prefix",
  title: "Longest Common Prefix",
  difficulty: "easy",
  url: "https://leetcode.com/problems/longest-common-prefix/",
  solve,
  tests: {
    obvious: [
      {
        name: "shared prefix",
        input: [["flower", "flow", "flight"]],
        expected: "fl",
      },
      {
        name: "no common prefix",
        input: [["dog", "racecar", "car"]],
        expected: "",
      },
    ],
    edgeCases: [
      { name: "one string", input: [["alone"]], expected: "alone" },
      { name: "empty member", input: [["abc", ""]], expected: "" },
      {
        name: "prefix is whole shortest",
        input: [["interview", "inter", "internet"]],
        expected: "inter",
      },
    ],
  },
};
DsaSolutions.register(s);
