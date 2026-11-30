import React, { Suspense } from "react";
import { lazyOptional } from "@site/src/utils/lazyRetry";
import { useAdsArmed } from "@site/src/utils/deferredAds";

const AdComponent = lazyOptional(() => import("./AdComponent"));

export function TransverseAdSlot({ style }: { style?: React.CSSProperties }) {
  const armed = useAdsArmed();

  // 广告未填充、脚本失败或分块加载失败时，保留已经绘制的空间。
  // 延迟到首次交互或 load 空闲后再挂载 AdComponent，避免首屏 FCP/LCP 与 AdSense 争抢带宽与主线程。
  return (
    <div className="ad-slot-transverse" style={style}>
      {armed && (
        <Suspense fallback={null}>
          <AdComponent type="transverse" />
        </Suspense>
      )}
    </div>
  );
}
