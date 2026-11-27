import React, { Suspense, useState } from "react";
import { Button } from "antd";
import { ShareAltOutlined } from "@ant-design/icons";
import Translate from "@docusaurus/Translate";
import { lazyOptional } from "@site/src/utils/lazyRetry";

const SharePopoverTrigger = lazyOptional(() =>
  import("./ShareButtons").then((m) => ({ default: m.SharePopoverTrigger })),
);

interface SharePopoverButtonProps {
  shareUrl: string;
  title: string;
  placement?: "topLeft" | "topRight";
  block?: boolean;
}

/**
 * Lazy-mounts Ant Design Popover and ShareButtons only after the user clicks Share,
 * keeping Popover / ShareButtons code out of detail route initial chunks.
 */
export function SharePopoverButton({ shareUrl, title, placement = "topRight", block = false }: SharePopoverButtonProps) {
  const [activated, setActivated] = useState(false);

  const staticButton = (
    <Button icon={<ShareAltOutlined />} className="comp-sheet-share-btn" block={block} onClick={() => setActivated(true)}>
      <Translate id="action.share">分享</Translate>
    </Button>
  );

  if (!activated) {
    return staticButton;
  }

  return (
    <Suspense fallback={staticButton}>
      <SharePopoverTrigger shareUrl={shareUrl} title={title} placement={placement} block={block} />
    </Suspense>
  );
}
