import React, { useState, useEffect, useId, useRef } from "react";
import { Button, Modal, Popover, Spin } from "antd";
import { ShareAltOutlined } from "@ant-design/icons";
import Translate, { translate } from "@docusaurus/Translate";
import { retryImport } from "@site/src/utils/lazyRetry";

interface SharePopoverButtonProps {
  shareUrl?: string;
  title: string;
  placement?: "topLeft" | "topRight";
  block?: boolean;
}

export function SharePopoverButton({ shareUrl, title, placement = "topRight", block = false }: SharePopoverButtonProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [SharePanel, setSharePanel] = useState<typeof import("./ShareButtons").default>();

  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px), (max-height: 580px)");
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const trigger = useRef<React.ComponentRef<typeof Button>>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open || compact) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (document.getElementById(panelId)?.contains(document.activeElement)) trigger.current?.focus();
      setOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [open, panelId]);

  async function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen || SharePanel || loading) return;

    setLoading(true);
    try {
      const { default: Panel } = await retryImport(() => import("./ShareButtons"));
      setSharePanel(() => Panel);
    } catch (error) {
      console.error("Failed to load sharing controls:", error);
      setOpen(false);
    } finally {
      setLoading(false);
    }
  }

  const panel = (
    <div id={panelId}>
      {SharePanel ? <SharePanel shareUrl={shareUrl ?? window.location.href} title={title} /> : <Spin size="small" />}
    </div>
  );
  const button = (
    <Button
      ref={trigger}
      icon={<ShareAltOutlined aria-hidden />}
      className="comp-sheet-share-btn"
      block={block}
      aria-expanded={open}
      aria-controls={open ? panelId : undefined}
      aria-haspopup={compact ? "dialog" : undefined}
      onClick={compact ? () => handleOpenChange(true) : undefined}
      aria-label={translate({ id: "action.share", message: "分享链接" })}>
      <Translate id="action.share">分享链接</Translate>
    </Button>
  );

  if (compact) {
    return (
      <>
        {button}
        <Modal
          open={open}
          onCancel={() => setOpen(false)}
          rootClassName="share-sheet"
          width={520}
          footer={null}
          title={<Translate id="action.share">分享链接</Translate>}
          closable={{ "aria-label": translate({ id: "action.close", message: "关闭" }) }}>
          {panel}
        </Modal>
      </>
    );
  }

  return (
    <Popover trigger="click" placement={placement} open={open} onOpenChange={handleOpenChange} content={panel}>
      {button}
    </Popover>
  );
}
