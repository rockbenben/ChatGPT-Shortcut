import { useDiscardChanges } from "../useDiscardChanges";
import React, { useRef, useState } from "react";
import Translate, { translate } from "@docusaurus/Translate";
import { Button, Modal, Input, Flex, Popover } from "antd";
import { PlusOutlined, DeleteOutlined, TagOutlined } from "@ant-design/icons";
import { EmptyState } from "@site/src/components/EmptyState";
import type { CustomTag } from "./types";
import { PRESET_TAG_COLORS, resolveTagDotColor } from "./tagColors";

const Swatch = ({ color, active = false, size = 18 }: { color: string; active?: boolean; size?: number }) => (
  <span
    aria-hidden
    style={{
      display: "inline-block",
      width: size,
      height: size,
      borderRadius: "50%",
      background: resolveTagDotColor(color),
      border: active ? "2px solid var(--ifm-color-content)" : "1px solid var(--site-color-hairline)",
      boxShadow: active ? "0 0 0 2px var(--site-color-card-background)" : undefined,
      flexShrink: 0,
    }}
  />
);

const ColorSelector = ({
  value,
  onChange,
  colorLabel,
}: {
  value: string;
  onChange: (color: string) => void;
  colorLabel: string;
}) => {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const initialColor = useRef<HTMLButtonElement>(null);
  const selected = PRESET_TAG_COLORS.find((color) => color === value) ?? PRESET_TAG_COLORS[0];
  const close = () => {
    setPopoverOpen(false);
    trigger.current?.focus();
  };

  return (
    <Popover
      trigger="click"
      open={popoverOpen}
      onOpenChange={setPopoverOpen}
      afterOpenChange={(open) => {
        if (open) initialColor.current?.focus();
      }}
      placement="bottomLeft"
      content={
        <div
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.stopPropagation();
              close();
            }
          }}
          style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8, padding: 2 }}>
          {PRESET_TAG_COLORS.map((color) => (
            <button
              key={color}
              ref={color === selected ? initialColor : undefined}
              type="button"
              aria-label={color}
              aria-pressed={value === color}
              onClick={() => {
                onChange(color);
                close();
              }}
              style={{
                background: "none",
                border: 0,
                padding: 2,
                lineHeight: 0,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
              }}>
              <Swatch color={color} active={value === color} size={22} />
            </button>
          ))}
        </div>
      }>
      <button
        type="button"
        ref={trigger}
        aria-expanded={popoverOpen}
        aria-label={colorLabel}
        style={{
          background: "transparent",
          border: "1px solid var(--site-color-hairline)",
          borderRadius: 8,
          width: 32,
          height: 32,
          padding: 0,
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}>
        <Swatch color={value} size={16} />
      </button>
    </Popover>
  );
};

