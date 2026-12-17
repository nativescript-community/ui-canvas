// The single entry of a Svelte 5 app: `register()` for the elements and their `svelteNative.JSX` typings (declared below).
// The `reference` brings in the svelte-native types: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { EventData } from '@nativescript/core';
import type { Canvas, CanvasProperties, CanvasView } from '..';
import type Arc from '../shapes/arc';
import type Circle from '../shapes/circle';
import type Line from '../shapes/line';
import type Rectangle from '../shapes/rectangle';
import type Shape from '../shapes/shape';

/**
 * Registers `canvasview`, `rectangle`, `line`, `circle` and `arc` with their default names.
 * Lazy: nothing is loaded until a tag is used.
 */
export function register() {
    registerNativeViewElement('canvasview', () => require('..').CanvasView);
    registerNativeViewElement('rectangle', () => require('../shapes/rectangle').default);
    registerNativeViewElement('line', () => require('../shapes/line').default);
    registerNativeViewElement('circle', () => require('../shapes/circle').default);
    registerNativeViewElement('arc', () => require('../shapes/arc').default);
}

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

// The attributes by name, to type an element registered under another name (see the README).
export type CanvasAttributes = svelteNative.JSX.CanvasAttributes;
export type ShapeAttributes = svelteNative.JSX.ShapeAttributes;
export type RectangleAttributes = svelteNative.JSX.RectangleAttributes;
export type LineAttributes = svelteNative.JSX.LineAttributes;
export type CircleAttributes = svelteNative.JSX.CircleAttributes;
export type ArcAttributes = svelteNative.JSX.ArcAttributes;
