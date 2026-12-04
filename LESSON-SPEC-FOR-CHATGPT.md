# Scratch AI Classroom｜ChatGPT 教材生成統一規格書（LESSON-SPEC-FOR-CHATGPT）

> 本文件為 `scratch-ai-classroom` 專案提供給 ChatGPT（或任何 AI 輔助工具）的**唯一架構與視覺基準規格書**。往後請 ChatGPT 產出新單元（例如 EP04 改版、EP05–EP08 實作教材）或修改單頁互動教材時，一律附帶本文件，確保版型、頂部導覽、分頁結構、響應式高度、互動規範與教學立場完全一致。

---

## 1. 使用方式（直接複製給 ChatGPT 的開場提示詞）

將本檔案上傳或貼給 ChatGPT 後，附上你要製作的單元需求與以下提示詞：

```text
請嚴格遵守附件 LESSON-SPEC-FOR-CHATGPT.md 的所有規範與 HTML 骨架，為 scratch-ai-classroom 設計「EPxx｜<單元名稱>」。
只輸出目標檔案 lessons/<slug>.html 與整合說明 EPxx-INTEGRATION.md，不要修改共用 CSS/JS 或既有的 SB3 專案檔。
```

---

## 2. 專案架構與不可違反紅線

1. **純靜態零依賴架構**：僅允許純 HTML5 + 原生 CSS + Vanilla JavaScript；禁止引入 React、Vue、Tailwind、Bootstrap、jQuery、外部 CDN 腳本或字型、Node.js 後端或資料庫。
2. **全相對路徑**：`lessons/<slug>.html` 內所有連結與資源只能使用相對路徑：
   - 回首頁：`../index.html`
   - 共用樣式與腳本：`../assets/css/unified-lesson.css`、`../assets/js/unified-shell.js`
   - SB3 下載：`../projects/<檔名>.sb3`
3. **介面語言**：繁體中文（台灣課堂用語），字詞精簡明確，適合投影與手機閱讀。
4. **禁止覆寫共用檔與既定教材**：
   - 不得更動 `assets/css/unified-lesson.css`、`assets/js/unified-shell.js`、`index.html`、`style.css` 及其他既有單元 HTML。
   - 不得修改或覆寫既有 6 份 `.sb3` 檔案：`handpose_simplified_demo.sb3`、`handpose_camera_demo_v2.sb3`、`handpose_camera_demo_v2_aplus.sb3`、`handpose_aplus_logic_lab.sb3`、`handpose_camera_demo_v3.sb3`、`magic_star_v1.sb3`。
5. **教學設計原則（國小六年級資優資訊校隊）**：
   - 實作平台固定為 Stretch3（`https://stretch3.champierre.com/`）。
   - 優先使用學生熟悉的 Scratch 積木（定位、面朝、與角色的間距、全域變數、廣播並等待），**不強制建立 21 點座標清單，也不強迫提前教畢氏定理與三角函數**。
   - 網頁內互動屬於演算法教學模擬，頁面中必須保留「教學模擬不等於 Stretch3 實機攝影機／FPS 驗收」的明確提醒。
6. **資安與隱私紅線**：禁止在程式碼或範例中加入 API Key、Token、私人帳號密碼或學生個資。

---

## 3. 統一視覺系統（EP00 基準，與 `unified-lesson.css` 完全對齊）

所有單元頁面必須繼承以下色彩與元件基準，**不得自創整頁深色背景主題**：

