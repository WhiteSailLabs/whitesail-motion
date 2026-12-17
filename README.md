# WhiteSail Motion

Turn one screenshot or screen recording into a **15-second product video**. Edit seven lines of copy and export an MP4 right in desktop Chrome. Your footage stays on your computer.

**[Try in Chrome](https://whitesaillabs.github.io/whitesail-motion/)** · **[Download Free.html](https://github.com/WhiteSailLabs/whitesail-motion/releases/latest/download/Free.html)** · [简体中文](README.zh-CN.md) · [Report an issue](https://github.com/WhiteSailLabs/whitesail-motion/issues)

![15-second example showing the four scenes of the free monochrome template](docs/demo.gif)

## Make a video

1. Open the demo in desktop Google Chrome, or download the HTML file above for offline use. The editor, fonts and video muxer are bundled together. You can disconnect from the internet.
2. Click **Add screenshot or video**. Try a 16:9 PNG, JPEG, WebP or H.264 MP4. Check for private information in your recording first.
3. Write a short hook, two demo captions and a call to action. Stick to short English lines for the best fit. Click a scene to preview it.
4. Click **Export MP4** and leave the tab open until the download starts. Export before reloading or closing the tab. Edits are held in memory.

| Scene | Time | What appears |
| --- | --- | --- |
| Hook | 0–3 s | Two lines of animated text |
| Demo | 3–7 s | Your media and the first caption |
| Feature | 7–11.5 s | The same media continues with the second caption |
| Outro | 11.5–15 s | Product name, call to action and display URL |

The Basic template exports a silent 1920 × 1080 H.264 MP4 at 30 fps without a watermark. It uses the first 8.5 seconds of a recording. A shorter clip holds its last frame. A working WebCodecs H.264 encoder is required. Try a sample export before recording a whole demo.

## Build the HTML

The prebuilt file runs without installing anything. To work from source, install Node.js and Python 3, then run

```sh
npm ci --ignore-scripts --no-audit --no-fund
python3 build.py
```

Edit the four scenes in [free.js](free.js). [shared.js](shared.js) contains the canvas drawing helpers, [controls.js](controls.js) handles playback and encoding, and [layout.html](layout.html) defines the editor. Rebuild and open Free.html to test your changes.

## License

The free editor is [MIT licensed](LICENSE). Font and mp4-muxer notices are included in the editor under **Licenses**. The free edition includes one monochrome template. The separately sold Launch Pack contains three additional designs and music, which are outside this repository.
