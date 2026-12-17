# Master Duel Collection Studio 1.0.0

独立 Windows 卡牌库存截图识别器。无游戏内存读取、网络抓包、账号密码、AI API 或付费服务。非 KONAMI 官方工具；自动鼠标操作可能受游戏服务条款限制，请自行核对后使用。不要在对战或交易界面运行。

## 下载及运行

在此分支点击 Code → Download ZIP，解压到纯英文路径，例如 D:\MDCollectionStudio。
已有 Python 3.14 和旧工具 OCR 的用户，直接双击 Start.bat；如缺依赖，先双击 Install.bat。程序自动尝试 D:\MDExporter\dependencies\tesseract\tesseract.exe，也可手动选择。OCR 必须有 eng.traineddata，路径避免中文。无需删除旧软件。

游戏设为英文、窗口完整位于主屏幕，进入编辑卡组，筛选仅显示已拥有的卡牌，去除其他筛选，列表置顶，点击一张卡显示卡名和 0/0/1 等数量。按界面依次标定右侧列表、第一行第一张/最后一张、第二行第一张、左侧卡名和数量区域。只框完整卡牌，不含间隙，列表框不含滚动条。先测试卡名和数量；若不一致，重新标定。扫描时不移动游戏窗口或鼠标，不切换应用。Esc 或鼠标移至屏幕左上角停止。

## 扫描规则

- 卡名标准化（Unicode NFKC、忽略大小写及重复空白）作为库存字典索引；同一滚动位置不重复计数。
- 独立读取普通/闪/皇家三种持有数量。对同名近似相同卡图且数量一致的重复记录不叠加；同名不同卡图分别保存并标为需复核，估算总量为不同变体的数量之和，同时输出观察到的最大数量。游戏是否按异画分别显示持有数需要实际核对，不能保证自动合计准确。
- OCR 每张卡连续两次读取一致才保存；失败留诊断截图。不会把乱码强制模糊匹配成其他卡名。
- 滚动通过前后列表图像估算位移，连续两次滚动无变化后，对最后一张已确认且仍可见的卡连续点击三次，名称（标准化后严格等于）、数量、位置全部一致才允许结束。没有任何重复卡名数量阈值提前结束。
- 位移不可靠、窗口失焦、识别失败或手动停止，保留已有数据。报告 COMPLETE 仅说明程序的结束条件满足且未记录识别失败，不保证无遗漏（图像、OCR、空槽判断仍可能出错）。
- 每张卡识别后实时保存 CSV（原子替换）；中途退出不会丢失此前写入的数据。

## 输出

每次运行创建独立 exports 时间戳目录：
collection.csv（卡名、估计持有量、普通/闪/皇家数量、变体数、最大观察值、复核标记）、variants.csv（变体证据）、conflicts.csv、report.json、失败截图及错误日志。report.json 的 PARTIAL / REVIEW_REQUIRED 不是完整成功。

## 测试与构建

python -m unittest -v test_inventory
python -m py_compile app.py inventory.py test_inventory.py

Windows 上可以运行 Build.bat 生成 dist/MDCollectionStudio/MDCollectionStudio.exe。EXE 仍需外部 Tesseract。GitHub Actions 也配置了 Windows 构建任务；如果任务运行成功，可以在 Actions 对应运行页下载构建产物。当前版本为源码发行候选；尚未实际连接游戏测试，滚动匹配和 UI 标定需实机验证。不要把本分支合并到原 ai-script-studio 的 main 分支。
