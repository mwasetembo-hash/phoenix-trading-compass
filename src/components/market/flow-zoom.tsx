import type { ReactNode } from "react";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";

export default function FlowZoom({ children }: { children: ReactNode }) {
  return <TransformWrapper minScale={0.45} maxScale={3} fitOnInit="contain" wheel={{ step: 0.06 }} doubleClick={{ disabled: true }}>
    {({ zoomIn, zoomOut, resetTransform }) => <>
      <div className="flow-zoom-controls"><button aria-label="Zoom in diagram" onClick={() => zoomIn(0.15)}>+</button><button aria-label="Zoom out diagram" onClick={() => zoomOut(0.15)}>−</button><button aria-label="Reset diagram zoom" onClick={() => resetTransform()}>Reset</button><span>Scroll or pinch to zoom · drag to pan</span></div>
      <TransformComponent wrapperClass="flow-zoom-window" contentClass="flow-zoom-content">{children}</TransformComponent>
    </>}
  </TransformWrapper>;
}