| 視覺項目 | 規範數值 / 規則 |
|---|---|
| 頁面底色 / 內文字色 | 背景 `#f1f5f9`，內文 `#172d43`，基準字級 `clamp(14px, 0.9vw + 5.5px, 15.5px) / 1.52` |
| 頂部黏性導覽列 `.u-header` | `#142c45`（`border-bottom: 1px solid #24415f`） |
| 返回首頁按鈕 `.u-home` | `#087f8c`（邊框 `#1698a7`，hover `#0a93a2`），**固定嵌於 `.u-topbar` 左上角，禁止使用 `position: fixed` 浮動鈕** |
| 上一單元麵包屑 `.u-crumb` | 選配（如 `← EP01`），底色 `#203f5f`、字色 `#d6ecff`、邊框 `#35597d` |
| 膠囊分頁鈕 `.u-tabs button` | 預設白底 `#ffffff`／字 `#193c59`；啟用（`.active` 或 `[aria-selected="true"]`）為 `#087f8c`／白字 `#ffffff` |
| 主分頁卡片 `section.u-slide` | `#ffffff` 白底、`border: 1px solid #d7e1eb`、`border-radius: 14px` |
| 次要資訊區塊 `.panel` | `#f6f9fc` 淺灰藍底、`border: 1px solid #d7e1eb`、`border-radius: 10px` |
| 主／次要按鈕（搭配 `body.u-teal-btns`） | 主操作 `#087f8c`（hover `#066974`）白字；次要按鈕加 `class="secondary"`（白底 `#ffffff`、`#193c59` 字、邊框 `#9bb2c8`）；Focus 框線 `#e6a23c` |
| 互動舞台 `<svg>` / `<canvas>` | 僅互動舞台本身可使用深色背景（`#142c45` 或 `#12243e`）；若為淺色圖解 SVG，請加 `class="u-light-svg"` |
| 頁面內 `<style>` 限制 | 僅能寫本頁專屬的窄範圍樣式（例如 `<canvas>` 的 `aspect-ratio` 或迷你小方格排版），**絕對不可覆寫 `.u-header`、`.u-tabs`、`.u-slide`、`.u-footer`** |

---

## 4. 標準 HTML 骨架範本（必照抄結構）

每個單元 HTML 都必須以下列結構為骨架（以 `lessons/handpose.html` 與 `lessons/pinch.html` 為標準範本）：

```html
<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>EPxx｜單元標題｜Scratch AI 教室</title>
  <link rel="stylesheet" href="../assets/css/unified-lesson.css">
  <style>
    /* 僅放本頁專屬樣式，例如 #myCanvas { background: #142c45; aspect-ratio: 480 / 360; } */
  </style>
</head>
<body class="u-teal-btns">
  <header class="u-header">
    <div class="u-topbar">
      <a class="u-home" href="../index.html">← 課程首頁</a>
      <!-- 選配：若有前置單元可加麵包屑 -->
      <!-- <a class="u-crumb" href="pinch.html">← EP02</a> -->
      <div class="u-title">
        <small>SCRATCH × AI ／ 六年級資優校隊・EPxx</small>
        <h1>EPxx｜單元標題</h1>
      </div>
      <div class="u-tools">
        <button type="button" id="uFull">全螢幕</button>
        <button type="button" onclick="window.print()">列印</button>
      </div>
    </div>
    <nav class="u-tabs" id="uNav" role="tablist" aria-label="EPxx 小單元"></nav>
  </header>

  <main>
    <section class="u-slide active" data-tab="總覽">
      <p class="u-eyebrow">EPxx · 核心主題副標</p>
      <h1>主標題（精簡一句話）</h1>
      <p class="lead">一句話學習目標或核心概念。</p>
      <div class="grid">
        <div class="panel">
          <h3>本課專案</h3>
          <p>說明簡要。</p>
          <div class="controls">
            <a class="btn" href="../projects/xxx.sb3" download>下載 SB3</a>
            <a class="btn secondary" href="https://stretch3.champierre.com/" target="_blank" rel="noopener">開啟 Stretch3 ↗</a>
          </div>
          <p class="note">本網頁為教學模擬，不啟動攝影機；實機效果須另於 Stretch3 驗收。</p>
        </div>
        <div class="panel">
          <h3>學習路線</h3>
          <p>① 重點一<br>② 重點二<br>③ 互動實驗與檢核</p>
        </div>
      </div>
    </section>

    <section class="u-slide" id="lab" data-tab="01 實驗名稱">
      <h2>01｜小節標題</h2>
      <div class="grid">
        <div>
          <svg id="stageSvg" class="u-stage-svg" viewBox="0 0 340 280" role="img" aria-label="互動舞台"></svg>
          <div class="controls">
            <button type="button" id="stepLab">執行一步</button>
            <button type="button" class="secondary" id="resetLab">重設</button>
          </div>
        </div>
        <div class="panel">
          <p id="labStatus" class="status" aria-live="polite">目前狀態說明</p>
          <div class="readouts">
            <div>數值甲<output id="valA">0</output></div>
            <div>數值乙<output id="valB">0</output></div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="u-footer">
    <button type="button" id="uPrev">← 上一小節</button>
    <span class="u-counter" id="uPage"></span>
    <button type="button" id="uNext">下一小節 →</button>
  </footer>
  <p class="u-disclaimer">Scratch AI 教室 · 教學模擬不等於攝影機實機驗收</p>

  <script src="../assets/js/unified-shell.js"></script>
  <script>
    (() => {
      const shell = window.initUnifiedTabs({
        onShow(index, slideEl) {
          // 選配：切換到特定分頁時觸發重繪
        }
      });
      // 本頁互動邏輯...
    })();
  </script>
</body>
</html>
```

