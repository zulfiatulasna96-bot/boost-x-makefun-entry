import { readFileSync } from "node:fs";

type PostsFile = { posts: string[] };

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as PostsFile;
const posts = Array.isArray(data.posts) ? data.posts.filter((p) => typeof p === "string" && p.length > 0) : [];

console.log(JSON.stringify({ count: posts.length, posts }, null, 2));
