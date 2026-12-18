import type { SiteConfig } from "../../site.config";
import type { Category, Post } from "./posts";

export interface RadarLine {
  post: Post;
  href: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay: number;
}

export interface RadarLabel {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface RadarCategory {
  name: string;
  slug: string;
  description?: string;
  count: number;
  posts: Post[];
  startAngle: number;
  endAngle: number;
  midAngle: number;
  arcOuter: string;
  arcInner: string;
  lines: RadarLine[];
  label: RadarLabel;
  node: { x: number; y: number };
  href: string;
}

export interface RadarConnection {
  from: string;
  to: string;
  count: number;
  paths: { d: string; delay: number }[];
}

export interface RadarSideNode {
  label: string;
  href: string;
  glyph: string;
  external?: boolean;
  x: number;
  y: number;
}

export interface RadarModel {
  viewBox: string;
  cx: number;
  cy: number;
  outerRadius: number;
  innerRadius: number;
  categories: RadarCategory[];
  connections: RadarConnection[];
  sideNodes: RadarSideNode[];
  maxWords: number;
}

const TAU = Math.PI * 2;
const CX = 700;
const CY = 500;
const OUTER_RADIUS = 300;
const INNER_RADIUS = 185;
const NODE_RADIUS = INNER_RADIUS - 8;
const SIDE_NODE_RADIUS = INNER_RADIUS - 58;
const SEGMENT_GAP = 0.08;

function polar(radius: number, angle: number) {
  return {
    x: CX + Math.cos(angle) * radius,
    y: CY + Math.sin(angle) * radius,
  };
}

function describeArc(radius: number, startAngle: number, endAngle: number) {
  const start = polar(radius, startAngle);
  const end = polar(radius, endAngle);
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function boxesOverlap(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function sharedPostPairs(a: Post[], b: Post[]) {
  let pairs = 0;

  for (const postA of a) {
    for (const postB of b) {
      if (postA.tagSlugs.some((tag) => postB.tagSlugs.includes(tag))) {
        pairs += 1;
      }
    }
  }

  return pairs;
}

function sharedTagCount(a: Post[], b: Post[]) {
  const tagsA = new Set(a.flatMap((post) => post.tagSlugs));
  const tagsB = new Set(b.flatMap((post) => post.tagSlugs));

  return [...tagsA].filter((tag) => tagsB.has(tag)).length;
}

export function buildRadarModel(
  categories: Category[],
  config: SiteConfig,
): RadarModel {
  const safeCategories = categories.length > 0 ? categories : [];
  const maxWords = Math.max(
    1,
    ...safeCategories.flatMap((category) =>
      category.posts.map((post) => post.wordCount),
    ),
  );
  const segmentAngle =
    (TAU - SEGMENT_GAP * safeCategories.length) /
    Math.max(1, safeCategories.length);
  let cursor = -Math.PI / 2 + SEGMENT_GAP / 2;
  const placedLabels: RadarLabel[] = [];

  const radarCategories: RadarCategory[] = safeCategories.map(
    (category, categoryIndex) => {
      const startAngle = cursor;
      const endAngle = startAngle + segmentAngle;
      const midAngle = (startAngle + endAngle) / 2;
      cursor = endAngle + SEGMENT_GAP;

      const lines: RadarLine[] = category.posts.map((post, postIndex) => {
        const lineAngle =
          startAngle +
          segmentAngle * ((postIndex + 0.5) / Math.max(1, category.posts.length));
        const normalized = post.wordCount / maxWords;
        const lineLength = 38 + normalized * (OUTER_RADIUS - INNER_RADIUS - 54);
        const inner = polar(INNER_RADIUS + 8, lineAngle);
        const outer = polar(INNER_RADIUS + 8 + lineLength, lineAngle);

        return {
          post,
          href: `/posts/${post.slug}/`,
          x1: inner.x,
          y1: inner.y,
          x2: outer.x,
          y2: outer.y,
          delay: categoryIndex * 110 + postIndex * 70,
        };
      });

      const labelWidth =
        Math.max(
          category.name.length * 7.4,
          (String(category.count).length + 6) * 7.4,
        ) + 18;
      const labelHeight = 36;
      let labelRadius = OUTER_RADIUS + 44;
      let label: RadarLabel = {
        x: CX,
        y: CY,
        width: labelWidth,
        height: labelHeight,
      };

      for (let attempt = 0; attempt < 7; attempt += 1) {
        const point = polar(labelRadius, midAngle);
        const candidate = {
          x: point.x - labelWidth / 2,
          y: point.y - labelHeight / 2,
          width: labelWidth,
          height: labelHeight,
        };

        if (!placedLabels.some((placed) => boxesOverlap(candidate, placed))) {
          label = candidate;
          break;
        }
        labelRadius += 24;
      }

      placedLabels.push(label);

      return {
        name: category.name,
        slug: category.slug,
        description: category.description,
        count: category.count,
        posts: category.posts,
        startAngle,
        endAngle,
        midAngle,
        arcOuter: describeArc(OUTER_RADIUS, startAngle, endAngle),
        arcInner: describeArc(INNER_RADIUS, startAngle, endAngle),
        lines,
        label,
        node: polar(NODE_RADIUS, midAngle),
        href: `/categories/${category.slug}/`,
      };
    },
  );

  const connections: RadarConnection[] = [];

  for (let i = 0; i < radarCategories.length; i += 1) {
    for (let j = i + 1; j < radarCategories.length; j += 1) {
      const from = radarCategories[i];
      const to = radarCategories[j];
      const pairs = sharedPostPairs(from.posts, to.posts);
      const sharedTags = sharedTagCount(from.posts, to.posts);
      const weight = pairs + sharedTags;

      if (weight <= 0) continue;

      const count = Math.min(
        config.radar.maxLinesPerConnection,
        Math.max(1, Math.ceil(weight / 2)),
      );
      const paths: { d: string; delay: number }[] = [];

      for (let k = 0; k < count; k += 1) {
        const dx = to.node.x - from.node.x;
        const dy = to.node.y - from.node.y;
        const length = Math.hypot(dx, dy) || 1;
        const normalX = -dy / length;
        const normalY = dx / length;
        const midX = (from.node.x + to.node.x) / 2;
        const midY = (from.node.y + to.node.y) / 2;
        const offset = (k - (count - 1) / 2) * 14;
        const controlX = CX + (midX - CX) * 0.38 + normalX * offset;
        const controlY = CY + (midY - CY) * 0.38 + normalY * offset;

        paths.push({
          d: `M ${from.node.x.toFixed(2)} ${from.node.y.toFixed(2)} Q ${controlX.toFixed(2)} ${controlY.toFixed(2)} ${to.node.x.toFixed(2)} ${to.node.y.toFixed(2)}`,
          delay: 520 + i * 90 + j * 45 + k * 55,
        });
      }

      connections.push({
        from: from.slug,
        to: to.slug,
        count,
        paths,
      });
    }
  }

  const leftAngles = [Math.PI - 0.38, Math.PI, Math.PI + 0.38];
  const rightAngles = [-0.38, 0, 0.38];
  const sideNodes: RadarSideNode[] = [
    ...config.radar.sideNodes.left.map((node, index) => ({
      ...node,
      ...polar(SIDE_NODE_RADIUS, leftAngles[index % leftAngles.length]),
    })),
    ...config.radar.sideNodes.right.map((node, index) => ({
      ...node,
      ...polar(SIDE_NODE_RADIUS, rightAngles[index % rightAngles.length]),
    })),
  ];

  return {
    viewBox: "0 0 1400 1000",
    cx: CX,
    cy: CY,
    outerRadius: OUTER_RADIUS,
    innerRadius: INNER_RADIUS,
    categories: radarCategories,
    connections,
    sideNodes,
    maxWords,
  };
}
