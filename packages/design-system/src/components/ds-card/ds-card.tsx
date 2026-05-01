import { Component, Host, Prop, h } from '@stencil/core';

export type CardElevation = 'flat' | 'raised' | 'floating';

/**
 * @component ds-card
 * @description Surface container with optional header, body and footer slots.
 */
@Component({
  tag: 'ds-card',
  styleUrl: 'ds-card.css',
  shadow: true,
})
export class DsCard {
  @Prop() elevation: CardElevation = 'raised';
  @Prop() padding: string = 'md';
  @Prop() hoverable: boolean = false;
  @Prop() bordered: boolean = true;

  render() {
    return (
      <Host>
        <div
          class={{
            'ds-card': true,
            [`ds-card--${this.elevation}`]: true,
            [`ds-card--padding-${this.padding}`]: true,
            'ds-card--hoverable': this.hoverable,
            'ds-card--bordered': this.bordered,
          }}
        >
          <slot name="header" />
          <div class="ds-card__body">
            <slot />
          </div>
          <slot name="footer" />
        </div>
      </Host>
    );
  }
}
