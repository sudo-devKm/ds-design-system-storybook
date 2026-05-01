import {
  Component, Host, Prop, Event, EventEmitter,
  State, Watch, Element, h
} from '@stencil/core';

export type InputType = 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url';
export type InputSize  = 'sm' | 'md' | 'lg';

/**
 * @component ds-input
 * @description Accessible text input with label, hint, error and icon support.
 */
@Component({
  tag: 'ds-input',
  styleUrl: 'ds-input.css',
  shadow: true,
})
export class DsInput {
  @Element() el!: HTMLElement;

  @Prop() type: InputType = 'text';
  @Prop() size: InputSize = 'md';
  @Prop() label: string;
  @Prop({ mutable: true, reflect: true }) value: string = '';
  @Prop() placeholder: string;
  @Prop({ reflect: true }) disabled: boolean = false;
  @Prop({ reflect: true }) required: boolean = false;
  @Prop({ reflect: true }) readonly: boolean = false;
  @Prop() error: string;
  @Prop() hint: string;
  @Prop() name: string;
  @Prop() inputId: string;
  @Prop() prefixIcon: string;
  @Prop() suffixIcon: string;
  @Prop() maxlength: number;
  @Prop() min: number;
  @Prop() max: number;

  @State() focused: boolean = false;
  @State() showPassword: boolean = false;

  @Event() dsInput:  EventEmitter<string>;
  @Event() dsChange: EventEmitter<string>;
  @Event() dsFocus:  EventEmitter<FocusEvent>;
  @Event() dsBlur:   EventEmitter<FocusEvent>;

  @Watch('value')
  onValueChange(val: string) {
    this.dsChange.emit(val);
  }

  private get computedId() {
    return this.inputId || this.name || `ds-input-${Math.random().toString(36).slice(2, 8)}`;
  }

  private handleInput = (e: Event) => {
    this.value = (e.target as HTMLInputElement).value;
    this.dsInput.emit(this.value);
  };

  private handleFocus = (e: FocusEvent) => {
    this.focused = true;
    this.dsFocus.emit(e);
  };

  private handleBlur = (e: FocusEvent) => {
    this.focused = false;
    this.dsBlur.emit(e);
  };

  private togglePassword = () => {
    this.showPassword = !this.showPassword;
  };

  render() {
    const id = this.computedId;
    const hintId = `${id}-hint`;
    const errorId = `${id}-error`;
    const inputType = this.type === 'password' && this.showPassword ? 'text' : this.type;
    const hasError = Boolean(this.error);

    return (
      <Host>
        <div
          class={{
            'ds-input-wrapper': true,
            [`ds-input-wrapper--${this.size}`]: true,
            'ds-input-wrapper--focused': this.focused,
            'ds-input-wrapper--error': hasError,
            'ds-input-wrapper--disabled': this.disabled,
          }}
        >
          {this.label && (
            <label class="ds-input__label" htmlFor={id}>
              {this.label}
              {this.required && <span class="ds-input__required" aria-hidden="true"> *</span>}
            </label>
          )}

          <div class="ds-input__field-wrapper">
            {this.prefixIcon && (
              <span class="ds-input__icon ds-input__icon--prefix" innerHTML={this.prefixIcon} aria-hidden="true" />
            )}

            <input
              id={id}
              name={this.name}
              type={inputType}
              class={{
                'ds-input__field': true,
                'ds-input__field--has-prefix': Boolean(this.prefixIcon),
                'ds-input__field--has-suffix': Boolean(this.suffixIcon) || this.type === 'password',
              }}
              value={this.value}
              placeholder={this.placeholder}
              disabled={this.disabled}
              required={this.required}
              readOnly={this.readonly}
              maxLength={this.maxlength}
              min={this.min}
              max={this.max}
              aria-describedby={[this.hint && hintId, hasError && errorId].filter(Boolean).join(' ') || null}
              aria-invalid={hasError ? 'true' : null}
              onInput={this.handleInput}
              onFocus={this.handleFocus}
              onBlur={this.handleBlur}
            />

            {this.type === 'password' && (
              <button
                type="button"
                class="ds-input__icon ds-input__icon--suffix ds-input__toggle-password"
                onClick={this.togglePassword}
                aria-label={this.showPassword ? 'Hide password' : 'Show password'}
              >
                {this.showPassword
                  ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                }
              </button>
            )}

            {this.suffixIcon && this.type !== 'password' && (
              <span class="ds-input__icon ds-input__icon--suffix" innerHTML={this.suffixIcon} aria-hidden="true" />
            )}
          </div>

          {this.hint && !hasError && (
            <p id={hintId} class="ds-input__hint">{this.hint}</p>
          )}
          {hasError && (
            <p id={errorId} class="ds-input__error" role="alert">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {this.error}
            </p>
          )}
        </div>
      </Host>
    );
  }
}
