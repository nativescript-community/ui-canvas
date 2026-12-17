// The single entry of a Svelte 5 app: `register()` for the elements and their `svelteNative.JSX` typings (declared below).
// The `reference` brings in the svelte-native types: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { EventData } from '@nativescript/core';
import type { Span } from '../canvaslabel';
import type { VerticalTextAlignment } from '../canvaslabel.common';

// The elements extend the `CanvasAttributes` and `ShapeAttributes` of ui-canvas: this re-export (kept by the declaration
// emit) loads its typings. It is types only: the ui-canvas tags are NOT registered by this `register()`.
export type { CanvasAttributes, ShapeAttributes } from '@nativescript-community/ui-canvas/svelte5';

/**
 * Registers `canvaslabel`, `cspan` and `cgroup` with their default names.
 * Lazy: nothing is loaded until a tag is used. The shapes a label can hold (`line`, `rectangle`...) are
 * registered by the `register()` of `@nativescript-community/ui-canvas/svelte5`.
 */
export function register() {
    registerNativeViewElement('canvaslabel', () => require('../canvaslabel').CanvasLabel);
    registerNativeViewElement('cspan', () => require('../canvaslabel').Span);
    registerNativeViewElement('cgroup', () => require('../canvaslabel').Group);
}

// The span and label properties are decorated class fields, so the attributes are picked from the classes.
// A template writes them as strings (`fontSize="12"`), which the converters of the spans parse.
type Override<What, With> = Omit<What, keyof With> & With;
type SpanAttribute<Key extends keyof Span> = { [Property in Key]?: Span[Property] | string };

type SpanKeys =
    | 'text'
    | 'fontSize'
    | 'fontFamily'
    | 'fontStyle'
    | 'fontWeight'
    | 'textAlignment'
    | 'textDecoration'
    | 'textTransform'
    | 'lineBreak'
    | 'verticalTextAlignment'
    | 'backgroundColor'
    | 'borderRadius'
    | 'letterSpacing'
    | 'lineHeight';

declare global {
    namespace svelteNative.JSX {
        // the canvas attributes win over the label ones: `iosOverflowSafeArea` is not typed the same by both
        interface CanvasLabelAttributes extends Override<LabelAttributes, CanvasAttributes> {
            // `middle` is the documented value, the runtime also accepts `center` (and `top`, `bottom`, `initial`)
            verticalTextAlignment?: VerticalTextAlignment;
        }
        interface CSpanAttributes extends Override<TextBaseAttributes & SpanAttributes, ShapeAttributes & SpanAttribute<SpanKeys>> {
            'on:linkTap'?: (args: EventData) => void;
        }
        interface CGroupAttributes extends CSpanAttributes {}
        interface IntrinsicElements {
            canvaslabel: CanvasLabelAttributes;
            cspan: CSpanAttributes;
            cgroup: CGroupAttributes;
        }
    }
}

// The attributes by name, to type an element registered under another name (see the README).
export type CanvasLabelAttributes = svelteNative.JSX.CanvasLabelAttributes;
export type CSpanAttributes = svelteNative.JSX.CSpanAttributes;
export type CGroupAttributes = svelteNative.JSX.CGroupAttributes;
