# Interactive Computer Graphics with WebGL

Assignments from the University of New Mexico's *Interactive Computer Graphics with WebGL* course on Coursera, completed in 2015 and kept for reference. They use plain JavaScript and WebGL 1, with no build step.

Live version: [www.ericschwabe.com/graphics-webgl](https://www.ericschwabe.com/graphics-webgl/)

| Folder | Assignment |
| --- | --- |
| `assignment1/` | Tessellation and twist |
| `assignment2/` | Painting with the mouse |
| `assignment3/` | Geometric CAD |
| `assignment4/` | Lighting |
| `assignment5/` | Texture mapping |
| `common/` | Shared helpers: matrix math, shader loading, page styles and theme |

## Run locally

```sh
python3 -m http.server
```

Then open http://localhost:8000. Use a server rather than opening the files directly, because browsers can block the texture image otherwise.

There are no tests. CI checks the JavaScript syntax.

## License

There is no license for the repository as a whole, because it includes course material. `common/webgl-utils.js` is copyright Google and carries its own license in the file. The Geist font in `common/fonts/` is under the SIL Open Font License.
