import React, { useCallback, useMemo } from "react";
import { Flex } from "antd";
import clsx from "clsx";
import { HeartOutlined, HeartFilled, FireOutlined } from "@ant-design/icons";
import { BasePromptCard, ClampBox, PromptSourceLink } from "./Base";
import Link from "@docusaurus/Link";
import { translate } from "@docusaurus/Translate";
import { IconAction } from "@site/src/components/IconAction";
import { CopyButton } from "@site/src/components/CopyButton";
import type { OpenPrompt } from "./types";
import { isCardLocale, type CardData } from "@site/src/api/homepage";
import styles from "./styles.module.css";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { formatCompactNumber } from "@site/src/utils/formatters";
import { PromptRemark } from "./PromptRemark";
import { PromptCardTag } from "./PromptCardTag";

interface DataCardProps {
  onOpenModal?: OpenPrompt;
  data: CardData;
  copyCount?: number;
  isFavorite?: boolean;
  isLoggedIn?: boolean;
  onToggleFavorite?: (id: number, isComm: boolean) => void;
}

const DataCardComponent = ({ data: user, copyCount, isFavorite, isLoggedIn, onToggleFavorite, onOpenModal }: DataCardProps) => {
  const { i18n } = useDocusaurusContext();
  const currentLanguage = isCardLocale(i18n.currentLocale) ? i18n.currentLocale : "zh-Hans";

  const userInfo = useMemo(() => {
    const langData = user[currentLanguage] ?? user["zh-Hans"];
    if (langData && typeof langData === "object") {
      return {
        title: langData.title,
        remark: langData.remark,
        prompt: langData.prompt,
        description: langData.description,
      };
    }
    return {
      title: user.title || "",
      remark: user.remark || "",
      prompt: user.description || user.prompt || "",
      description: user.description || "",
    };
  }, [user, currentLanguage]);

  const handleCardClick = useCallback(() => {
    onOpenModal?.({
      id: user.id,
      title: userInfo.title,
      prompt: userInfo.prompt,
      description: userInfo.description,
      remark: userInfo.remark,
      tags: user.tags,
      website: user.website,
      copyCount: copyCount,
      detailUrl: `/prompt/${user.id}`,
      trackingId: user.id,
    });
  }, [onOpenModal, user.id, userInfo, user.tags, user.website, copyCount]);

  const handleToggleFav = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onToggleFavorite?.(user.id, false);
    },
    [onToggleFavorite, user.id],
  );

  const hasRemark = Boolean(userInfo.remark?.trim());

  return (
    <BasePromptCard
      title={
        <h3 className={clsx(styles.cardTitle, styles.clampLines, styles.clamp2)}>
          <Link href={`/prompt/${user.id}`} className={styles.showcaseCardLink} onClick={(e) => e.stopPropagation()}>
            {userInfo.title}
          </Link>
        </h3>
      }
      titleExtra={
        copyCount !== undefined && (
          <span className={styles.cardStat}>
            <FireOutlined aria-hidden />
            <span>{formatCompactNumber(copyCount)}</span>
          </span>
        )
      }
      footer={
        <>
          <Flex align="center" gap={4} style={{ flex: 1, minWidth: 0, overflow: "hidden" }}>
            <PromptCardTag tags={user.tags} muted maxVisible={2} />
            <PromptSourceLink href={user.website} />
          </Flex>
          <Flex align="center" gap={4} style={{ flexShrink: 0 }}>
            {isLoggedIn && onToggleFavorite && (
              <IconAction
                key="fav"
                size="small"
                label={isFavorite ? translate({ id: "action.removeFavorite", message: "从收藏中移除" }) : translate({ id: "common.favorites", message: "收藏" })}
                icon={isFavorite ? <HeartFilled style={{ color: "var(--site-color-svg-icon-favorite)" }} /> : <HeartOutlined />}
                onClick={handleToggleFav}
              />
            )}
            <CopyButton key="copy" text={userInfo.prompt} trackingId={user.id} variant="iconOnly" size="small" />
          </Flex>
        </>
      }
      onCardClick={handleCardClick}>
      <PromptRemark remark={userInfo.remark} />
      <div className={hasRemark ? styles.promptBodyAfterRemark : undefined}>
        <ClampBox>
          <p className={clsx(styles.cardBody, hasRemark ? styles.cardBodyMuted : styles.cardBodyPrimary, styles.clampLines, hasRemark ? styles.clamp3 : styles.clamp4)}>
            {userInfo.prompt}
          </p>
        </ClampBox>
      </div>
    </BasePromptCard>
  );
};

export const DataCard = React.memo(DataCardComponent);
