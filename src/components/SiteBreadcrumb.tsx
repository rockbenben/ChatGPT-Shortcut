import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { translate } from "@docusaurus/Translate";

export interface SiteBreadcrumbItem {
  title: React.ReactNode;
  to?: string;
  href?: string;
  external?: boolean;
}

interface SiteBreadcrumbProps {
  items: SiteBreadcrumbItem[];
  className?: string;
  style?: React.CSSProperties;
}

export function SiteBreadcrumb({ items, className, style }: SiteBreadcrumbProps) {
  return (
    <nav
      aria-label={translate({ id: "aria.breadcrumb", message: "面包屑导航" })}
      className={clsx("site-breadcrumb", className)}
      style={style}>
      <ol className="site-breadcrumb-list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              {index > 0 && (
                <li className="site-breadcrumb-sep" aria-hidden="true">
                  /
                </li>
              )}
              <li className="site-breadcrumb-item">
                {!isLast && item.to ? (
                  <Link to={item.to} className="site-breadcrumb-link">
                    {item.title}
                  </Link>
                ) : !isLast && item.href ? (
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="site-breadcrumb-link">
                    {item.title}
                  </a>
                ) : (
                  <span className={isLast ? "site-breadcrumb-current" : undefined} aria-current={isLast ? "page" : undefined}>
                    {item.title}
                  </span>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
