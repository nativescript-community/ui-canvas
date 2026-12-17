// Types only: the elements for svelte-check in a Svelte 5 app, with nothing to write in the app.
// Import it once, `import '@nativescript-community/ui-canvas/svelte5'`, or list it in the tsconfig `types`.
import type { EventData } from '@nativescript/core';
import type { Canvas, CanvasProperties, CanvasView } from '..';
import type Arc from '../shapes/arc';
import type Circle from '../shapes/circle';
import type Line from '../shapes/line';
import type Rectangle from '../shapes/rectangle';
import type Shape from '../shapes/shape';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';

export interface CanvasDrawEventData extends EventData {
    canvas: Canvas;
    object: CanvasView;
}

// The shape properties are decorated class fields, so the attributes are picked from the classes.
// The `<text>` shape is not declared: its tag name collides with other elements.
// A template writes them as strings (`startX="100%"`), which the converters of the shapes parse.
type ShapeAttribute<Type, Key extends keyof Type> = { [Property in Key]?: Type[Property] | string };

type ShapeKeys =
    | 'id'
    | 'fillColor'
    | 'strokeColor'
    | 'color'
    | 'strokeWidth'
    | 'dash'
    | 'paintStyle'
    | 'strokeCap'
    | 'strokeJoin'
    | 'textSize'
    | 'xfermode'
    | 'fontSize'
    | 'antiAlias'
    | 'shadow'
    | 'visibility'
    | 'horizontalAlignment'
    | 'verticalAlignment'
    | 'width'
    | 'height'
    | 'paddingLeft'
    | 'paddingRight'
    | 'paddingBottom'
    | 'paddingTop'
    | 'translateX'
    | 'translateY'
    | 'rotate'
    | 'originX'
    | 'originY'
    | 'scaleX'
    | 'scaleY'
    | 'ignorePadding';

declare global {
    namespace svelteNative.JSX {
        interface CanvasAttributes extends GridLayoutAttributes, Partial<CanvasProperties> {
            'on:draw'?: (args: CanvasDrawEventData) => void;
        }
        interface ShapeAttributes extends ShapeAttribute<Shape, ShapeKeys> {}
        interface RectangleAttributes extends ShapeAttributes, ShapeAttribute<Rectangle, 'left' | 'top' | 'borderRadius'> {}
        interface LineAttributes extends RectangleAttributes, ShapeAttribute<Line, 'startX' | 'startY' | 'stopX' | 'stopY'> {}
        interface CircleAttributes extends RectangleAttributes, ShapeAttribute<Circle, 'radius'> {}
        interface ArcAttributes extends RectangleAttributes, ShapeAttribute<Arc, 'startAngle' | 'sweepAngle' | 'useCenter'> {}
        interface IntrinsicElements {
            canvasview: CanvasAttributes;
            rectangle: RectangleAttributes;
            line: LineAttributes;
            circle: CircleAttributes;
            arc: ArcAttributes;
        }
    }
}
