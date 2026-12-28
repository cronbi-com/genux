import { useState } from 'react';
import GenUXIcon from './GenUXIcon';

/** Row-sized picture. GenUXImage needs room for its retry action, so a missing or broken source
    falls back to an icon box here. */
export default function Thumbnail({ src, alt = '' }: { src?: string; alt?: string }) {
  const [failed, setFailed] = useState<string>();
  const usable = !!src?.trim() && failed !== src;
  return (
    <span className="genux-thumbnail" data-fallback={usable ? undefined : true}>
      {usable ? (
        <img
          // A server-rendered image can fail before hydration attaches onError.
          ref={node => {
            if (node?.complete && node.naturalWidth === 0 && node.currentSrc) setFailed(src);
          }}
          src={src}
          alt={alt}
          width={64}
          height={64}
          decoding="async"
          draggable={false}
          onError={() => setFailed(src)}
        />
      ) : (
        <GenUXIcon name="squares-four" />
      )}
    </span>
  );
}
