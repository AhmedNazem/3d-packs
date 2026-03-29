import { useEffect, useState } from 'react';
import { getGPUTier } from 'detect-gpu';
import type { QualityTier } from '../lib/qualityTiers';

export function useQualityTier(): QualityTier {
  const [tier, setTier] = useState<QualityTier>('medium');

  useEffect(() => {
    (async () => {
      try {
        const gpuTier = await getGPUTier();
        if (gpuTier.tier === 1 || (gpuTier.fps && gpuTier.fps < 30)) {
          setTier('low');
        } else if (gpuTier.tier === 3) {
          setTier('high');
        } else {
          setTier('medium');
        }
      } catch {
        setTier('medium'); // fallback
      }
    })();
  }, []);

  return tier;
}
