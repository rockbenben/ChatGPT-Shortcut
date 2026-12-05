import React, { useState } from "react";
import Translate, { translate } from "@docusaurus/Translate";
import { Modal } from "antd";
import { RightOutlined } from "@ant-design/icons";
import clsx from "clsx";
import { LEVELS, MAX_LEVEL, getLevelInfo, LevelName, LevelIcon, type LevelInfo } from "@site/src/components/LevelSystem";
import styles from "./UserAccount.module.css";

/** Level spec card — 48px 可点击等级徽章卡片 + 96px 徽章陈列与 5×2 十级标本 Modal */
const LevelSpecCard: React.FC<{ sharedCount: number }> = ({ sharedCount }) => {
  const levelInfo = getLevelInfo(sharedCount);
  const progressPercent = levelInfo.next ? Math.min(100, Math.round((sharedCount / levelInfo.next) * 100)) : 100;
  const nextLevelInfo: LevelInfo | null = levelInfo.next ? getLevelInfo(levelInfo.next) : null;

  const [modalOpen, setModalOpen] = useState(false);
  const [previewLevel, setPreviewLevel] = useState(levelInfo.level);

  const handleOpen = () => {
    setPreviewLevel(levelInfo.level);
    setModalOpen(true);
  };

  const previewAccent = `var(--site-level-${previewLevel})`;
  const previewThreshold = LEVELS[previewLevel]?.threshold ?? 0;
  const isCurrentPreview = previewLevel === levelInfo.level;
  const isUnlockedPreview = previewLevel <= levelInfo.level;
  const previewProgress = isCurrentPreview
    ? progressPercent
    : isUnlockedPreview
      ? 100
      : previewThreshold > 0
        ? Math.min(100, Math.round((sharedCount / previewThreshold) * 100))
        : 0;

  return (
    <>
      <button
        type="button"
        className={styles.levelTrigger}
        onClick={handleOpen}
        aria-label={translate({ id: "userPage.level.viewTiers", message: "查看全部等级" })}
        style={
          {
            "--level-accent": levelInfo.accentColor,
            "--level-accent-border": `color-mix(in srgb, ${levelInfo.accentColor} 45%, transparent)`,
          } as React.CSSProperties
        }>
        <div className={styles.levelHeader}>
          <div className={styles.levelIdentity}>
            <div className={styles.levelHalo} style={{ color: levelInfo.accentColor }}>
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 999,
                  background: `radial-gradient(circle, color-mix(in srgb, ${levelInfo.accentColor} 20%, transparent) 0%, transparent 72%)`,
                  pointerEvents: "none",
                }}
              />
              <LevelIcon level={levelInfo.level} size={48} strokeWidth={1.5} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
              <div className={styles.levelTitle}>
                <LevelName level={levelInfo.level} />
              </div>
              <div className={styles.levelIndex}>
                <span style={{ color: levelInfo.accentColor, fontWeight: 600 }}>L{String(levelInfo.level).padStart(2, "0")}</span>
                <span style={{ opacity: 0.55 }}> / {String(MAX_LEVEL).padStart(2, "0")}</span>
              </div>
            </div>
          </div>
          <RightOutlined aria-hidden className={styles.rtlFlip} style={{ fontSize: 12, color: "var(--site-color-text-tertiary)", flexShrink: 0 }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{
                width: `${progressPercent}%`,
                background: levelInfo.accentColor,
              }}
            />
          </div>
          {levelInfo.next !== null && nextLevelInfo ? (
            <div className={styles.levelMetaRow}>
              <span
                style={{
                  fontFamily: "var(--site-font-mono)",
                  fontVariantNumeric: "tabular-nums",
                  color: "var(--ifm-color-content-secondary)",
                }}>
                {sharedCount} / {levelInfo.next}
              </span>
              <span style={{ color: "var(--site-color-text-tertiary)", textAlign: "end" }}>
                <Translate id="userPage.level.remainingHint" values={{ count: Math.max(0, levelInfo.next - sharedCount), next: <LevelName level={nextLevelInfo.level} /> }}>
                  {"再公开 {count} 条升「{next}」"}
                </Translate>
              </span>
            </div>
          ) : (
            <div className={styles.levelMetaRow}>
              <span
                style={{
                  fontFamily: "var(--site-font-mono)",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: levelInfo.accentColor,
                  fontWeight: 600,
                }}>
                <Translate id="userPage.level.maxReached">MAX REACHED</Translate>
              </span>
              <span style={{ color: "var(--site-color-text-tertiary)", textAlign: "end" }}>
                <Translate id="userPage.level.sharedCount" values={{ count: sharedCount }}>
                  {"已公开分享 {count} 条提示词"}
                </Translate>
              </span>
            </div>
          )}
        </div>
      </button>

      <Modal
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
        centered
        width={540}
        closable={{ "aria-label": translate({ id: "action.close", message: "关闭" }) }}
        title={<Translate id="userPage.level.viewTiers">查看全部等级</Translate>}>
        <div className={styles.levelModalStage}>
          <div className={styles.levelStageHalo} style={{ color: previewAccent }}>
            <div
              aria-hidden
              className={styles.levelStageRing}
              style={{
                background: `radial-gradient(circle, color-mix(in srgb, ${previewAccent} 22%, transparent) 0%, transparent 72%)`,
                border: `1px solid color-mix(in srgb, ${previewAccent} 24%, transparent)`,
              }}
            />
            <LevelIcon level={previewLevel} size={96} strokeWidth={1.6} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
              <span className={styles.levelStageName}>
                <LevelName level={previewLevel} />
              </span>
              <span
                style={{
                  fontSize: 12,
                  fontFamily: "var(--site-font-mono)",
                  fontVariantNumeric: "tabular-nums",
                  color: previewAccent,
                  fontWeight: 600,
                }}>
                L{String(previewLevel).padStart(2, "0")} / {String(MAX_LEVEL).padStart(2, "0")}
              </span>
            </div>

            <span
              style={{
                fontSize: 11.5,
                padding: "2px 10px",
                borderRadius: 999,
                background: isUnlockedPreview ? `color-mix(in srgb, ${previewAccent} 14%, transparent)` : "var(--ifm-background-surface-color)",
                border: `1px solid ${isUnlockedPreview ? `color-mix(in srgb, ${previewAccent} 32%, transparent)` : "var(--site-color-hairline)"}`,
                color: isUnlockedPreview ? previewAccent : "var(--site-color-text-tertiary)",
                fontWeight: 500,
              }}>
              {isCurrentPreview ? (
                <Translate id="userPage.level.currentBadge">当前</Translate>
              ) : isUnlockedPreview ? (
                <Translate id="userPage.level.unlocked">已解锁</Translate>
              ) : (
                <Translate id="userPage.level.needMore" values={{ count: Math.max(1, previewThreshold - sharedCount) }}>
                  {"再公开 {count} 条解锁"}
                </Translate>
              )}
            </span>
          </div>

          <div className={styles.levelStageProgress}>
            <div className={styles.progressTrack}>
              <div
                className={styles.progressFill}
                style={{
                  width: `${previewProgress}%`,
                  background: previewAccent,
                }}
              />
            </div>

            {isCurrentPreview && levelInfo.next !== null && nextLevelInfo ? (
              <div className={styles.levelMetaRow}>
                <span style={{ fontFamily: "var(--site-font-mono)", fontVariantNumeric: "tabular-nums", color: "var(--ifm-color-content-secondary)" }}>
                  {sharedCount} / {levelInfo.next}
                </span>
                <span style={{ color: "var(--site-color-text-tertiary)" }}>
                  <Translate id="userPage.level.remainingHint" values={{ count: Math.max(0, levelInfo.next - sharedCount), next: <LevelName level={nextLevelInfo.level} /> }}>
                    {"再公开 {count} 条升「{next}」"}
                  </Translate>
                </span>
              </div>
            ) : isCurrentPreview && levelInfo.next === null ? (
              <div className={styles.levelMetaRow}>
                <span
                  style={{
                    fontFamily: "var(--site-font-mono)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: previewAccent,
                    fontWeight: 600,
                  }}>
                  <Translate id="userPage.level.maxReached">MAX REACHED</Translate>
                </span>
                <span style={{ color: "var(--site-color-text-tertiary)" }}>
                  <Translate id="userPage.level.sharedCount" values={{ count: sharedCount }}>
                    {"已公开分享 {count} 条提示词"}
                  </Translate>
                </span>
              </div>
            ) : isUnlockedPreview ? (
              <div className={styles.levelMetaRow}>
                <span style={{ fontFamily: "var(--site-font-mono)", fontVariantNumeric: "tabular-nums", color: previewAccent }}>
                  {previewThreshold === 0 ? "0" : `${previewThreshold}+`}
                </span>
                <span style={{ color: "var(--site-color-text-tertiary)" }}>
                  <Translate id="userPage.level.sharedCount" values={{ count: sharedCount }}>
                    {"已公开分享 {count} 条提示词"}
                  </Translate>
                </span>
              </div>
            ) : (
              <div className={styles.levelMetaRow}>
                <span style={{ fontFamily: "var(--site-font-mono)", fontVariantNumeric: "tabular-nums", color: "var(--ifm-color-content-secondary)" }}>
                  {sharedCount} / {previewThreshold}
                </span>
                <span style={{ color: "var(--site-color-text-tertiary)" }}>
                  <Translate id="userPage.level.needMore" values={{ count: Math.max(1, previewThreshold - sharedCount) }}>
                    {"再公开 {count} 条解锁"}
                  </Translate>
                </span>
              </div>
            )}
          </div>
        </div>

        <p className={styles.roadmapRule}>
          <Translate id="userPage.level.ruleSummary">根据已公开分享的提示词数量自动升级</Translate>
        </p>

        <div className={styles.tierGrid}>
          {LEVELS.map((tier, idx) => {
            const tierAccent = `var(--site-level-${idx})`;
            const isSelected = idx === previewLevel;
            const isCurrent = idx === levelInfo.level;
            const isLocked = idx > levelInfo.level;
            return (
              <button
                key={idx}
                type="button"
                aria-pressed={isSelected}
                className={clsx(styles.tierCell, isLocked && styles.tierCellLocked, isSelected && styles.tierCellSelected)}
                onClick={() => setPreviewLevel(idx)}
                style={
                  isSelected
                    ? {
                        borderColor: `color-mix(in srgb, ${tierAccent} 55%, transparent)`,
                        background: `color-mix(in srgb, ${tierAccent} 12%, var(--site-color-preview-bg))`,
                      }
                    : isCurrent
                      ? {
                          borderColor: `color-mix(in srgb, ${tierAccent} 30%, transparent)`,
                        }
                      : undefined
                }>
                <span aria-hidden style={{ color: tierAccent, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <LevelIcon level={idx} size={28} strokeWidth={1.5} />
                </span>
                <span className={styles.tierCellName} style={isSelected || isCurrent ? { color: tierAccent } : undefined}>
                  <LevelName level={idx} />
                </span>
                <span className={styles.tierCellMeta}>
                  L{String(idx).padStart(2, "0")} · {tier.threshold === 0 ? "0" : `${tier.threshold}+`}
                </span>
              </button>
            );
          })}
        </div>
      </Modal>
    </>
  );
};

export default LevelSpecCard;