### `data-tab` 命名與 `initUnifiedTabs` 行為說明
- 每個小單元為一個 `<section class="u-slide" data-tab="...">`，標籤文字控制在 **2～6 個中文字**（例如：`總覽`、`01 關鍵點`、`02 比例`、`03 實驗`、`04 流程`、`05 測驗`），建議總分頁數控制在 2～12 頁，避免頂部分頁列過度換行。
- `window.initUnifiedTabs(opts)` 會自動讀取所有 `main > section.u-slide`，產生 `#uNav` 分頁鈕，並回傳 `{ show(index, scrollTop), current(), count }` 供外部呼叫。
- 已內建 URL `#hash` 深層連結跳轉與鍵盤 `ArrowLeft` / `ArrowRight` 換頁。

---

## 5. 保留 ID 與命名規範

1. **系統保留 ID（禁止在實驗區重複使用）**：
   - `#uNav`、`#uPrev`、`#uNext`、`#uPage`、`#uFull`
   - 所有實驗控制按鈕應使用語意明確的 ID（如 `#stepLab`、`#nextFrame`、`#resetLab`、`#flowNext`），**不要再命名為 `#nav`、`#prev`、`#next`、`#page`、`#full`**。
2. **`localStorage` Key 命名**：
   - 一律使用單元專屬前綴，例如 `sac_ep05_checklist_v1`、`sac_ep06_records_v1`。
   - 讀寫時必須包裹在 `try { ... } catch {}` 中，避免私密瀏覽模式下報錯。

---

## 6. 單屏少捲軸與自適應版面硬性規則

1. **桌機投影目標（`1280×800`）**：每一個分頁切換後的整頁總高度目標 **`<= 800px`**，讓教師投影或學生瀏覽時盡可能免捲動即可完成觀察與操作。
2. **手機直立目標（`375×812`）**：全頁水平溢出必須為 **`0px`**（`document.documentElement.scrollWidth <= document.documentElement.clientWidth`），且共用樣式已啟用 `overflow-x: clip`。
3. **優先雙欄、避免長條垂直堆疊**：
   - 使用 `.grid`（預設雙欄自適應：左欄放 `<svg>` / `<canvas>` 舞台與操作鈕，右欄放控制滑桿、`.readouts` 讀數卡與 `.status` 說明）。
   - 三欄小卡請用 `.grid-3`。
   - 若單一分頁塞入超過 2 組實驗＋長段文字＋積木＋測驗導致超過 `800px`，請拆成兩個相鄰 `.u-slide` 分頁。
4. **舞台與圖片自適應高度限制**：
   - SVG 舞台：加 `class="u-stage-svg"`（`max-height: clamp(195px, 36vh, 300px)`）。
   - Canvas 舞台：加 `class="u-stage-canvas"`（`max-height: clamp(205px, 38vh, 320px)`），並於本頁 `<style>` 設定對應的 `aspect-ratio`（例如 `aspect-ratio: 480 / 360;`）。
   - 教學截圖或配圖：加 `class="u-img-fit"`（`max-height: clamp(180px, 34vh, 290px)`）。
   - 寬表格：外層必須包 `<div class="table-wrap"><table>...</table></div>`。
5. **Canvas 指標座標關鍵避坑（極重要）**：
   - **絕對不可在互動式 `<canvas>` 上使用 `object-fit: contain`**，否則滑鼠／觸控透過 `getBoundingClientRect()` 反算內部座標會出現偏移或比例錯誤。
   - 正確做法是依賴 `.u-stage-canvas` 的 `width: auto; max-width: 100%; height: auto;` 搭配精確的 `aspect-ratio: <canvas寬> / <canvas高>`。

