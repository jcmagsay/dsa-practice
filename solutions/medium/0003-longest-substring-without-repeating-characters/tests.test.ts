import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type A, type R } from "./solution.ts";

const s: DsaSolution<A, R> = {
  id: 3,
  slug: "longest-substring-without-repeating-characters",
  title: "Longest Substring Without Repeating Characters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
  solve,
  tests: {
    obvious: [
      { name: "repeating sequence", input: ["abcabcbb"], expected: 3 },
      { name: "all same", input: ["bbbbb"], expected: 1 },
      { name: "repeat after a new run begins", input: ["pwwkew"], expected: 3 },
      { name: "overlapping repeat", input: ["dvdf"], expected: 3 },
      { name: "long unique suffix", input: ["anviaj"], expected: 5 },
    ],
    edgeCases: [
      { name: "empty", input: [""], expected: 0 },
      { name: "repeat moves left boundary", input: ["abba"], expected: 2 },
      { name: "spaces are characters", input: ["a b c a"], expected: 3 },
      { name: "single character", input: ["x"], expected: 1 },
      {
        name: "delayed left-boundary movement",
        input: ["tmmzuxt"],
        expected: 5,
      },
    ],
  },
};
DsaSolutions.register(s);
