import React, { ReactNode } from "react";
import { Flex } from "antd";
import Link from "@docusaurus/Link";
import { LinkOutlined } from "@ant-design/icons";
import { translate } from "@docusaurus/Translate";
import clsx from "clsx";
import styles from "./styles.module.css";
import { preloadDetail } from "./preloadDetail";

/**
 * antd 多行省略靠 `display:-webkit-box` + `-webkit-line-clamp`，而 flex 子项的 display
 * 会被 blockify（Chrome 算成 flow-root）——clamp 失效，只剩 overflow:hidden 把最后一行
 * 拦腰切断。所以放进 flex 容器的 Typography 都垫这层普通块盒：flex 属性由盒子承担。
 */
export const ClampBox: React.FC<{ children: ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ flex: 1, minWidth: 0, minHeight: 0, ...style }}>{children}</div>
);

export const PromptSourceLink: React.FC<{ href?: string }> = ({ href }) =>
  href ? (
    <a
      href={href}
      onClick={(event) => event.stopPropagation()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={translate({ id: "prompt.source", message: "来源" })}
      style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 26, minHeight: 26, borderRadius: 6 }}>
      <LinkOutlined style={{ fontSize: 12, color: "var(--site-color-text-tertiary)" }} />
    </a>
  ) : null;

export const CardTitle = ({ href, children }: { href?: string; children: ReactNode }) => (
  <h3 className={styles.cardTitle}>
    {href ? (
      <Link href={href} className={clsx(styles.showcaseCardLink, styles.clampLines, styles.clamp2)} onClick={(e) => e.stopPropagation()}>
        {children}
      </Link>
    ) : (
      <span className={clsx(styles.clampLines, styles.clamp2)}>{children}</span>
    )}
  </h3>
);

interface BasePromptCardProps {
  title?: ReactNode;
  titleExtra?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  onCardClick?: () => void;
}

export const BasePromptCard = React.forwardRef<HTMLDivElement, BasePromptCardProps>(
  ({ title, titleExtra, footer, children, className, style, id, onCardClick }, ref) => {
    const titleId = React.useId();
    const handlePreload = onCardClick ? preloadDetail : undefined;

    return (
      <div
        ref={ref}
        id={id}
        className={clsx(styles.showcaseCard, className)}
        role="group"
        aria-labelledby={titleId}
        onPointerEnter={handlePreload}
        onTouchStart={handlePreload}
        style={style}>
        <div className={clsx(styles.cardContent, onCardClick && styles.previewable)} onClick={onCardClick}>
          {(title || titleExtra) && (
            <Flex justify="space-between" align="start" style={{ marginBottom: 0, minHeight: 24 }}>
              <div id={titleId} style={{ flex: 1, overflow: "hidden", marginInlineEnd: 8 }}>{title}</div>
              <Flex align="center" gap={8} style={{ flexShrink: 0 }}>
                {titleExtra}
                {onCardClick && (
                  <button type="button" className={styles.previewButton} aria-describedby={titleId} aria-haspopup="dialog">
                    {translate({ id: "action.preview", message: "预览" })}
                  </button>
                )}
              </Flex>
            </Flex>
          )}
          {children}
        </div>
        {footer && <div className={styles.cardFooter}>{footer}</div>}
      </div>
    );
  },
);

BasePromptCard.displayName = "BasePromptCard";