---

## 7. `unified-lesson.css` 現成元件 Class 速查表

請優先複用下列既有 Class，不要重複手刻整套 CSS：

- **版面與容器**：`.grid`、`.grid-3`、`.panel`、`.u-eyebrow`、`.lead`、`.muted`、`.note`、`.table-wrap`
- **操作與讀數**：`.controls`、`.btn` / `.primary` / `.secondary`、`.readouts`、`.metrics`、`output`、`.status`、`.flag`、`.formula`
- **語意強調色**：`.good`（綠）、`.bad`（紅）、`.orange`（橘）、`.green`（翠綠）、`.blue`（藍）
- **Scratch 積木示意**：`.blocks`、`.scratch`、`.block` 搭配 `.event`（事件）、`.var`（變數）、`.sense`（偵測）、`.control`（控制）、`.motion`（動作）、`.op`（運算圓角膠囊）、`.indent`（縮排）、`.loop`（重複迴圈外框）
- **流程與手風琴**：`.flow`、`.flow.u-col`、`.node`、`.node.on`、`.node.decision`、`.branch`、`.arrow`、`.step`、`.step.active`、原生的 `<details><summary>...</summary><p>...</p></details>`

---

## 8. Friendly Web UX Standards（互動回饋規範）

1. **禁止無回饋按鈕**：每顆按鈕點擊後，必須立即有明確視覺回饋——更新 `.status` 文字、更新 `<output>` 數值、切換 `aria-pressed="true"`／`.secondary`，或推進 `.step.active` / `.node.on`。
2. **即時數字統一使用 `<output>`**：`unified-lesson.css` 已內建 `font-variant-numeric: tabular-nums`，避免滑動滑桿時數字寬度跳動。
3. **鍵盤安全與遊戲控制保護**：
   - `unified-shell.js` 會在焦點位於 `INPUT`、`SELECT`、`TEXTAREA`、`CANVAS` 或 `.arena` 時自動忽略 `ArrowLeft` / `ArrowRight` 換頁快捷鍵。
   - 若互動實驗或小遊戲需要用方向鍵移動角色，請確保舞台為可聚焦 `<canvas tabindex="0">` 或外層加上 `class="arena"`（含 `tabindex="0"`）。

---

## 9. 交付格式與產出前自檢清單

### ChatGPT 應輸出的檔案
1. `lessons/<slug>.html`（直接可放入 `lessons/` 執行，路徑均為 `../` 相對路徑）
2. `EPxx-INTEGRATION.md`（說明本單元分頁清單、新增或對應的 `.sb3` 檔名、建議首頁卡片連結與驗收項目；**不要附帶複寫共用 CSS/JS**）

### 產出前 10 項自檢清單
1. 是否載入 `../assets/css/unified-lesson.css`、`<body class="u-teal-btns">` 與 `../assets/js/unified-shell.js`？
2. `← 課程首頁` 是否位於 `.u-header .u-topbar` 左上角（無浮動鈕）？
3. 分頁切換是否使用 `#uNav`、`#uPrev`、`#uNext`、`#uPage`、`#uFull`，且實驗按鈕未撞名？
4. 所有路徑是否皆為相對路徑（無 `http://localhost` 或絕對檔案路徑）？
5. 所有 `data-tab` 名稱是否簡短（2～6 字）且每個分頁在 `1280×800` 下都能保持精簡（目標 `<= 800px`）？
6. `<svg>` 與 `<canvas>` 舞台是否已加上 `.u-stage-svg` / `.u-stage-canvas`（且未誤用 `object-fit: contain`）？
7. 互動按鈕是否 100% 具備即時 UI／文字／數值回饋（無死按鈕）？
8. Scratch 教學內容是否遵守「直接取所需關鍵點、不硬套 21 點清單與進階三角函數」原則？
9. 是否明確標示「網頁模擬不等於 Stretch3 真實攝影機／FPS 實機驗收」？
10. 是否未更動既有 6 份 `.sb3`、未洩漏任何私人 Key／Token／學生個資？
