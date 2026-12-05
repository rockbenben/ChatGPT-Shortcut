import React, { useState } from "react";
import Translate from "@docusaurus/Translate";
import { Button, Popconfirm, Typography } from "antd";
import { DownloadOutlined, ImportOutlined, DeleteOutlined } from "@ant-design/icons";
import clsx from "clsx";
import styles from "./UserAccount.module.css";

const { Text } = Typography;

interface DataManagementCardProps {
  canExport: boolean;
  promptCount?: number;
  favoriteCount?: number;
  importing: boolean;
  onExport: () => void;
  onImportClick: () => void;
  onImportFile?: (file: File) => void;
  onClearCache: () => void;
}

/** 数据管理卡片：导出 / 拖放或点击导入 / 清除缓存三行 */
const DataManagementCard: React.FC<DataManagementCardProps> = ({
  canExport,
  promptCount,
  favoriteCount,
  importing,
  onExport,
  onImportClick,
  onImportFile,
  onClearCache,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = "copy";
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    if (e.currentTarget.contains(e.relatedTarget as Node)) return;
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (importing || !onImportFile) return;
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      onImportFile(file);
    }
  };

  return (
    <section className={styles.sectionBlock}>
      <h2 className={styles.sectionHeading}>
        <Translate id="title.dataManagement">数据管理</Translate>
      </h2>
      <div className={styles.sheetCard}>
        {/* Export Prompts */}
        <div className={styles.settingRow}>
          <div className={styles.settingInfo}>
            <span className={styles.settingTitle}>
              <Translate id="button.exportPrompts">导出提示词</Translate>
            </span>
            <span className={styles.settingDesc}>
              {!canExport ? (
                <Translate id="userPage.export.empty">暂无可导出的提示词或收藏</Translate>
              ) : promptCount !== undefined && favoriteCount !== undefined ? (
                <Translate id="userPage.export.summary" values={{ prompts: promptCount, favorites: favoriteCount }}>
                  {"包含 {prompts} 条提示词和 {favorites} 条收藏，导出为 JSON 备份"}
                </Translate>
              ) : (
                <Translate id="description.exportPrompts.short">导出为 JSON 文件，方便备份</Translate>
              )}
            </span>
          </div>
          <div className={styles.settingAction}>
            <Button icon={<DownloadOutlined />} onClick={onExport} disabled={!canExport}>
              <Translate id="button.export">导出数据</Translate>
            </Button>
          </div>
        </div>

        {/* Import Prompts (supports drag-and-drop JSON) */}
        <div
          className={clsx(styles.settingRow, isDragging && styles.dropRowActive)}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}>
          <div className={styles.settingInfo}>
            <span className={styles.settingTitle}>
              <Translate id="button.importPrompts">导入提示词</Translate>
            </span>
            <span className={styles.settingDesc}>
              {isDragging ? (
                <Translate id="userPage.import.dropHint">松开鼠标即可导入 JSON 文件</Translate>
              ) : (
                <Translate id="userPage.import.hint">从 JSON 文件导入或拖放至此，自动合并新增内容与收藏</Translate>
              )}
            </span>
          </div>
          <div className={styles.settingAction}>
            <Button icon={<ImportOutlined />} loading={importing} onClick={onImportClick}>
              <Translate id="button.import">导入数据</Translate>
            </Button>
          </div>
        </div>

        {/* Clear Cache */}
        <div className={styles.settingRow}>
          <div className={styles.settingInfo}>
            <span className={styles.settingTitle}>
              <Translate id="button.clearCache">清除缓存</Translate>
            </span>
            <span className={styles.settingDesc}>
              <Translate id="description.clearCache.short">刷新本地缓存数据</Translate>
            </span>
          </div>
          <div className={styles.settingAction}>
            <Popconfirm
              title={<Translate id="modal.clearCache.title">确认清除缓存？</Translate>}
              description={
                <Text type="warning">
                  <Translate id="modal.clearCache.warning">清除后将重新加载所有数据</Translate>
                </Text>
              }
              onConfirm={onClearCache}
              okText={<Translate id="button.confirmClear">确认清除</Translate>}
              okButtonProps={{ danger: true }}
              cancelText={<Translate id="action.cancel">取消</Translate>}
              placement="topRight">
              <Button icon={<DeleteOutlined />}>
                <Translate id="button.clearAllCache">清除所有缓存</Translate>
              </Button>
            </Popconfirm>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataManagementCard;
