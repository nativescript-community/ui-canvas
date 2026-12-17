// Types only: the elements for svelte-check in a Svelte 5 app, with nothing to write in the app.
// Import it once, `import '@nativescript-community/ui-canvaslabel/svelte5'`, or list it in the tsconfig `types`.
import type { EventData } from '@nativescript/core';
import type { CanvasLabel, Span } from '../canvaslabel';
// declares the `CanvasAttributes` and `ShapeAttributes` the elements below extend
import type {} from '@nativescript-community/ui-canvas/svelte5';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';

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
            verticalTextAlignment?: CanvasLabel['verticalTextAlignment'];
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
