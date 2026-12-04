import type { ThemeName } from "./theme";

// "**bold**" in any caption renders bold in the slide's accent color.
export type Rich = string;

export type OpenerScene = {
  kind: "opener";
  theme?: ThemeName;
  line1: string;
  line2: string;
};

export type NumberScene = {
  kind: "number";
  theme: ThemeName;
  label: string; // above the number
  value: number;
  name: string; // below the number
  caption: Rich;
  extra?: string; // second caption, enters later
  question?: string; // optional setup question shown before the number
  size?: number;
};

export type UnitKind = "bottle" | "can" | "box" | "dot";
export type Silhouette = "statue" | "tower" | "skyscraper";

export type ScaleScene = {
  kind: "scale";
  unit: { kind: UnitKind; heightM: number };
  total: number; // how many units
  stack: { label: string; name: string; caption: string };
  refs: [
    { label: string; name: string; plural: string; heightM: number; silhouette: Silhouette; caption: string },
    { label: string; name: string; plural: string; heightM: number; silhouette: Silhouette; caption: string },
  ];
  goal: { label: string; name: string; heightM: number; caption: Rich };
};

export type CutScene = { kind: "cut"; theme: ThemeName; text: string };

export type TopScene = {
  kind: "top";
  title: string;
  items: { name: string; count: string }[]; // 3-5 items
  countLabel: string; // e.g. "orders"
};

export type ShareScene = {
  kind: "share";
  theme: ThemeName;
  leftTitle: string;
  left: string[]; // 4 items
  rightTitle: string;
  right: string[]; // 4 items
  stat1: { label: string; value: string };
  stat2: { label: string; value: string };
};

export type OutroScene = {
  kind: "outro";
  line1: string;
  line2: string;
  site: string;
  disclaimer?: string;
};

export type SceneData = OpenerScene | NumberScene | ScaleScene | CutScene | TopScene | ShareScene | OutroScene;
