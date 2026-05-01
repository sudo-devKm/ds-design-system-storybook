import { Component, Host, Prop, h } from '@stencil/core';

export type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
export type BadgeSize = 'sm' | 'md' | 'lg';

/**
 * @component ds-badge
 * @description Status badge for labels, tags and counts.
 */
@Component({
  tag: 'ds-badge',
  styleUrl: 'ds-badge.css',
  shadow: true,
})
export class DsBadge {
  @Prop() variant: BadgeVariant = 'primary';
  @Prop() size: BadgeSize = 'md';
  @Prop() pill: boolean = false;
  @Prop() dot: boolean = false;

  render() {
    return (
      <Host>
        <span
          class={{
            'ds-badge': true,
            [`ds-badge--${this.variant}`]: true,
            [`ds-badge--${this.size}`]: true,
            'ds-badge--pill': this.pill,
          }}
        >
          {this.dot && <span class="ds-badge__dot" />}
          <slot />
        </span>
      </Host>
    );
  }
}