const TagManagerModal: React.FC<{
  onClose: () => void;
  tags: CustomTag[];
  onSave: (before: CustomTag[], tags: CustomTag[]) => Promise<boolean>;
}> = ({ onClose, tags, onSave }) => {
  // 草稿和冲突校验都以打开时的定义为准，跨页同步不能替换基线。
  const [before] = useState(tags);
  const [localTags, setLocalTags] = useState(before);
  const [newTagName, setNewTagName] = useState("");
  const [newTagColor, setNewTagColor] = useState<string>(PRESET_TAG_COLORS[4]);
  const [saving, setSaving] = useState(false);
  const colorLabel = translate({ id: "myspace.tagManager.color", message: "标签颜色" });

  const newTag = (): CustomTag => ({
    id: `tag_${Date.now()}`,
    name: newTagName.trim(),
    color: newTagColor,
    order: localTags.length,
  });

  const dirty = Boolean(newTagName.trim()) || before.length !== localTags.length ||
    localTags.some((tag, i) => tag.id !== before[i].id || tag.name !== before[i].name || tag.color !== before[i].color);
  const requestClose = useDiscardChanges(onClose, dirty);
  const names = localTags.map((tag) => tag.name.trim().normalize().toLowerCase());
  const duplicate = (index: number) => !!names[index] && names.indexOf(names[index]) !== names.lastIndexOf(names[index]);
  const duplicateNew = !!newTagName.trim() && names.includes(newTagName.trim().normalize().toLowerCase());
  const hasDuplicate = duplicateNew || names.some((_, i) => duplicate(i));

  const handleAddTag = () => {
    if (!newTagName.trim() || duplicateNew || saving) return;
    setLocalTags([...localTags, newTag()]);
    setNewTagName("");
    const currentIndex = PRESET_TAG_COLORS.indexOf(newTagColor as (typeof PRESET_TAG_COLORS)[number]);
    setNewTagColor(PRESET_TAG_COLORS[(currentIndex + 1) % PRESET_TAG_COLORS.length]);
  };

  const handleDeleteTag = (tagId: string) => {
    setLocalTags(localTags.filter((t) => t.id !== tagId));
  };

  const handleUpdateTagName = (tagId: string, name: string) => {
    setLocalTags(localTags.map((t) => (t.id === tagId ? { ...t, name } : t)));
  };

  const handleUpdateTagColor = (tagId: string, color: string) => {
    setLocalTags(localTags.map((t) => (t.id === tagId ? { ...t, color } : t)));
  };

  const hasEmptyTagName = localTags.some((t) => !t.name.trim());

  const handleSave = async () => {
    if (saving || hasEmptyTagName || hasDuplicate) return;
    const normalized = localTags.map((t, index) => ({ ...t, name: t.name.trim(), order: index }));
    if (newTagName.trim()) normalized.push(newTag());
    setSaving(true);
    try {
      if (await onSave(before, normalized)) onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      centered
      className="tag-editor-modal"
      classNames={{ body: "keyboard-scroll" }}
      styles={{ header: { paddingInlineEnd: 36, overflowWrap: "anywhere" } }}
      title={<Translate id="myspace.tagManager.title">管理自定义标签</Translate>}
      open
      confirmLoading={saving}
      footer={(buttons) => (
        <>
          {(hasEmptyTagName || hasDuplicate) && (
            <div role="alert" className="tag-error">
              <button type="button" onClick={(event) => {
                const fields = event.currentTarget.closest(".ant-modal")?.querySelectorAll<HTMLInputElement>('input[aria-invalid="true"]');
                const target = Array.from(fields ?? []).find((field) => !hasEmptyTagName || !field.value.trim());
                target?.focus();
              }}>
                {hasEmptyTagName
                  ? <Translate id="tag.required">请输入标签名称</Translate>
                  : <Translate id="tag.duplicate">标签名称重复，请换个名称</Translate>}
              </button>
            </div>
          )}
          {buttons}
        </>
      )}
      okButtonProps={{ disabled: hasEmptyTagName || hasDuplicate }}
      cancelButtonProps={{ disabled: saving }}
      mask={{ closable: !saving && !dirty }}
      keyboard={!saving}
      onCancel={() => {
        if (!saving) requestClose();
      }}
      onOk={handleSave}
      okText={<Translate id="action.save">保存</Translate>}
      cancelText={<Translate id="action.cancel">取消</Translate>}>
      <fieldset disabled={saving} style={{ display: "flex", flexDirection: "column", gap: 16, border: 0, margin: "12px 0 0", padding: 0, minWidth: 0 }}>
        <Flex gap="small" align="center">
          <ColorSelector value={newTagColor} onChange={setNewTagColor} colorLabel={colorLabel} />
          <Input
            aria-label={translate({ id: "myspace.tagManager.namePlaceholder", message: "标签名称" })}
            placeholder={translate({ id: "myspace.tagManager.namePlaceholder", message: "标签名称" })}
            value={newTagName}
            aria-invalid={duplicateNew}
            status={duplicateNew ? "error" : undefined}
            onChange={(e) => setNewTagName(e.target.value)}
            onPressEnter={handleAddTag}
            style={{ flex: 1 }}
          />
          <Button
            type="primary"
            className="tag-manager-add"
            icon={<PlusOutlined />}
            aria-label={translate({ id: "action.add", message: "添加" })}
            onClick={handleAddTag}
            disabled={!newTagName.trim() || duplicateNew || saving}
          >
            <span className="tag-manager-add-label">
              <Translate id="action.add">添加</Translate>
            </span>
          </Button>
        </Flex>

        <div className="tag-editor-list">
          {localTags.map((tag, index) => (
            <Flex
              key={tag.id}
              align="center"
              gap="small"
              style={{
                padding: "4px 8px",
                borderRadius: 10,
                background: "var(--site-color-preview-bg)",
                border: "1px solid var(--site-color-hairline)",
              }}>
              <ColorSelector value={tag.color} onChange={(color) => handleUpdateTagColor(tag.id, color)} colorLabel={colorLabel} />
              <Input
                variant="borderless"
                aria-invalid={!tag.name.trim() || duplicate(index)}
                status={!tag.name.trim() || duplicate(index) ? "error" : undefined}
                value={tag.name}
                onChange={(e) => handleUpdateTagName(tag.id, e.target.value)}
                aria-label={translate({ id: "myspace.tagManager.namePlaceholder", message: "标签名称" })}
                style={{ flex: 1, paddingInline: 4 }}
              />
              <Button
                type="text"
                icon={<DeleteOutlined />}
                size="small"
                aria-label={translate({ id: "action.delete", message: "删除" })}
                onClick={() => handleDeleteTag(tag.id)}
                style={{ color: "var(--site-color-text-tertiary)" }}
              />
            </Flex>
          ))}
          {localTags.length === 0 && (
            <EmptyState
              compact
              icon={<TagOutlined />}
              title={<Translate id="myspace.tagManager.empty">暂无自定义标签</Translate>}
              description={<Translate id="myspace.tagManager.emptyHint">在上面输入名称、选个颜色，就能建第一个标签</Translate>}
            />
          )}
        </div>
      </fieldset>
    </Modal>
  );
};

export default TagManagerModal;
