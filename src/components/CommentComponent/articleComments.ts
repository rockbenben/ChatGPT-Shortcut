import { publicationDate } from "../forumMarkup";

interface CommentRow {
  id: number;
  content: string;
  createdAt: string;
  author?: { name?: string };
  threadOf?: { id: number };
  children?: CommentRow[];
}

interface ArticleComment {
  "@type": "Comment";
  "@id": string;
  author: { "@type": "Person" | "Organization"; name: string };
  datePublished: string;
  text: string;
  comment?: ArticleComment[];
  parentItem?: { "@id": string };
}

export interface ArticleDiscussion {
  pageId: string | number;
  commentCount: number;
  comment: ArticleComment[];
}

// 仅投影当前页公开展示的字段，不序列化 API 的 author 对象（含邮箱）。
export function articleComments(rows: CommentRow[], url: string): ArticleComment[] {
  const result: ArticleComment[] = [];
  for (const row of rows) {
    const replies = articleComments(row.children ?? [], url);
    const datePublished = publicationDate(row.createdAt);
    if (!datePublished || !row.content?.trim()) {
      result.push(...replies);
      continue;
    }

    const name = row.author?.name?.trim();
    result.push({
      "@type": "Comment",
      "@id": `${url}#comment-${row.id}`,
      // 与 CommentComponent 的官方账号显示规则一致。
      author: name ? { "@type": "Person", name } : { "@type": "Organization", name: "AI Short" },
      datePublished,
      text: row.content,
      comment: replies.length ? replies : undefined,
      // /flat 按单条分页，父评论可能不在当前页。
      parentItem: row.threadOf ? { "@id": `${url}#comment-${row.threadOf.id}` } : undefined,
    });
  }
  return result;
}

export interface ArticleCommentProps {
  articleUrl?: string;
  onDiscussionChange?: (discussion: ArticleDiscussion | undefined) => void;
}
