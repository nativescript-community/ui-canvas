{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

{{ template:toc }}

A NativeScript Label widget. This widget takes a different approch from other label components. It is based on `nativescript-canvas` and allows drawing
multiple labels within one single widget.
It allows extreme complexity and customization.

## Installation
Run the following command from the root of your project:

`ns plugin add {{ pkg.name }}`

## Configuration
It works almost like a normal label.
You can create spans, just like with the {N} labels. However there is a big difference with the {N} component.
`CSpan` do not support css class and never will! It was actually made on purpose to make to make the component much more efficient.

For now `CanvasLabel` do not auto size itself. I will add some way of doing it in the future but in a sense it defies the purpose of this component.

The `CanvasLabel` component supports most labels properties:
`color`, `fontSize`,`fontFamily`,`fontStyle`, `fontWeight`,`textAlignment`. Those can be defined through css.

Now with `CanvasLabel` you don't set the text directly. Instead you create `CSpan` or `CGroup`

Here is a complex Vue layout as an example
```html
<CanvasLabel id="canvaslabel" fontSize="10" color="white" backgroundColor="darkgray">
    <CGroup fontSize="18" verticalAlignment="middle" paddingLeft="20">
        <CSpan :text="item.text1" fontWeight="bold" />
        <CSpan :text="'\n' + item.text2" color="#ccc" fontSize="16" />
    </CGroup>

    <CGroup fontSize="12" verticalAlignment="bottom" paddingLeft="20" paddingBottom="1">
        <CSpan :text="item.icon1" fontSize="20" color="green" :fontFamily="mdiFontFamily" />
        <CSpan :text="' ' + item.texticon1" verticalTextAlignment="center" />
        <CSpan :text="'   ' + item.icon2" fontSize="20" color="red" :fontFamily="mdiFontFamily" />
        <CSpan :text="' ' + item.texticon2" verticalTextAlignment="center" />
        <CSpan :text="'   ' + item.icon3" fontSize="20" color="yellow" :fontFamily="mdiFontFamily" />
        <CSpan :text="' ' + item.texticon3" verticalTextAlignment="center" />
    </CGroup>

    <CGroup fontSize="12" verticalAlignment="middle" horizontalAlignment="center" textAlignment="right" paddingRight="20" color="brown" width="60">
        <CSpan :text="item.icon1" fontSize="14" :fontFamily="mdiFontFamily" />
        <CSpan :text="'\n' + item.texticon1" paddingRight="10" />
    </CGroup>
    <CSpan :text="item.text4" color="lightgray" fontSize="14" textAlignment="right" paddingRight="20" paddingTop="4" />
</CanvasLabel>
```

For full example / doc look at the vue demo and the typings.

## NativeScript + Svelte 5

One import registers the elements and brings their typings: `svelte-check` knows the tags and their attributes, there is nothing to write in the app.

```ts
// app/main.ts
import { register } from '@nativescript-community/ui-canvaslabel/svelte5';
register();
```

`register()` registers `canvaslabel`, `cspan` and `cgroup` under these names. It is lazy: the plugin is only loaded when a tag is used. It does not register the shapes a label can hold (`line`, `rectangle`...): those come from `register()` of `@nativescript-community/ui-canvas/svelte5`, so call both when you use them. Each one works alone.

```svelte
<canvaslabel color="white" fontSize={12} ondraw={draw}>
    <cgroup fontSize={18} verticalAlignment="middle" paddingLeft={20}>
        <cspan text="Title" fontWeight="bold" />
        <cspan text={'\n' + subtitle} color="#cccccc" fontSize={16} />
    </cgroup>
</canvaslabel>
```

### Another tag name

To use another name, register the element yourself and declare its attributes. The types come with the `svelte5` import above (in a file that has an import, like `main.ts`):

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
registerNativeViewElement('myLabel', () => require('@nativescript-community/ui-canvaslabel').CanvasLabel);

declare global {
    namespace svelteNative.JSX {
        interface IntrinsicElements {
            myLabel: CanvasLabelAttributes;
        }
    }
}
```

svelte-native lower-cases the name when registering, so `myLabel` and `mylabel` are the same element at runtime. `svelte-check` only types the tag written exactly as the key you declared: `<myLabel>` is checked, `<mylabel>` works but is not. The default tags are declared in lower case, so `<canvaslabel>` is checked and `<canvasLabel>` is not.

The attributes are also exported by name from `@nativescript-community/ui-canvaslabel/svelte5`: `CanvasLabelAttributes`, `CSpanAttributes` and `CGroupAttributes`. It needs `@nativescript-community/svelte-native` 5 in your app (it is not a dependency of this plugin).

## Performances

`CanvasLabel` is made to be real fast. It was designed principaly to be used within list views. It uses the technique of drawing the text directly instead of using heavy native text components.
That technique is used by many apps looking for the best performances. One of the best examples is Telegram.

## TODO / Limitations

* For now there is no accessibility support (but it should be possible)
* The label can't size itself. I will add some ways of doing that. But possibly not in the way you are used to.
* no ellipsize support yet. Will come ([this](https://github.com/lsjwzh/FastTextView/blob/5e440575539ab1f470d853b1e7462fe0251eb869/widget.FastTextView/src/main/java/android/text/EllipsisSpannedContainer.java) could be a solution)
* a lot of canvas features can be added like shadows, gradient ...
* transform supoort should be possible at least for groups and top spans.

### Examples:

- [Basic](demo-snippets/vue/CanvasLabel.vue)
  - A basic SVG example

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}