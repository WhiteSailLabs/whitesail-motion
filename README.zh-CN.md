# WhiteSail Motion 免费版

用一张截图或一段录屏做 15 秒产品演示。素材留在本机，导出 1080p、30 帧的无水印静音 MP4。

**[直接在线试用](https://whitesaillabs.github.io/whitesail-motion/)** · **[下载 Free.html](https://github.com/WhiteSailLabs/whitesail-motion/releases/latest/download/Free.html)** · [English](README.md)

![免费模板成片示例](docs/demo.gif)

1. 在电脑上用 Google Chrome 直接在线试用，或下载 HTML 文件在本机打开。编辑器、字体和视频封装工具都在文件里，可离线运行。
2. 点 **Add screenshot or video**，选择 16∶9 的截图或录屏。请先遮住素材里的账号、密钥和其他隐私信息。
3. 修改开场、演示、功能和结尾的文案，点击场景预览。短英文的排版效果最好。
4. 点 **Export MP4**，等下载开始再关闭。刷新或关闭页面会丢失本次编辑。

两段中间场景共用一份素材。录屏只取开头 8.5 秒，静音播放，短录屏会定格在最后一帧。导出需要浏览器支持 WebCodecs 的 H.264 编码，建议先用示例试一次。

## 开发

使用成品文件无需安装依赖。如果想修改模板，安装 Node.js 和 Python 3 后运行以下命令。

```sh
npm ci --ignore-scripts --no-audit --no-fund
python3 build.py
```

在 [free.js](free.js) 里修改场景，重新构建并打开 Free.html 预览。免费版采用 [MIT 许可](LICENSE)，字体和视频封装库的许可在编辑器的 Licenses 中。单独销售的 Launch Pack 包含另外三套设计和音乐，不在这个仓库中。
