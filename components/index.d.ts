import type * as React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'quiet' }
export declare function Button(props: ButtonProps): React.ReactElement;

export interface ToggleButtonProps {
  kind?: 'arm' | 'solo' | 'mute' | 'live';
  pressed?: boolean; defaultPressed?: boolean; onPressedChange?: (pressed: boolean) => void;
  disabled?: boolean; 'aria-label'?: string; className?: string; children?: React.ReactNode;
}
export declare function ToggleButton(props: ToggleButtonProps): React.ReactElement;

export interface MeterProps { level?: number; label?: string; showScale?: boolean; className?: string }
export declare function Meter(props: MeterProps): React.ReactElement;

export interface FaderProps {
  label: string; value?: number; defaultValue?: number; onChange?: (db: number) => void;
  min?: number; max?: number; className?: string;
  /** A printed, uneven scale: [dB, place from 0 (bottom) to 1 (top)], lowest first. The fader's travel follows it. */
  scale?: [number, number][];
}
export declare function Fader(props: FaderProps): React.ReactElement;

export interface KnobProps {
  label?: string; 'aria-label'?: string; value?: number; defaultValue?: number; onChange?: (value: number) => void;
  min?: number; max?: number; step?: number; unit?: string; decimals?: number; signed?: boolean; className?: string;
}
export declare function Knob(props: KnobProps): React.ReactElement;

export interface ChannelStripProps {
  name: string; number?: number; level?: number;
  gain?: number; defaultGain?: number; onGainChange?: (db: number) => void;
  fader?: number; defaultFader?: number; onFaderChange?: (db: number) => void;
  armed?: boolean; onArmedChange?: (on: boolean) => void;
  solo?: boolean; onSoloChange?: (on: boolean) => void;
  muted?: boolean; onMutedChange?: (on: boolean) => void;
  className?: string;
}
export declare function ChannelStrip(props: ChannelStripProps): React.ReactElement;

/** Touch for a page that draws its own knob: a swipe scrolls, a tap opens the adjust bar, a hold then drag turns it. */
export interface Touch {
  ref: React.RefObject<any>; held: boolean; open: boolean;
  down(e: React.PointerEvent, arg?: unknown): void; move(e: React.PointerEvent): void; end(): void;
  tapped(e: React.MouseEvent): boolean; show(): void; hide(): void; menu(e: React.MouseEvent): void;
}
export declare function useTouch(options: { start(arg?: any): any; move(from: any, pixelsUp: number, e: React.PointerEvent): void }): Touch;
export declare function isTouch(e: React.PointerEvent): boolean;
export interface AdjustBarProps {
  owner: React.RefObject<any>; name: string; text: string;
  dec: () => void; inc: () => void; reset?: (() => void) | null; resetTo?: string; onDone: () => void;
}
export declare function AdjustBar(props: AdjustBarProps): React.ReactElement;

declare global { interface Window { SignalPath: { Button: typeof Button; ToggleButton: typeof ToggleButton; Meter: typeof Meter; Fader: typeof Fader; Knob: typeof Knob; ChannelStrip: typeof ChannelStrip; useTouch: typeof useTouch; isTouch: typeof isTouch; AdjustBar: typeof AdjustBar } } }
