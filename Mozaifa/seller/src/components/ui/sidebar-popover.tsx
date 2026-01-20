"use client";

import { cn } from "@/lib/utils";
import React, { useState, useRef } from "react";
import {
  useFloating,
  offset,
  flip,
  shift,
  autoUpdate,
  size,
  Placement,
} from "@floating-ui/react";
import { createPortal } from "react-dom";
import Link from "next/link";
import clsx from "clsx";

type CustomPosition =
  | "top"
  | "top-left"
  | "top-right"
  | "bottom"
  | "bottom-left"
  | "bottom-right"
  | "left"
  | "left-top"
  | "left-bottom"
  | "right"
  | "right-top"
  | "right-bottom";

const mapToFloatingPlacement = (pos: CustomPosition): Placement => {
  const map: Record<CustomPosition, Placement> = {
    top: "top",
    "top-left": "top-start",
    "top-right": "top-end",
    bottom: "bottom",
    "bottom-left": "bottom-start",
    "bottom-right": "bottom-end",
    left: "left",
    "left-top": "left-start",
    "left-bottom": "left-end",
    right: "right",
    "right-top": "right-start",
    "right-bottom": "right-end",
  };
  return map[pos];
};
interface DataProps {
  title: string;
  url: string;
  isActive?: boolean;
  external?: boolean;
}
interface PopoverProps {
  children: React.ReactElement;
  data: DataProps[];
  position?: CustomPosition;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  width?: number | string;
  maxWidth?: number | string;
  maxHeight?: number | string;
  popoverClassName?: string;
  offset?: number;
  className?: string;
  portal?: boolean;
}

const DEFAULT_POPOVER_WIDTH = 222;
const DEFAULT_OFFSET = 6;

export function SidebarPopover({
  children,
  data,
  position = "top",
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  width = DEFAULT_POPOVER_WIDTH,
  maxWidth,
  maxHeight,
  popoverClassName = "",
  offset: offsetValue = DEFAULT_OFFSET,
  className,
  portal = true,
}: PopoverProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;
  const isHovering = useRef(false);

  const { x, y, strategy, refs } = useFloating({
    placement: mapToFloatingPlacement(position),
    middleware: [
      offset(offsetValue),
      flip(),
      shift({ padding: 16 }),
      size({
        apply({ elements }) {
          Object.assign(elements.floating.style, {
            width: typeof width === "number" ? `${width}px` : width,
            maxWidth: typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
            maxHeight:
              typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
          });
        },
      }),
    ],
    whileElementsMounted: autoUpdate,
    open: isOpen,
    onOpenChange: (open) => {
      if (!isControlled) setUncontrolledOpen(open);
      onOpenChange?.(open);
    },
  });

  const setOpen = (open: boolean) => {
    if (!isControlled) setUncontrolledOpen(open);
    onOpenChange?.(open);
  };

  const handleMouseEnter = () => {
    isHovering.current = true;
    setOpen(true);
  };

  const handleMouseLeave = () => {
    isHovering.current = false;
    setTimeout(() => {
      if (!isHovering.current) {
        setOpen(false);
      }
    }, 5);
  };

  const triggerProps: React.HTMLAttributes<HTMLElement> & {
    ref: React.Ref<HTMLElement>;
    "aria-haspopup": "true";
    "aria-expanded": boolean;
  } = {
    ref: refs.setReference,
    "aria-haspopup": "true",
    "aria-expanded": isOpen,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
  };

  const triggerElement = React.cloneElement(children, triggerProps);

  const popoverStyle: React.CSSProperties = {
    position: strategy,
    top: y ?? 0,
    left: x ?? 0,
    zIndex: 50,
    width: typeof width === "number" ? `${width}px` : width,
    maxWidth: typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
    maxHeight: typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
  };

  const popoverContent = (
    <div
      ref={refs.setFloating}
      style={popoverStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="listbox"
      tabIndex={-1}
      className={cn(
        "bg-white rounded-none shadow-none border border-gray-200",
        popoverClassName,
        className
      )}
    >
      <div className="text-sm text-gray-800">
        {data.map((item, index) => (
          <Link
            href={item.url}
            target={item.external ? "_blank" : "_self"}
            key={index}
            className={clsx(" text-[13px] font-sans hover:text-rose-400", {
              "text-rose-400 ": item.isActive,
            })}
            title={item.title}
            onClick={() => setOpen(false)}
          >
            <div className="p-2 px-4">{item.title}</div>
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {triggerElement}
      {isOpen &&
        (portal ? createPortal(popoverContent, document.body) : popoverContent)}
    </>
  );
}

export default SidebarPopover;
