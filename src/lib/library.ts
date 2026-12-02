import { getCollection, type CollectionEntry } from "astro:content";
import { topicIds, topics, type TopicId } from "./topics";
export { topics };
export type Article = CollectionEntry<"articles">;
export const mainTitle = "Что движет людьми";
export const titleContinuation = "и что мешает им двигаться";
export const brand = [mainTitle, titleContinuation].join(" ");
export const intro = "Как мы принимаем решения, почему откладываем важное и что помогает менять привычки";
export const lifeContext = "в работе, отношениях и повседневной жизни.";
export const subtitle = [intro, lifeContext].join(" ");
export const siteName = "База знаний Ивана Колесникова";
export const author = "Иван Колесников";
export const channel = "https://t.me/kolesnikov_x";
export const link = (path = "") =>
  import.meta.env.BASE_URL.replace(/\/$/, "") + "/" + path;
export const articleUrl = (a: Article) => link("articles/" + a.id + "/");
export const themeUrl = (theme: keyof typeof topics) =>
  link("themes/" + theme + "/");
export async function articles() {
  const values = await getCollection(
    "articles",
    (a) => process.env.PUBLICATION !== "1" || a.data.status === "approved",
  );
  return values.sort((a, b) => a.data.order - b.data.order);
}
export function libraryTopics(all: Article[]): TopicId[] {
  const available = new Set(all.map((article) => article.data.topic));
  return topicIds.filter((topic) => available.has(topic));
}
export function topicArticles(all: Article[], topic: TopicId) {
  return all
    .filter((article) => article.data.topic === topic)
    .sort(
      (a, b) =>
        (a.data.topicOrder ?? Number.MAX_SAFE_INTEGER) -
          (b.data.topicOrder ?? Number.MAX_SAFE_INTEGER) ||
        a.data.order - b.data.order,
    );
}
export function readingTime(a: Article) {
  const words =
    (a.body || "").replace(/<[^>]+>/g, "").match(/[\p{L}\p{N}]+/gu)?.length ||
    0;
  return Math.max(1, Math.ceil(words / 190)) + " мин чтения";
}
export function related(current: Article, all: Article[]) {
  const score = (a: Article) =>
    Number(a.data.topic === current.data.topic);
  const editorial = current.data.related ?? [];
  const position = (article: Article) => {
    const index = editorial.indexOf(article.id);
    return index === -1 ? editorial.length : index;
  };
  return all
    .filter((a) => a.id !== current.id)
    .sort(
      (a, b) =>
        position(a) - position(b) ||
        score(b) - score(a) ||
        Math.abs(a.data.order - current.data.order) -
          Math.abs(b.data.order - current.data.order),
    )
    .slice(0, 2);
}

export const cycleCollection = {
  slug: "pochemu-my-hodim-po-krugu",
  title: "Почему мы ходим по кругу",
  description: "Почему мы берёмся за второстепенное, находим этому объяснение и снова пробуем способ, который уже подвёл.",
  articles: [
    "smeshchennaya-aktivnost",
    "intellekt-i-zashchita",
    "popytka-resheniya",
  ],
};

export function cycleArticles(all: Article[]) {
  return cycleCollection.articles.flatMap((id) => all.filter((article) => article.id === id));
}

export const cycleUrl = () => link("collections/" + cycleCollection.slug + "/");
