import { WidgetCardBody } from './WidgetCardBody';
import { WidgetCardChart } from './WidgetCardChart';
import { WidgetCardValue } from './WidgetCardValue';
import type { IconProps } from '../../../types/icon';

/**
 * WidgetCard: A composite 3D component representing a modern UI card widget.
 * Features a glossy base, animated chart, and pulsing value badge.
 * Adheres to Yara's "Senior 3D Designer" quality standards.
 */
export function WidgetCard(props: Partial<IconProps>) {
  return (
    <group>
      <WidgetCardBody {...props} />
      <WidgetCardChart {...props} />
      <WidgetCardValue {...props} />
    </group>
  );
}

export { WidgetCardBody, WidgetCardChart, WidgetCardValue };
