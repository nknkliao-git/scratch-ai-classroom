# Scratch AI Classroom｜國小六年級資優校隊

靜態網站，無需 npm、後端或 API key。解壓後開啟 index.html；正式發布採 GitHub Pages（公開教材）。

## 內容
- EP00 滑鼠演算法 V1、平滑補充實驗（既有 HTML）
- EP01 攝影機追蹤 V2（新互動教材）
- EP02 捏合與隔空抓取 V3（新互動教材）
- EP03 魔法採星人 V1（既有 HTML，維持 V1 範圍）
- EP04 太空回收工程師（概念互動原型，尚無 SB3）
- EP05–08 規劃中的進階課程（尚無正式教材與 SB3）
- projects/ 四份原始 SB3，未改寫；新增兩份 A+ 教學 SB3。

## 部署
1. 確認教材可公開，建立或選擇 scratch-ai-classroom repository，勿覆蓋既有資料。
2. 將本目錄內容（不是外層目錄）提交到 main 分支。
3. GitHub repository Settings → Pages → Build and deployment → Deploy from a branch → main / (root)。
4. 確認 Pages 部署成功，回報實際網站網址及 commit SHA。所有內部連結均使用相對路徑，適用 project Pages。
5. 如使用 GitHub CLI，可先 gh auth status，然後依實際帳號及 repository 狀態建立 repo 或設定 remote。不得硬編帳號、憑證或未經確認刪除既有檔案。

## 驗收
- 首頁及各章節可開啟；所有 SB3 可下載且 SHA-256 與原檔相同。
- V2：切換關鍵點、調整角度及尺度；V3：20%→35%→50% 狀態依序抓取、維持、放開；縮放不改變比例。
- EP04：捏合抓取、移到回收站、旋轉 90°、放開，顯示成功。
- 既有 EP00、EP03 的互動、導航及下載功能須保留。手機及教室投影檢查。
- HTML 為模擬教材，不使用攝影機；SB3 實際攝影機、競賽離線版及 FPS 仍需在 Stretch3 實機驗收。
- V2/V3 座標停滯判斷可能誤判靜止的手。採星 V1 近遠門檻 22/100 為初始值，採最大水平/垂直跨度近似，受轉向影響。
- 公開網站不得放入學生個資、帳密、token 或攝影機記錄。

## 教學維護
先保留已交付版本，再新增下一個版本；EP05–08 不得標記完成直到實作與驗收。

## A+ 更新（2026-12-04）
- EP01 新增 lessons/data-validation.html，含原始截圖、時間/空白/誤判實驗、8 列真值表及兩種等價寫法。
- handpose_aplus_logic_lab.sb3：純 Scratch 模擬，0 重設、1 時間+0.5、2 移動、3 手離開/回來、4/5 切換空白。
- handpose_camera_demo_v2_aplus.sb3：保留 V2 原始功能，新增寫法 0/1、停滯門檻與未變動秒數。
- 驗收：1 秒整仍追蹤，1.5 秒停滯；移動恢復；空白異常、數字 0 有效；8 種組合兩寫法一致。純模擬與攝影機版須分別實機驗收。
- 公開部署前檢查截圖無個資；保留原始 SB3，不改 V3 或採星遊戲。

## EP01 擴充更新（2026-12-04）
- 擴充 `lessons/handpose.html`：新增 V1 滑鼠與 V2 AI 座標來源對照、三角色綜合互動實驗（支援舞台拖曳、模式切換、A+ 失敗凍結輸出、逐幀與自動更新）、逐步執行流程圖、Scratch 積木文字對照及教師問答，詳見 `EP01-INTEGRATION.md`。
- 網頁內 AI 座標與手勢為教學模擬，不代表攝影機實機辨識；原 6 份 SB3 檔案未更動。
