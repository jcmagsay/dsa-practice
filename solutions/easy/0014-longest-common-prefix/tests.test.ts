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
      {
        name: "shortest word is the prefix",
        input: [["car", "carbon", "cart"]],
        expected: "car",
      },
      {
        name: "all words are identical",
        input: [["same", "same", "same"]],
        expected: "same",
      },
      {
        name: "one-character common prefix",
        input: [["apple", "anchor", "axis"]],
        expected: "a",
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
      {
        name: "one-character shortest member",
        input: [["a", "ab", "ac"]],
        expected: "a",
      },
      {
        name: "mismatch follows several shared characters",
        input: [["prefix", "preform", "prevent"]],
        expected: "pre",
      },
    ],
  },
};
DsaSolutions.register(s);
