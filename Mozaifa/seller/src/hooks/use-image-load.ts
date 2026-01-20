import { useCallback, useEffect, useState } from "react";

type ImageStatus = {
  loaded: boolean;
  error: boolean;
};

export function useImageLoad(src?: string | string[]) {
  const isMultiple = Array.isArray(src);

  const [status, setStatus] = useState<ImageStatus | ImageStatus[]>(() => {
    if (!src) return { loaded: false, error: false };

    if (isMultiple) {
      return src.map(() => ({ loaded: false, error: false }));
    }

    return { loaded: false, error: false };
  });

  // Reset when src changes
  useEffect(() => {
    if (!src) return;

    if (isMultiple) {
      setStatus(src.map(() => ({ loaded: false, error: false })));
    } else {
      setStatus({ loaded: false, error: false });
    }
  }, [src, isMultiple]);

  const handleLoad = useCallback(
    (index?: number) => {
      setStatus((prev) => {
        if (!isMultiple) {
          return { loaded: true, error: false };
        }

        const next = [...(prev as ImageStatus[])];
        next[index!] = { loaded: true, error: false };
        return next;
      });
    },
    [isMultiple]
  );

  const handleError = useCallback(
    (index?: number) => {
      setStatus((prev) => {
        if (!isMultiple) {
          return { loaded: false, error: true };
        }

        const next = [...(prev as ImageStatus[])];
        next[index!] = { loaded: false, error: true };
        return next;
      });
    },
    [isMultiple]
  );

  const allLoaded =
    isMultiple && (status as ImageStatus[]).every((s) => s.loaded);

  return {
    status,
    allLoaded,
    onLoad: handleLoad,
    onError: handleError,
  };
}
