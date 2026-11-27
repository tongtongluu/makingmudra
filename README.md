# Making Mudra · 问心 · 结印 · 见众

一件用手势操作的数据可视化：用摄像头结一个佛教手印，Met 博物馆约 1,500 件佛教藏品化成的沙坛城就会流成一条从犍陀罗、丝路、敦煌到日本的时间轴，并展开结同一手印的造像。

*A data visualization you operate with your hands. Form a Buddhist mudra in front of your camera, and a sand mandala made of about 1,500 Buddhist objects from The Met flows into a timeline running from Gandhara along the Silk Road and through Dunhuang to Japan. The statues that form the same mudra then rise from it.*

## 怎么看 · How to view

- 用 Chrome 打开 `index.html`（或 GitHub Pages 网址），允许摄像头。
  *Open `index.html` (or the GitHub Pages link) in Chrome and allow the camera.*
- 没有摄像头时，在“结印”阶段按住空格键可以模拟。
  *No camera? In the Form step, hold the space bar to simulate the gesture.*
- 支持四个手印：施无畏、与愿、说法、禅定。
  *Four mudras are supported: Abhaya (fearlessness), Varada (giving), Vitarka (teaching) and Dhyana (meditation).*
- 页面上的“关闭摄像头”按钮随时可以关掉摄像头；切走标签页也会自动关闭。
  *The "Camera off" button stops the camera at any time, and it also stops when you leave the tab.*

## 三个阶段 · Three steps

1. **问心 Ask**：写一句心事，或抽一支心事签。
   *Write a worry, or draw a fortune slip.*
2. **结印 Form**：照着淡墨的手摆好手势，保持三次呼吸（MediaPipe Hands 判定）。
   *Copy the ink hand and hold the gesture for three breaths (detected with MediaPipe Hands).*
3. **见众 Behold**：沙粒沿传播路线流成时间轴，结同一手印的造像在千佛壁上显形；手左右移动推动时间轴，捏合看大图。
   *The sand flows along the route of transmission into a timeline, and the statues sharing your mudra appear on a Thousand-Buddha wall. Move your hand left and right to travel through time; pinch to see a statue up close.*

## 数据 · Data

- The Met Collection API（CC0），2026-11-26 抓取，1,547 件佛教相关藏品（`index.html` 内嵌紧凑数据）。
  *The Met Collection API (CC0), retrieved 2026-11-26: 1,547 Buddhist objects, embedded in `index.html` in a compact format.*
- 手印标注：37 件标题里明确写出手印的藏品，人工校对。其余造像还没有标注。
  *Mudra labels: 37 objects whose titles name a mudra, checked by hand. The other statues are not labelled yet.*
- `data/met_sample_dunhuang_era.csv`：49 件敦煌同期精选样本，带敦煌分期对照。
  *A curated sample of 49 objects from the Dunhuang era, cross-referenced with Dunhuang periods.*
- `scripts/fetch_met_buddhist.mjs`：重新抓取全量数据（Node 18+，已限速）。
  *Re-fetches the full dataset (Node 18+, rate-limited).*

## 技术 · Tech

纯 HTML + Canvas，无需构建。手部识别：`@mediapipe/tasks-vision` HandLandmarker。
*Plain HTML and Canvas, no build step. Hand tracking uses the `@mediapipe/tasks-vision` HandLandmarker.*

这是一件关于造像与手势的作品，不提供心理或医疗建议。
*This is a work about images and gestures. It does not offer psychological or medical advice.*
