/**
 * 按当前 UI 语言（中文 / 非中文）选择外链地址的导航项。
 *
 * 适用于只有中/英两语的目标站点（如 free-llm-intel、365 开源项目）：
 * 传入 zhHref / enHref，中文（zh-Hans / zh-Hant）落中文入口，其余语言一律落英文入口，
 * 避免非中文界面点进去落到中文页或被目标站按浏览器语言拉回中文。
 */
import React from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import DefaultNavbarItem from "@theme/NavbarItem/DefaultNavbarItem";
import type { Props as DefaultNavbarItemProps } from "@theme/NavbarItem/DefaultNavbarItem";

type Props = DefaultNavbarItemProps & {
  zhHref: string;
  enHref: string;
};

export default function LocaleHrefNavbarItem({
  zhHref,
  enHref,
  ...props
}: Props) {
  const { i18n } = useDocusaurusContext();
  // 本站中文 locale 只有 zh-Hans / zh-Hant，startsWith("zh") 已全覆盖
  const href = i18n.currentLocale.startsWith("zh") ? zhHref : enHref;
  return <DefaultNavbarItem {...props} href={href} />;
}
