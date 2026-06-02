// Atom/BlogAtom.js
import { atom } from "jotai";
import { atomFamily } from "jotai-family";
import { getBlogById, getArticleById } from "../services/services";

export const blogSectionsConfig = [
  { id: 1001024831, title: "Kiến Thức Nha Khoa", site: "site1" },
  { id: 1001024830, title: "Tin Tức Nha Khoa", site: "site1" },
  { id: 1001024036, title: "Tin Tức Đa Khoa", site: "site2" },
];

export const blogArticlesFamily = atomFamily((blogId) =>
  atom(async () => {
    const response = await getBlogById(blogId);
    const articles = response?.articles ?? [];
    return articles
      .sort((a, b) => new Date(b.published_at) - new Date(a.published_at))
      .map((article) => ({
        id: article.id,
        title: article.title,
        image: article.image?.src ?? "",
      }));
  }),
);

// All blog
export const selectedBlogIdAtom = atom(null);
export const blogRefreshAtom = atom(0);

export const allArticlesAtom = atom(async (get) => {
  const blogId = get(selectedBlogIdAtom);
  get(blogRefreshAtom);
  if (!blogId) return [];

  // Gọi page 1 để biết total
  const firstResponse = await getBlogById(blogId, 1, 50);
  const total = firstResponse?.total ?? 0;
  const limit = firstResponse?.limit ?? 10;
  const totalPages = Math.ceil(total / limit);

  // Gọi song song các page còn lại
  const pagePromises = [];
  for (let page = 2; page <= totalPages; page++) {
    pagePromises.push(getBlogById(blogId, page, 50));
  }
  const restResponses = await Promise.all(pagePromises);

  // Gộp và sort mới nhất lên đầu
  const allArticles = [
    ...(firstResponse?.articles ?? []),
    ...restResponses.flatMap((res) => res?.articles ?? []),
  ].sort((a, b) => new Date(b.published_at) - new Date(a.published_at));

  return allArticles.map((article) => ({
    id: article.id,
    title: article.title,
    image: article.image?.src ?? "",
    blog_id: article.blog_id,
    published_at: article.published_at,
  }));
});

//Article
export const selectedArticleAtom = atom(null); // { blogId, articleId, site }

export const articleDetailAtom = atom(async (get) => {
  const selected = get(selectedArticleAtom);
  if (!selected) return null;

  const { blogId, articleId, site } = selected;
  const response = await getArticleById(blogId, articleId, site);
  return response?.article ?? null;
});
//Search
// Search
export const searchQueryAtom = atom(""); // query đang gõ
export const searchSubmittedAtom = atom(""); // query khi bấm Tìm

export const searchResultsAtom = atom(async (get) => {
  const query = get(searchSubmittedAtom).trim().toLowerCase(); // 👈 đổi sang submitted
  if (!query) return [];

  const allResults = await Promise.all(
    blogSectionsConfig.map(async (section) => {
      const articles = await get(blogArticlesFamily(section.id));
      return articles
        .filter((a) => a.title.toLowerCase().includes(query))
        .map((a) => ({ ...a, blogId: section.id, site: section.site }));
    }),
  );

  return allResults.flat();
});
