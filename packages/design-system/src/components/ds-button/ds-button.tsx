import { Component, Host, Prop, Event, EventEmitter, h } from '@stencil/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * @component ds-button
 * @description A versatile button component supporting multiple variants and sizes.
 */
@Component({
  tag: 'ds-button',
  styleUrl: 'ds-button.css',
  shadow: true,
})
export class DsButton {
  /** Visual style variant */
  @Prop() variant: ButtonVariant = 'primary';

  /** Size of the button */
  @Prop() size: ButtonSize = 'md';

  /** Disabled state */
  @Prop({ reflect: true }) disabled: boolean = false;

  /** Loading state — shows spinner and disables interaction */
  @Prop() loading: boolean = false;

  /** Makes button fill its container width */
  @Prop() fullWidth: boolean = false;

  /** Icon to render on the left (slot name or inline SVG string) */
  @Prop() iconLeft: string;

  /** Icon to render on the right */
  @Prop() iconRight: string;

  /** Accessible label (use when no text content) */
  @Prop() ariaLabel: string;

  /** Emits when the button is clicked */
  @Event() dsClick: EventEmitter<MouseEvent>;

  private handleClick = (e: MouseEvent) => {
    if (!this.disabled && !this.loading) {
      this.dsClick.emit(e);
    }
  };

  render() {
    const classes = {
      'ds-button': true,
      [`ds-button--${this.variant}`]: true,
      [`ds-button--${this.size}`]: true,
      'ds-button--loading': this.loading,
      'ds-button--full-width': this.fullWidth,
      'ds-button--disabled': this.disabled || this.loading,
    };

    return (
      <Host>
        <button
          class={classes}
          disabled={this.disabled || this.loading}
          aria-label={this.ariaLabel}
          aria-busy={this.loading ? 'true' : null}
          onClick={this.handleClick}
        >
          {this.loading && (
            <span class="ds-button__spinner" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="31.416" stroke-dashoffset="10" />
              </svg>
            </span>
          )}
          {!this.loading && this.iconLeft && (
            <span class="ds-button__icon ds-button__icon--left" innerHTML={this.iconLeft} />
          )}
          <span class="ds-button__label">
            <slot />
          </span>
          {!this.loading && this.iconRight && (
            <span class="ds-button__icon ds-button__icon--right" innerHTML={this.iconRight} />
          )}
        </button>
      </Host>
    );
  }
}
