// Internationalization - EN/PL/Traditional Chinese language support
// Detects browser language, persists choice, translates UI strings

const translations = {
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.hardware': 'Hardware',
    'nav.demo': 'Live Demo',
    'nav.architecture': 'Architecture',
    'nav.performance': 'Performance',
    'nav.applications': 'Applications',
    'nav.sensing': 'Sensing',
    'nav.training': 'Training',

    // Dashboard
    'dashboard.title': 'Revolutionary WiFi-Based Human Pose Detection',
    'dashboard.subtitle': 'Human Tracking Through Walls Using WiFi Signals',
    'dashboard.description': 'AI can track your full-body movement through walls using just WiFi signals. Researchers at Carnegie Mellon have trained a neural network to turn basic WiFi signals into detailed wireframe models of human bodies.',
    'dashboard.status': 'System Status',
    'dashboard.metrics': 'System Metrics',
    'dashboard.features': 'Features',
    'dashboard.liveStats': 'Live Statistics',
    'dashboard.activePersons': 'Active Persons',
    'dashboard.avgConfidence': 'Avg Confidence',
    'dashboard.totalDetections': 'Total Detections',
    'dashboard.zoneOccupancy': 'Zone Occupancy',

    // Status
    'status.apiServer': 'API Server',
    'status.hardware': 'Hardware',
    'status.inference': 'Inference',
    'status.streaming': 'Streaming',
    'status.dataSource': 'Data Source',

    // Metrics
    'metrics.cpu': 'CPU Usage',
    'metrics.memory': 'Memory Usage',
    'metrics.disk': 'Disk Usage',

    // Benefits
    'benefit.throughWalls': 'Through Walls',
    'benefit.throughWallsDesc': 'Works through solid barriers with no line of sight required',
    'benefit.privacy': 'Privacy-Preserving',
    'benefit.privacyDesc': 'No cameras or visual recording - just WiFi signal analysis',
    'benefit.realtime': 'Real-Time',
    'benefit.realtimeDesc': 'Maps 24 body regions in real-time at 100Hz sampling rate',
    'benefit.lowCost': 'Low Cost',
    'benefit.lowCostDesc': 'Built using $30 commercial WiFi hardware',

    // Stats
    'stat.bodyRegions': 'Body Regions',
    'stat.samplingRate': 'Sampling Rate',
    'stat.accuracy': 'Accuracy (AP@50)',
    'stat.hardwareCost': 'Hardware Cost',

    // Actions
    'action.startDetection': 'Start Detection',
    'action.stopDetection': 'Stop Detection',
    'action.toggleTheme': 'Toggle theme',
    'action.exportData': 'Export data',
    'action.screenshot': 'Take screenshot',

    // Connection
    'conn.connected': 'Connected',
    'conn.connecting': 'Connecting...',
    'conn.offline': 'Offline',
    'conn.reconnecting': 'Reconnecting...',
    'conn.live': 'Live',
    'conn.simulated': 'Simulated',

    // Misc
    'misc.loading': 'Loading...',
    'misc.error': 'An error occurred',
    'misc.noData': 'No data available',
    'misc.close': 'Close',
    'misc.cancel': 'Cancel',
    'misc.confirm': 'Confirm',
    'misc.settings': 'Settings',
    'misc.language': 'Language'
  },

  'zh-TW': {
    // Navigation
    'nav.dashboard': '儀表板',
    'nav.hardware': '硬體',
    'nav.demo': '即時展示',
    'nav.architecture': '系統架構',
    'nav.performance': '效能',
    'nav.applications': '應用',
    'nav.sensing': '感知',
    'nav.training': '訓練',

    // Dashboard
    'dashboard.title': '革命性的 WiFi 人體姿態偵測',
    'dashboard.subtitle': '利用 WiFi 訊號進行穿牆人體追蹤',
    'dashboard.description': 'AI 只需利用 WiFi 訊號，就能追蹤牆後的人體動作。卡內基美隆大學的研究人員訓練神經網路，將一般 WiFi 訊號轉換為詳細的人體骨架模型。',
    'dashboard.status': '系統狀態',
    'dashboard.metrics': '系統指標',
    'dashboard.features': '功能特色',
    'dashboard.liveStats': '即時統計',
    'dashboard.activePersons': '活動人數',
    'dashboard.avgConfidence': '平均信賴度',
    'dashboard.totalDetections': '累計偵測次數',
    'dashboard.zoneOccupancy': '區域占用狀態',

    // Status
    'status.apiServer': 'API 伺服器',
    'status.hardware': '硬體',
    'status.inference': '模型推論',
    'status.streaming': '資料串流',
    'status.dataSource': '資料來源',

    // Metrics
    'metrics.cpu': 'CPU 使用率',
    'metrics.memory': '記憶體使用率',
    'metrics.disk': '磁碟使用率',

    // Benefits
    'benefit.throughWalls': '穿牆感知',
    'benefit.throughWallsDesc': '不需要直接視線，也能隔著實體障礙物運作',
    'benefit.privacy': '保障隱私',
    'benefit.privacyDesc': '不使用攝影機或影像錄製，只分析 WiFi 訊號',
    'benefit.realtime': '即時處理',
    'benefit.realtimeDesc': '以 100 Hz 取樣率即時對應 24 個身體區域',
    'benefit.lowCost': '低成本',
    'benefit.lowCostDesc': '使用約 30 美元的商用 WiFi 硬體建置',

    // Stats
    'stat.bodyRegions': '身體區域',
    'stat.samplingRate': '取樣率',
    'stat.accuracy': '準確率（AP@50）',
    'stat.hardwareCost': '硬體成本',

    // Actions
    'action.startDetection': '開始偵測',
    'action.stopDetection': '停止偵測',
    'action.toggleTheme': '切換佈景主題',
    'action.exportData': '匯出資料',
    'action.screenshot': '擷取螢幕畫面',

    // Connection
    'conn.connected': '已連線',
    'conn.connecting': '連線中…',
    'conn.offline': '離線',
    'conn.reconnecting': '重新連線中…',
    'conn.live': '即時',
    'conn.simulated': '模擬',

    // Misc
    'misc.loading': '載入中…',
    'misc.error': '發生錯誤',
    'misc.noData': '目前沒有資料',
    'misc.close': '關閉',
    'misc.cancel': '取消',
    'misc.confirm': '確認',
    'misc.settings': '設定',
    'misc.language': '語言'
  },

  pl: {
    // Navigation
    'nav.dashboard': 'Panel',
    'nav.hardware': 'Sprzet',
    'nav.demo': 'Demo na zywo',
    'nav.architecture': 'Architektura',
    'nav.performance': 'Wydajnosc',
    'nav.applications': 'Aplikacje',
    'nav.sensing': 'Czujniki',
    'nav.training': 'Trening',

    // Dashboard
    'dashboard.title': 'Rewolucyjne wykrywanie pozy czlowieka przez WiFi',
    'dashboard.subtitle': 'Sledzenie ludzi przez sciany za pomoca sygnalow WiFi',
    'dashboard.description': 'AI moze sledzic ruchy calego ciala przez sciany uzywajac jedynie sygnalow WiFi. Badacze z Carnegie Mellon wytrenowali siec neuronowa do zamiany sygnalow WiFi w szczegolowe modele szkieletowe.',
    'dashboard.status': 'Status systemu',
    'dashboard.metrics': 'Metryki systemu',
    'dashboard.features': 'Funkcje',
    'dashboard.liveStats': 'Statystyki na zywo',
    'dashboard.activePersons': 'Aktywne osoby',
    'dashboard.avgConfidence': 'Srednia pewnosc',
    'dashboard.totalDetections': 'Laczne detekcje',
    'dashboard.zoneOccupancy': 'Zajecie stref',

    // Status
    'status.apiServer': 'Serwer API',
    'status.hardware': 'Sprzet',
    'status.inference': 'Wnioskowanie',
    'status.streaming': 'Streaming',
    'status.dataSource': 'Zrodlo danych',

    // Metrics
    'metrics.cpu': 'Uzycie CPU',
    'metrics.memory': 'Uzycie pamieci',
    'metrics.disk': 'Uzycie dysku',

    // Benefits
    'benefit.throughWalls': 'Przez sciany',
    'benefit.throughWallsDesc': 'Dziala przez przeszkody stale bez linii wzroku',
    'benefit.privacy': 'Ochrona prywatnosci',
    'benefit.privacyDesc': 'Brak kamer i nagrywania - tylko analiza sygnalow WiFi',
    'benefit.realtime': 'Czas rzeczywisty',
    'benefit.realtimeDesc': 'Mapuje 24 regiony ciala w czasie rzeczywistym przy 100Hz',
    'benefit.lowCost': 'Niski koszt',
    'benefit.lowCostDesc': 'Zbudowany z komercyjnego sprzetu WiFi za $30',

    // Stats
    'stat.bodyRegions': 'Regiony ciala',
    'stat.samplingRate': 'Czestotliwosc',
    'stat.accuracy': 'Dokladnosc (AP@50)',
    'stat.hardwareCost': 'Koszt sprzetu',

    // Actions
    'action.startDetection': 'Rozpocznij detekcje',
    'action.stopDetection': 'Zatrzymaj detekcje',
    'action.toggleTheme': 'Zmien motyw',
    'action.exportData': 'Eksportuj dane',
    'action.screenshot': 'Zrob zrzut ekranu',

    // Connection
    'conn.connected': 'Polaczono',
    'conn.connecting': 'Laczenie...',
    'conn.offline': 'Offline',
    'conn.reconnecting': 'Ponowne laczenie...',
    'conn.live': 'Na zywo',
    'conn.simulated': 'Symulacja',

    // Misc
    'misc.loading': 'Ladowanie...',
    'misc.error': 'Wystapil blad',
    'misc.noData': 'Brak danych',
    'misc.close': 'Zamknij',
    'misc.cancel': 'Anuluj',
    'misc.confirm': 'Potwierdz',
    'misc.settings': 'Ustawienia',
    'misc.language': 'Jezyk'
  }
};

// Shared UI catalogue used by all three browser surfaces. Technical names and
// protocol identifiers intentionally stay in English in every locale.
const sharedUi = {
  'shell.skipToContent': ['Skip to main content', 'Przejdz do tresci', '跳至主要內容'],
  'shell.dashboard': ['Dashboard', 'Panel', '儀表板'],
  'shell.observatory': ['Observatory', 'Observatorium', 'Observatory'],
  'shell.poseFusion': ['Pose Fusion', 'Pose Fusion', 'Pose Fusion'],
  'shell.notifications': ['Notifications', 'Powiadomienia', '通知'],
  'shell.markRead': ['Mark read', 'Oznacz jako przeczytane', '標示為已讀'],
  'shell.clear': ['Clear', 'Wyczysc', '清除'],
  'shell.settings': ['Settings', 'Ustawienia', '設定'],
  'shell.display': ['Display', 'Ekran', '顯示'],
  'shell.monitoring': ['Monitoring', 'Monitorowanie', '監控'],
  'shell.data': ['Data', 'Dane', '資料'],
  'shell.reducedMotion': ['Reduced motion', 'Ograniczony ruch', '減少動態效果'],
  'shell.highContrast': ['High contrast', 'Wysoki kontrast', '高對比'],
  'shell.compactMode': ['Compact mode', 'Tryb kompaktowy', '精簡模式'],
  'shell.healthPolling': ['Health polling', 'Sprawdzanie stanu', '健康狀態輪詢'],
  'shell.autoReconnect': ['Auto-reconnect', 'Automatyczne ponowne laczenie', '自動重新連線'],
  'shell.account': ['Cognitum Account', 'Konto Cognitum', 'Cognitum 帳號'],
  'shell.apiAccess': ['API Access', 'Dostep API', 'API 存取'],
  'shell.tokenHelp': ['Bearer token (set only if the server enforces RUVIEW_API_TOKEN)', 'Token Bearer (ustaw tylko gdy serwer wymaga RUVIEW_API_TOKEN)', 'Bearer token（僅在伺服器強制使用 RUVIEW_API_TOKEN 時設定）'],
  'shell.saveApply': ['Save & Apply', 'Zapisz i zastosuj', '儲存並套用'],
  'shell.noToken': ['No token set (auth is off or unnecessary).', 'Token nie jest ustawiony (uwierzytelnianie jest wylaczone lub zbedne).', '未設定 token（驗證已關閉或不需要）。'],
  'shell.clearLocal': ['Clear local data', 'Wyczysc dane lokalne', '清除本機資料'],
  'shell.resetOnboarding': ['Reset onboarding', 'Zresetuj wprowadzenie', '重設新手導覽'],
  'shell.reset': ['Reset', 'Resetuj', '重設'],
  'shell.keyboardShortcuts': ['Keyboard Shortcuts', 'Skroty klawiaturowe', '鍵盤快捷鍵'],
  'shell.navigation': ['Navigation', 'Nawigacja', '導覽'],
  'shell.actions': ['Actions', 'Akcje', '操作'],
  'shell.general': ['General', 'Ogolne', '一般'],
  'shell.closeOverlay': ['Close overlay / dialog', 'Zamknij nakladke / okno', '關閉浮層／對話框'],
  'shell.activityLog': ['Activity Log', 'Dziennik aktywnosci', '活動記錄'],
  'shell.clearLog': ['Clear log', 'Wyczysc dziennik', '清除記錄'],
  'shell.commandPalette': ['Command palette', 'Paleta polecen', '指令選單'],
  'shell.searchCommands': ['Search commands', 'Szukaj polecen', '搜尋指令'],
  'shell.noCommands': ['No matching commands', 'Brak pasujacych polecen', '沒有符合的指令'],
  'shell.typeCommand': ['Type a command...', 'Wpisz polecenie...', '輸入指令…'],
  'shell.navigate': ['navigate', 'nawiguj', '導覽'],
  'shell.execute': ['execute', 'wykonaj', '執行'],
  'shell.close': ['close', 'zamknij', '關閉'],
  'shell.mobileHint': ['Tip: Press Ctrl+K for command palette', 'Wskazowka: Ctrl+K otwiera palete polecen', '提示：按 Ctrl+K 開啟指令選單'],
  'shell.welcome': ['Welcome to RuView', 'Witamy w RuView', '歡迎使用 RuView'],
  'shell.welcomeBody': ["WiFi-based human pose estimation that works through walls. Let's take a quick tour of the dashboard.", 'Estymacja pozy przez WiFi dzialajaca przez sciany. Zobaczmy krotki przewodnik po panelu.', '透過 WiFi 進行穿牆人體姿態估測。讓我們快速瀏覽儀表板。'],
  'shell.skipTour': ['Skip tour', 'Pomin przewodnik', '略過導覽'],
  'shell.next': ['Next', 'Dalej', '下一步'],
  'shell.back': ['Back', 'Wstecz', '上一步'],
  'shell.finish': ['Finish', 'Zakoncz', '完成'],
  'shell.backendUnavailable': ['Backend unavailable — start sensing-server', 'Backend niedostepny — uruchom sensing-server', 'Backend 無法使用—請啟動 sensing-server'],
  'shell.serverNoCognitum': ['This server does not support Cognitum sign-in.', 'Ten serwer nie obsluguje logowania Cognitum.', '此伺服器不支援 Cognitum 登入。'],
  'shell.serverNoSignin': ['This server does not require sign-in.', 'Ten serwer nie wymaga logowania.', '此伺服器不需要登入。'],
  'shell.sharedToken': ['This server uses a shared API token (see API Access below).', 'Ten serwer uzywa wspolnego tokenu API (patrz Dostep API ponizej).', '此伺服器使用共用 API token（請參閱下方 API 存取）。'],
  'shell.checking': ['Checking...', 'Sprawdzanie...', '檢查中…'],
  'shell.enterToken': ['Enter a token first, or use Clear to remove one.', 'Najpierw wpisz token lub uzyj Wyczysc, aby go usunac.', '請先輸入 token，或按「清除」移除。'],
  'shell.tokenSaved': ['Token saved and applied. Reloading...', 'Token zapisany i zastosowany. Ponowne ladowanie...', 'Token 已儲存並套用，正在重新載入…'],
  'shell.tokenCleared': ['Token cleared. Reloading...', 'Token usuniety. Ponowne ladowanie...', 'Token 已清除，正在重新載入…'],
  'shell.togglePerf': ['Toggle performance monitor', 'Przelacz monitor wydajnosci', '切換效能監視器'],
  'shell.toggleTheme': ['Toggle dark/light theme', 'Przelacz ciemny/jasny motyw', '切換深色／淺色主題'],
  'shell.toggleActivity': ['Toggle activity log', 'Przelacz dziennik aktywnosci', '切換活動記錄'],
  'shell.exportSensor': ['Export sensor data', 'Eksportuj dane czujnika', '匯出感知資料'],
  'shell.toggleFullscreen': ['Toggle fullscreen', 'Przelacz pelny ekran', '切換全螢幕'],
  'shell.takeScreenshot': ['Take screenshot', 'Zrob zrzut ekranu', '擷取螢幕畫面'],
  'shell.showShortcuts': ['Show keyboard shortcuts', 'Pokaz skroty klawiaturowe', '顯示鍵盤快捷鍵'],
  'shell.switchDashboard': ['Switch to Dashboard tab', 'Przejdz do karty Panel', '切換至儀表板分頁'],
  'shell.switchHardware': ['Switch to Hardware tab', 'Przejdz do karty Sprzet', '切換至硬體分頁'],
  'shell.switchDemo': ['Switch to Live Demo tab', 'Przejdz do karty Demo na zywo', '切換至即時展示分頁'],
  'shell.switchArchitecture': ['Switch to Architecture tab', 'Przejdz do karty Architektura', '切換至系統架構分頁'],
  'shell.switchPerformance': ['Switch to Performance tab', 'Przejdz do karty Wydajnosc', '切換至效能分頁'],
  'shell.switchApplications': ['Switch to Applications tab', 'Przejdz do karty Aplikacje', '切換至應用分頁'],
  'shell.switchSensing': ['Switch to Sensing tab', 'Przejdz do karty Czujniki', '切換至感知分頁'],
  'shell.switchTraining': ['Switch to Training tab', 'Przejdz do karty Trening', '切換至訓練分頁'],
  'shell.toggleInfo': ['Toggle info messages', 'Przelacz komunikaty informacyjne', '切換資訊訊息'],
  'shell.toggleWarnings': ['Toggle warnings', 'Przelacz ostrzezenia', '切換警告'],
  'shell.toggleErrors': ['Toggle errors', 'Przelacz bledy', '切換錯誤'],
  'shell.toggleConnections': ['Toggle connection events', 'Przelacz zdarzenia polaczenia', '切換連線事件'],
  'shell.dismiss': ['Dismiss', 'Odrzuc', '關閉'],

  'dashboard.connecting': ['Connecting...', 'Laczenie...', '連線中…'],
  'dashboard.reconnecting': ['RECONNECTING', 'PONOWNE LACZENIE', '重新連線中'],
  'dashboard.attempting': ['Attempting to connect...', 'Proba polaczenia...', '正在嘗試連線…'],
  'dashboard.offline': ['OFFLINE', 'OFFLINE', '離線'],
  'dashboard.serverFallback': ['Server unreachable, local fallback', 'Serwer nieosiagalny, tryb lokalny', '無法連上伺服器，改用本機備援'],
  'dashboard.healthy': ['HEALTHY', 'SPRAWNY', '正常'],
  'dashboard.apiHealthy': ['API server is running normally', 'Serwer API dziala prawidlowo', 'API 伺服器運作正常'],
  'dashboard.systemHealth': ['System Health', 'Stan systemu', '系統健康狀態'],
  'dashboard.performanceMetrics': ['Performance Metrics', 'Metryki wydajnosci', '效能指標'],
  'dashboard.connectionStatus': ['Connection Status:', 'Stan polaczenia:', '連線狀態：'],
  'dashboard.framesProcessed': ['Frames Processed:', 'Przetworzone ramki:', '已處理 frames：'],
  'dashboard.lastUpdate': ['Last Update:', 'Ostatnia aktualizacja:', '最後更新：'],
  'dashboard.errors': ['Errors:', 'Bledy:', '錯誤：'],
  'dashboard.livePose': ['Live Human Pose Detection', 'Wykrywanie pozy na zywo', '即時 Human Pose Detection'],
  'dashboard.humanPose': ['Human Pose Detection', 'Wykrywanie pozy czlowieka', 'Human Pose Detection'],
  'dashboard.estimationMode': ['Estimation Mode', 'Tryb estymacji', '估測模式'],
  'dashboard.signalDerived': ['Signal-Derived', 'Na podstawie sygnalu', 'Signal-Derived'],
  'dashboard.modelInference': ['Model Inference', 'Wnioskowanie modelu', 'Model Inference'],
  'dashboard.signalDescription': ['Keypoints are derived from live CSI signal features', 'Keypoints sa wyznaczane z cech sygnalu CSI na zywo', 'Keypoints 由即時 CSI 訊號特徵推導'],
  'dashboard.modelDescription': ['Pose is estimated by a trained neural network', 'Poza jest estymowana przez wytrenowana siec neuronowa', 'Pose 由已訓練的神經網路估測'],
  'dashboard.waitingFrame': ['Waiting for first frame...', 'Oczekiwanie na pierwsza ramke...', '等待第一個 frame…'],
  'dashboard.setupGuide': ['Setup Guide', 'Przewodnik konfiguracji', '設定指南'],
  'dashboard.oneEsp': ['Presence, breathing, gross motion', 'Obecnosc, oddech, duzy ruch', '存在、呼吸與大幅動作'],
  'dashboard.twoEsp': ['Body localization, motion direction', 'Lokalizacja ciala, kierunek ruchu', '人體定位與動作方向'],
  'dashboard.fourEsp': ['Individual limb tracking, full pose', 'Sledzenie konczyn, pelna poza', '個別肢體追蹤與完整 Pose'],
  'dashboard.forceReconnect': ['Force Reconnect', 'Wymus ponowne polaczenie', '強制重新連線'],
  'dashboard.debugInfo': ['Debug Information', 'Informacje debugowania', 'Debug 資訊'],
  'dashboard.exportLogs': ['Export Logs', 'Eksportuj logi', '匯出 Logs'],
  'dashboard.clearErrors': ['Clear Errors', 'Wyczysc bledy', '清除錯誤'],
  'dashboard.good': ['Good', 'Dobry', '良好'],
  'dashboard.poor': ['Poor', 'Slaby', '不佳'],

  'sensing.title': ['Live WiFi Sensing', 'Detekcja WiFi na zywo', '即時 WiFi 感知'],
  'sensing.about': ['About This Data', 'O tych danych', '關於這些資料'],
  'sensing.noNodes': ['No nodes detected', 'Nie wykryto wezlow', '未偵測到 nodes'],
  'sensing.nodeStatus': ['NODE STATUS', 'STAN WEZLOW', 'NODE 狀態'],
  'sensing.signalFeatures': ['Signal Features', 'Cechy sygnalu', '訊號特徵'],
  'sensing.classification': ['Classification', 'Klasyfikacja', '分類'],
  'sensing.presence': ['Presence', 'Obecnosc', '存在狀態'],
  'sensing.persons': ['Persons', 'Osoby', '人數'],
  'sensing.sampleRate': ['Sample Rate', 'Czestotliwosc probkowania', '取樣率'],
  'sensing.breathingBand': ['Breathing Band', 'Pasmo oddechu', '呼吸頻帶'],
  'sensing.motionBand': ['Motion Band', 'Pasmo ruchu', '動作頻帶'],
  'sensing.spectralPower': ['Spectral Power', 'Moc widmowa', '頻譜功率'],
  'sensing.dominantFreq': ['Dominant Freq', 'Dominujaca czestotliwosc', '主頻率'],
  'sensing.changePoints': ['Change Points', 'Punkty zmian', '變化點'],

  'settings.pose': ['Pose Detection Settings', 'Ustawienia wykrywania pozy', 'Pose Detection 設定'],
  'settings.model': ['Model Configuration', 'Konfiguracja modelu', 'Model 設定'],
  'settings.detection': ['Detection', 'Wykrywanie', '偵測'],
  'settings.rendering': ['Rendering', 'Renderowanie', 'Rendering'],
  'settings.performance': ['Performance', 'Wydajnosc', '效能'],
  'settings.connection': ['Connection', 'Polaczenie', '連線'],
  'settings.training': ['Training', 'Trening', 'Training'],
  'settings.colors': ['Colors', 'Kolory', '色彩'],
  'settings.confThreshold': ['Confidence Threshold:', 'Prog pewnosci:', '信賴度閾值：'],
  'settings.maxPersons': ['Max Persons:', 'Maks. osob:', '人數上限：'],
  'settings.showSkeleton': ['Show Skeleton:', 'Pokaz szkielet:', '顯示 Skeleton：'],
  'settings.showKeypoints': ['Show Keypoints:', 'Pokaz keypoints:', '顯示 Keypoints：'],
  'settings.showConfidence': ['Show Confidence:', 'Pokaz pewnosc:', '顯示信賴度：'],
  'settings.showBounding': ['Show Bounding Box:', 'Pokaz Bounding Box:', '顯示 Bounding Box：'],
  'settings.maxFps': ['Max FPS:', 'Maks. FPS:', 'FPS 上限：'],
  'settings.inferenceDevice': ['Inference Device:', 'Urzadzenie inference:', 'Inference 裝置：'],
  'settings.inferenceThreads': ['Inference Threads:', 'Watki inference:', 'Inference threads：'],
  'settings.autoReconnect': ['Auto Reconnect:', 'Automatyczne laczenie:', '自動重新連線：'],
  'settings.heartbeat': ['Heartbeat Interval (ms):', 'Interwal heartbeat (ms):', 'Heartbeat 間隔（ms）：'],
  'settings.maxReconnect': ['Max Reconnect Attempts:', 'Maks. prob polaczenia:', '重新連線次數上限：'],
  'settings.timeout': ['Timeout (ms):', 'Timeout (ms):', 'Timeout（ms）：'],
  'settings.debugLogging': ['Debug Logging:', 'Logowanie debug:', 'Debug logging：'],
  'settings.defaultModel': ['Default Model Path:', 'Domyslna sciezka modelu:', '預設 Model 路徑：'],
  'settings.progressive': ['Progressive Loading:', 'Ladowanie progresywne:', 'Progressive Loading：'],
  'settings.autoLoad': ['Auto-load Model on Startup:', 'Auto-ladowanie modelu przy starcie:', '啟動時自動載入 Model：'],
  'settings.epochs': ['Default Epochs:', 'Domyslne epoki:', '預設 epochs：'],
  'settings.batch': ['Default Batch Size:', 'Domyslny batch size:', '預設 batch size：'],
  'settings.learningRate': ['Default Learning Rate:', 'Domyslny learning rate:', '預設 learning rate：'],
  'settings.patience': ['Early Stopping Patience:', 'Early Stopping patience:', 'Early Stopping patience：'],
  'settings.checkpoint': ['Checkpoint Directory:', 'Katalog checkpoint:', 'Checkpoint 目錄：'],
  'settings.recordingDir': ['Recording Directory:', 'Katalog nagran:', '錄製資料目錄：'],
  'settings.validation': ['Enable Validation:', 'Wlacz walidacje:', '啟用 Validation：'],
  'settings.smoothing': ['Enable Smoothing:', 'Wlacz wygladzanie:', '啟用平滑處理：'],
  'settings.advancedShow': ['Show Advanced', 'Pokaz zaawansowane', '顯示進階設定'],
  'settings.advancedHide': ['Hide Advanced', 'Ukryj zaawansowane', '隱藏進階設定'],
  'settings.ready': ['Settings ready', 'Ustawienia gotowe', '設定已就緒'],

  // Dashboard content created by feature modules after initial page load.
  'hardware.title': ['Hardware Configuration', 'Konfiguracja sprzętu', '硬體設定'],
  'hardware.array': ['3×3 Antenna Array', 'Matryca anten 3×3', '3×3 天線陣列'],
  'hardware.toggleHint': ['Click antennas to toggle their state', 'Kliknij antenę, aby zmienić jej stan', '點選天線以切換狀態'],
  'hardware.transmitters': ['Transmitters (3)', 'Nadajniki (3)', '發射器（3）'],
  'hardware.receivers': ['Receivers (6)', 'Odbiorniki (6)', '接收器（6）'],
  'hardware.activeTx': ['Active TX:', 'Aktywne TX:', '啟用的 TX：'],
  'hardware.activeRx': ['Active RX:', 'Aktywne RX:', '啟用的 RX：'],
  'hardware.signalQuality': ['Signal Quality:', 'Jakość sygnału:', '訊號品質：'],
  'hardware.wifiConfig': ['WiFi Configuration', 'Konfiguracja WiFi', 'WiFi 設定'],
  'hardware.frequency': ['Frequency', 'Częstotliwość', '頻率'],
  'hardware.subcarriers': ['Subcarriers', 'Podnośne', '子載波'],
  'hardware.totalCost': ['Total Cost', 'Łączny koszt', '總成本'],
  'hardware.realtimeCsi': ['Real-time CSI Data', 'Dane CSI w czasie rzeczywistym', '即時 CSI 資料'],
  'hardware.amplitude': ['Amplitude:', 'Amplituda:', '振幅：'],
  'hardware.phase': ['Phase:', 'Faza:', '相位：'],

  'demo.offlineLocal': ['OFFLINE — SERVER UNREACHABLE, LOCAL SIM', 'OFFLINE — SERWER NIEDOSTĘPNY, LOKALNA SYMULACJA', '離線 — 無法連上伺服器，使用本機模擬'],
  'demo.offlineLocalRuntime': ['OFFLINE — Server Unreachable, Local Sim', 'OFFLINE — serwer niedostępny, lokalna symulacja', '離線 — 無法連上伺服器，使用本機模擬'],
  'demo.reconnectingServer': ['RECONNECTING TO SERVER...', 'PONOWNE ŁĄCZENIE Z SERWEREM...', '正在重新連上伺服器…'],
  'demo.liveHardware': ['LIVE — ESP32 Hardware Connected', 'LIVE — połączono sprzęt ESP32', '即時 — ESP32 硬體已連線'],
  'demo.simNoHardware': ['SIMULATED DATA — No Hardware Detected', 'DANE SYMULOWANE — nie wykryto sprzętu', '模擬資料 — 未偵測到硬體'],
  'demo.activeLive': ['Active — ESP32 Live', 'Aktywne — ESP32 Live', '使用中 — ESP32 即時資料'],
  'demo.activeServerSim': ['Active — Simulated Data', 'Aktywne — dane symulowane', '使用中 — 模擬資料'],
  'demo.activeOfflineSim': ['Active — Offline Simulation', 'Aktywne — symulacja offline', '使用中 — 離線模擬'],
  'demo.debug': ['Debug Mode', 'Tryb debugowania', 'Debug 模式'],
  'demo.zone1': ['Zone 1', 'Strefa 1', '區域 1'],
  'demo.zone2': ['Zone 2', 'Strefa 2', '區域 2'],
  'demo.zone3': ['Zone 3', 'Strefa 3', '區域 3'],
  'demo.uptime': ['Uptime:', 'Czas pracy:', '運作時間：'],
  'demo.never': ['Never', 'Nigdy', '從未'],
  'demo.modelControl': ['Model Control', 'Sterowanie Modelem', 'Model 控制'],
  'demo.modelLabel': ['Model:', 'Model:', 'Model：'],
  'demo.signalNoModel': ['Signal-Derived (no model)', 'Na podstawie sygnału (bez Modelu)', 'Signal-Derived（無 Model）'],
  'demo.loadModel': ['Load Model', 'Wczytaj Model', '載入 Model'],
  'demo.noModel': ['No model loaded', 'Nie wczytano Modelu', '尚未載入 Model'],
  'demo.compareModel': ['Compare: Signal vs Model', 'Porównaj: sygnał i Model', '比較：Signal 與 Model'],
  'demo.off': ['Off', 'Wył.', '關閉'],
  'demo.openTraining': ['Open Training Panel', 'Otwórz panel Training', '開啟 Training 面板'],
  'demo.record60': ['Record 60s', 'Nagraj 60 s', '錄製 60 秒'],
  'demo.trainedModel': ['4+ ESP32s + trained model', '4+ ESP32 + wytrenowany Model', '4+ ESP32＋已訓練 Model'],
  'demo.signalModeHelp': ['Signal-Derived mode uses aggregate CSI features. For per-limb tracking, load a trained .rvf model with --model path.rvf and use 4+ sensors.', 'Tryb Signal-Derived korzysta ze zbiorczych cech CSI. Aby śledzić kończyny, wczytaj wytrenowany Model .rvf przez --model path.rvf i użyj co najmniej 4 sensorów.', 'Signal-Derived 模式使用彙整的 CSI 特徵。若要追蹤個別肢體，請以 --model path.rvf 載入已訓練的 .rvf Model，並使用至少 4 個感測器。'],
  'demo.apiHealth': ['API Health:', 'Stan API:', 'API 狀態：'],
  'demo.poseService': ['Pose Service:', 'Usługa Pose:', 'Pose 服務：'],

  'architecture.title': ['System Architecture', 'Architektura systemu', '系統架構'],
  'architecture.csiInput': ['CSI Input', 'Wejście CSI', 'CSI 輸入'],
  'architecture.csiInputDesc': ['Channel State Information collected from WiFi antenna array', 'Channel State Information zebrane z matrycy anten WiFi', '從 WiFi 天線陣列收集 Channel State Information'],
  'architecture.phase': ['Phase Sanitization', 'Korekcja fazy', '相位校正'],
  'architecture.phaseDesc': ['Remove hardware-specific noise and normalize signal phase', 'Usuwa szum sprzętowy i normalizuje fazę sygnału', '移除硬體特有雜訊並正規化訊號相位'],
  'architecture.translation': ['Modality Translation', 'Translacja modalności', '模態轉換'],
  'architecture.translationDesc': ['Convert WiFi signals to visual representation using CNN', 'Konwertuje sygnały WiFi na reprezentację wizualną przy użyciu CNN', '使用 CNN 將 WiFi 訊號轉為視覺表示'],
  'architecture.extractDesc': ['Extract human pose keypoints and body part segmentation', 'Wyodrębnia keypoints Pose i segmentację części ciała', '擷取人體 Pose keypoints 與身體部位分割'],
  'architecture.output': ['Wireframe Output', 'Wyjście Wireframe', 'Wireframe 輸出'],
  'architecture.outputDesc': ['Generate final human pose wireframe visualization', 'Generuje końcową wizualizację Wireframe ludzkiej Pose', '產生最終人體 Pose Wireframe 視覺化'],

  'performance.title': ['Performance Analysis', 'Analiza wydajności', '效能分析'],
  'performance.wifiLayout': ['WiFi-based (Same Layout)', 'WiFi (ten sam układ)', 'WiFi（相同空間配置）'],
  'performance.imageRef': ['Image-based (Reference)', 'Obraz (wartość odniesienia)', '影像（參考值）'],
  'performance.averagePrecision': ['Average Precision:', 'Średnia precyzja:', '平均精確率：'],
  'performance.prosCons': ['Advantages & Limitations', 'Zalety i ograniczenia', '優勢與限制'],
  'performance.advantages': ['Advantages', 'Zalety', '優勢'],
  'performance.limitations': ['Limitations', 'Ograniczenia', '限制'],
  'performance.throughWall': ['Through-wall detection', 'Detekcja przez ściany', '穿牆偵測'],
  'performance.privacy': ['Privacy preserving', 'Ochrona prywatności', '保障隱私'],
  'performance.lighting': ['Lighting independent', 'Niezależność od oświetlenia', '不受照明影響'],
  'performance.lowCost': ['Low cost hardware', 'Tani sprzęt', '低成本硬體'],
  'performance.existingWifi': ['Uses existing WiFi', 'Wykorzystuje istniejące WiFi', '可使用既有 WiFi'],
  'performance.layoutDrop': ['Performance drops in different layouts', 'Spadek wydajności w innych układach', '空間配置改變時效能會下降'],
  'performance.compatible': ['Requires WiFi-compatible devices', 'Wymaga urządzeń zgodnych z WiFi', '需要 WiFi 相容裝置'],
  'performance.syncData': ['Training requires synchronized data', 'Training wymaga zsynchronizowanych danych', 'Training 需要同步資料'],

  'applications.title': ['Real-World Applications', 'Zastosowania praktyczne', '實際應用'],
  'applications.elderly': ['Elderly Care Monitoring', 'Monitoring opieki nad seniorami', '長者照護監測'],
  'applications.elderlyDesc': ['Monitor elderly individuals for falls or emergencies without invading privacy. Track movement patterns and detect anomalies in daily routines.', 'Monitoruje upadki i nagłe zdarzenia seniorów bez naruszania prywatności. Śledzi wzorce ruchu i wykrywa anomalie codziennych czynności.', '在不侵犯隱私的情況下監測長者跌倒或緊急事件，追蹤活動模式並偵測日常作息異常。'],
  'applications.fall': ['Fall Detection', 'Wykrywanie upadków', '跌倒偵測'],
  'applications.activity': ['Activity Monitoring', 'Monitoring aktywności', '活動監測'],
  'applications.emergency': ['Emergency Alert', 'Alarm awaryjny', '緊急警報'],
  'applications.security': ['Home Security Systems', 'Systemy bezpieczeństwa domu', '居家安全系統'],
  'applications.securityDesc': ['Detect intruders and monitor home security without visible cameras. Track multiple persons and identify suspicious movement patterns.', 'Wykrywa intruzów bez widocznych kamer, śledzi wiele osób i rozpoznaje podejrzane wzorce ruchu.', '不使用可見 Camera 即可偵測入侵者並監控居家安全，也能追蹤多人及識別可疑移動模式。'],
  'applications.intrusion': ['Intrusion Detection', 'Wykrywanie włamań', '入侵偵測'],
  'applications.multi': ['Multi-person Tracking', 'Śledzenie wielu osób', '多人追蹤'],
  'applications.invisible': ['Invisible Monitoring', 'Niewidoczny monitoring', '隱形監測'],
  'applications.healthcare': ['Healthcare Patient Monitoring', 'Monitoring pacjentów', '醫療病患監測'],
  'applications.healthcareDesc': ['Monitor patients in hospitals and care facilities. Track vital signs through movement analysis and detect health emergencies.', 'Monitoruje pacjentów, śledzi parametry życiowe przez analizę ruchu i wykrywa nagłe zdarzenia zdrowotne.', '監測醫院與照護機構中的病患，透過動作分析追蹤生命徵象並偵測醫療緊急事件。'],
  'applications.vital': ['Vital Sign Analysis', 'Analiza parametrów życiowych', '生命徵象分析'],
  'applications.movement': ['Movement Tracking', 'Śledzenie ruchu', '動作追蹤'],
  'applications.healthAlerts': ['Health Alerts', 'Alerty zdrowotne', '健康警示'],
  'applications.building': ['Smart Building Occupancy', 'Obecność w inteligentnym budynku', '智慧建築占用監測'],
  'applications.buildingDesc': ['Optimize building energy consumption by tracking occupancy patterns. Control lighting, HVAC, and security systems automatically.', 'Optymalizuje zużycie energii przez śledzenie obecności oraz automatycznie steruje oświetleniem, HVAC i bezpieczeństwem.', '追蹤占用模式以最佳化建築能源使用，並自動控制照明、HVAC 與安全系統。'],
  'applications.energy': ['Energy Optimization', 'Optymalizacja energii', '能源最佳化'],
  'applications.occupancy': ['Occupancy Tracking', 'Śledzenie obecności', '占用追蹤'],
  'applications.smart': ['Smart Controls', 'Inteligentne sterowanie', '智慧控制'],
  'applications.arvr': ['AR/VR Applications', 'Zastosowania AR/VR', 'AR/VR 應用'],
  'applications.arvrDesc': ['Enable full-body tracking for virtual and augmented reality applications without wearing additional sensors or cameras.', 'Umożliwia śledzenie całego ciała w AR/VR bez dodatkowych sensorów lub kamer.', '無需配戴額外感測器或 Camera，即可為 AR/VR 應用提供全身追蹤。'],
  'applications.fullBody': ['Full Body Tracking', 'Śledzenie całego ciała', '全身追蹤'],
  'applications.sensorFree': ['Sensor-free', 'Bez sensorów', '免穿戴感測器'],
  'applications.immersive': ['Immersive Experience', 'Immersyjne wrażenia', '沉浸式體驗'],
  'applications.considerations': ['Implementation Considerations', 'Uwagi wdrożeniowe', '導入注意事項'],
  'applications.considerationsDesc': ['While WiFi DensePose offers revolutionary capabilities, successful implementation requires careful consideration of environment setup, data privacy regulations, and system calibration for optimal performance.', 'Skuteczne wdrożenie WiFi DensePose wymaga uwzględnienia konfiguracji otoczenia, przepisów o prywatności i kalibracji systemu.', 'WiFi DensePose 雖具突破性能力，成功導入仍須妥善規劃環境配置、資料隱私規範與系統校正，才能獲得最佳效能。'],

  'sensing.offlineClient': ['OFFLINE — CLIENT SIMULATION', 'OFFLINE — SYMULACJA KLIENTA', '離線 — 用戶端模擬'],
  'sensing.simulated': ['simulated', 'symulowane', '模擬資料'],
  'sensing.aboutIntro': ['Metrics are computed from WiFi Channel State Information (CSI). With', 'Metryki są obliczane z WiFi Channel State Information (CSI). Przy', '指標由 WiFi Channel State Information（CSI）計算。使用'],
  'sensing.aboutMiddle': ['you get presence detection, breathing estimation, and gross motion. Add', 'otrzymujesz wykrywanie obecności, oddechu i dużego ruchu. Dodaj', '可偵測存在、呼吸及大幅動作；增加至'],
  'sensing.aboutEnd': ['around the room for spatial resolution and limb-level tracking.', 'wokół pomieszczenia, aby uzyskać rozdzielczość przestrzenną i śledzenie kończyn.', '並配置在房間周圍，可提供空間解析與肢體層級追蹤。'],
  'sensing.espNodes': ['ESP32 node(s)', 'węzły ESP32', '個 ESP32 node'],
  'sensing.details': ['Detailed Data', 'Dane szczegółowe', '詳細資料'],

  'training.modelTraining': ['Model Training', 'Training Modelu', 'Model Training'],
  'training.description': ['Record CSI data, train pose estimation models, and manage .rvf files', 'Nagrywaj dane CSI, trenuj Modele estymacji Pose i zarządzaj plikami .rvf', '錄製 CSI 資料、訓練 Pose Estimation Model，並管理 .rvf 檔案'],
  'training.collapse': ['Collapse', 'Zwiń', '收合'],
  'training.baseModel': ['Base Model (opt.)', 'Model bazowy (opc.)', '基礎 Model（選填）'],
  'training.loraProfile': ['LoRA Profile (opt.)', 'Profil LoRA (opc.)', 'LoRA Profile（選填）'],
  'training.availableModels': ['Available Models', 'Dostępne Modele', '可用 Models'],

  // Accessibility labels and compact shell controls.
  'a11y.themeLight': ['Switch to light theme', 'Przełącz na jasny motyw', '切換為淺色主題'],
  'a11y.themeDark': ['Switch to dark theme', 'Przełącz na ciemny motyw', '切換為深色主題'],
  'a11y.apiVersion': ['API version', 'Wersja API', 'API 版本'],
  'a11y.environment': ['Environment', 'Środowisko', '執行環境'],
  'a11y.systemHealth': ['System health', 'Stan systemu', '系統健康狀態'],
  'a11y.systemUptime': ['System uptime', 'Czas pracy systemu', '系統運作時間'],
  'a11y.sessionUptime': ['Session uptime', 'Czas sesji', '工作階段時間'],
  'a11y.mainNav': ['Main navigation', 'Główna nawigacja', '主要導覽'],
  'a11y.perfMonitor': ['Performance monitor', 'Monitor wydajności', '效能監視器'],
  'a11y.closePerf': ['Close performance monitor', 'Zamknij monitor wydajności', '關閉效能監視器'],
  'a11y.activityLog': ['Activity log', 'Dziennik aktywności', '活動記錄'],
  'a11y.closeActivity': ['Close activity log', 'Zamknij dziennik aktywności', '關閉活動記錄'],
  'a11y.commands': ['Commands', 'Polecenia', '指令'],
  'a11y.mobileNav': ['Mobile navigation', 'Nawigacja mobilna', '行動版導覽'],
  'a11y.notificationHistory': ['Notification history', 'Historia powiadomień', '通知記錄'],
  'a11y.quickSettings': ['Quick settings', 'Szybkie ustawienia', '快速設定'],
  'a11y.keyboardShortcuts': ['Keyboard shortcuts', 'Skróty klawiaturowe', '鍵盤快捷鍵'],
  'a11y.onboarding': ['Onboarding tour', 'Samouczek', '新手導覽'],
  'a11y.pasteToken': ['Paste token...', 'Wklej token...', '貼上 token…'],
  'a11y.changeScenario': ['Change scenario', 'Zmień scenariusz', '切換情境'],
  'a11y.autoCycling': ['Auto-cycling', 'Automatyczne przełączanie', '自動輪播中'],
  'a11y.architectureImage': ['WiFi DensePose Architecture', 'Architektura WiFi DensePose', 'WiFi DensePose 架構'],
  'shell.closeLower': ['close', 'zamknij', '關閉'],
  'shell.up': ['Up', 'W górę', '向上'],
  'shell.down': ['Down', 'W dół', '向下'],

  'obs.keyOrbit': ['[A] Orbit', '[A] Orbita', '[A] 環繞視角'],
  'obs.keyScenario': ['[D] Scenario', '[D] Scenariusz', '[D] 情境'],
  'obs.keySettings': ['[S] Settings', '[S] Ustawienia', '[S] 設定'],
  'obs.keyPause': ['[Space] Pause', '[Spacja] Pauza', '[Space] 暫停'],
  'obs.glowIntensity': ['Glow Intensity', 'Intensywność poświaty', '發光強度'],
  'obs.particleTrail': ['Particle Trail', 'Smuga cząstek', '粒子軌跡'],
  'obs.wireColor': ['Wireframe Color', 'Kolor Wireframe', 'Wireframe 顏色'],
  'obs.jointColor': ['Joint Color', 'Kolor Joint', 'Joint 顏色'],
  'obs.auraOpacity': ['Aura Opacity', 'Krycie aury', 'Aura 不透明度'],
  'obs.roomBrightness': ['Room Brightness', 'Jasność pomieszczenia', '房間亮度'],
  'obs.showBoundary': ['Show Room Boundary', 'Pokaż granice pokoju', '顯示房間邊界'],
  'obs.autoCycle30': ['Auto-Cycle (30s)', 'Auto-cykl (30 s)', '自動輪播（30 秒）'],
  'obs.coreSensing': ['Core Sensing', 'Podstawowa detekcja', '核心感知'],
  'obs.vitalBreathing': ['Vital Signs (Breathing)', 'Parametry życiowe (oddech)', '生命徵象（呼吸）'],
  'obs.multiTracking': ['Multi-Person Tracking', 'Śledzenie wielu osób', '多人追蹤'],
  'obs.fallDetection': ['Fall Detection', 'Wykrywanie upadku', '跌倒偵測'],
  'obs.medicalHealth': ['Medical / Health', 'Medycyna / zdrowie', '醫療／健康'],
  'obs.sleepApnea': ['Sleep Monitoring (Apnea)', 'Monitoring snu (bezdech)', '睡眠監測（Apnea）'],
  'obs.elderlyGait': ['Elderly Care (Gait)', 'Opieka senioralna (chód)', '長者照護（Gait）'],
  'obs.fitnessTracking': ['Fitness Tracking', 'Śledzenie fitness', '健身追蹤'],
  'obs.security': ['Security', 'Bezpieczeństwo', '安全'],
  'obs.intrusionDetection': ['Intrusion Detection', 'Wykrywanie włamań', '入侵偵測'],
  'obs.buildingRetail': ['Building / Retail', 'Budynek / handel', '建築／零售'],
  'obs.crowdOccupancy': ['Crowd Occupancy (4 ppl)', 'Obecność tłumu (4 os.)', '人群占用（4 人）'],
  'obs.gestureDtw': ['Gesture Control (DTW)', 'Sterowanie gestami (DTW)', '手勢控制（DTW）'],
  'obs.disasterTactical': ['Disaster / Tactical', 'Katastrofa / działania taktyczne', '災害／戰術'],
  'obs.searchWifiMat': ['Search & Rescue (WiFi-Mat)', 'Poszukiwanie i ratunek (WiFi-Mat)', '搜救（WiFi-Mat）'],
  'pose.weakMixed': ['Weak', 'Słaby', '微弱'],

  'common.start': ['Start', 'Start', '開始'],
  'common.stop': ['Stop', 'Stop', '停止'],
  'common.pause': ['Pause', 'Pauza', '暫停'],
  'common.resume': ['Resume', 'Wznow', '繼續'],
  'common.connect': ['Connect', 'Polacz', '連線'],
  'common.connected': ['Connected', 'Polaczono', '已連線'],
  'common.connecting': ['Connecting', 'Laczenie', '連線中'],
  'common.reconnect': ['Reconnect', 'Polacz ponownie', '重新連線'],
  'common.disconnected': ['Disconnected', 'Rozlaczono', '已中斷連線'],
  'common.ready': ['Ready', 'Gotowy', '就緒'],
  'common.unknown': ['Unknown', 'Nieznany', '未知'],
  'common.refresh': ['Refresh', 'Odswiez', '重新整理'],
  'common.delete': ['Delete', 'Usun', '刪除'],
  'common.load': ['Load', 'Zaladuj', '載入'],
  'common.unload': ['Unload', 'Wyladuj', '卸載'],
  'common.export': ['Export', 'Eksportuj', '匯出'],
  'common.import': ['Import', 'Importuj', '匯入'],
  'common.cancel': ['Cancel', 'Anuluj', '取消'],
  'common.close': ['Close', 'Zamknij', '關閉'],
  'common.advanced': ['Advanced', 'Zaawansowane', '進階'],
  'common.details': ['Details', 'Szczegoly', '詳細資料'],
  'common.none': ['None', 'Brak', '無'],
  'common.idle': ['Idle', 'Bezczynny', '閒置'],
  'common.completed': ['Completed', 'Zakonczono', '已完成'],
  'common.recording': ['Recording...', 'Nagrywanie...', '錄製中…'],
  'common.noNotifications': ['No notifications', 'Brak powiadomien', '沒有通知'],

  'pose.title': ['RuView — Dual-Modal Pose Estimation', 'RuView — Dwumodalna estymacja pozy', 'RuView — 雙模態 Pose Estimation'],
  'pose.subtitle': ['Dual-Modal Pose Estimation — Live Video + WiFi CSI Fusion', 'Dwumodalna estymacja pozy — obraz na zywo + fuzja WiFi CSI', '雙模態 Pose Estimation — 即時影像＋WiFi CSI Fusion'],
  'pose.dualMode': ['Dual Mode (Video + CSI)', 'Tryb podwojny (Video + CSI)', '雙模態（Video＋CSI）'],
  'pose.videoOnly': ['Video Only', 'Tylko Video', '僅 Video'],
  'pose.csiOnlyWifi': ['CSI Only (WiFi)', 'Tylko CSI (WiFi)', '僅 CSI（WiFi）'],
  'pose.cameraPrompt': ['Enable your webcam for live video pose estimation.', 'Wlacz kamere internetowa do estymacji pozy z obrazu na zywo.', '啟用 webcam 以進行即時 Video Pose Estimation。'],
  'pose.cameraAlternative': ['Or switch to CSI Only mode for WiFi-based sensing.', 'Lub przelacz na tryb CSI Only do detekcji przez WiFi.', '或切換至 CSI Only 模式進行 WiFi 感知。'],
  'pose.enableCamera': ['Enable Camera', 'Wlacz kamere', '啟用 Camera'],
  'pose.cameraDenied': ['Camera access denied. Try CSI-only mode.', 'Odmowa dostepu do kamery. Sprobuj trybu CSI-only.', 'Camera 存取遭拒，請改用 CSI-only 模式。'],
  'pose.fusionConfidence': ['Fusion Confidence', 'Pewnosc fuzji', 'Fusion 信賴度'],
  'pose.video': ['Video', 'Video', 'Video'],
  'pose.fused': ['Fused', 'Polaczone', 'Fused'],
  'pose.crossModal': ['Cross-modal:', 'Miedzymodalne:', '跨模態：'],
  'pose.csiHeatmap': ['CSI Amplitude Heatmap', 'Mapa amplitudy CSI', 'CSI 振幅熱圖'],
  'pose.rssiStrength': ['RSSI Signal Strength', 'Sila sygnalu RSSI', 'RSSI 訊號強度'],
  'pose.embedding': ['Embedding Space (2D Projection)', 'Przestrzen embedding (projekcja 2D)', 'Embedding 空間（2D 投影）'],
  'pose.attentionPipeline': ['RuVector WASM Attention Pipeline', 'Pipeline RuVector WASM Attention', 'RuVector WASM Attention Pipeline'],
  'pose.energy': ['Energy:', 'Energia:', 'Energy：'],
  'pose.refinement': ['Refinement:', 'Doprecyzowanie:', 'Refinement：'],
  'pose.impact': ['Pose Impact:', 'Wplyw na poze:', 'Pose 影響：'],
  'pose.pipelineLatency': ['Pipeline Latency', 'Opoznienie pipeline', 'Pipeline 延遲'],
  'pose.total': ['Total', 'Razem', '總計'],
  'pose.controls': ['Controls', 'Sterowanie', '控制項'],
  'pose.confidence': ['Confidence', 'Pewnosc', '信賴度'],
  'pose.liveCsi': ['Live CSI Source', 'Zrodlo Live CSI', '即時 CSI 來源'],
  'pose.backDashboard': ['← Dashboard', '← Panel', '← 儀表板'],
  'pose.toObservatory': ['Observatory →', 'Observatorium →', 'Observatory →'],
  'pose.weak': ['WEAK', 'SLABY', '弱'],
  'pose.fair': ['FAIR', 'DOSTATECZNY', '普通'],
  'pose.good': ['GOOD', 'DOBRY', '良好'],
  'pose.excellent': ['EXCELLENT', 'DOSKONALY', '極佳'],

  'obs.title': ['RuView Observatory — WiFi DensePose', 'RuView Observatory — WiFi DensePose', 'RuView Observatory — WiFi DensePose'],
  'obs.tagline': ['WiFi DensePose Sensing Observatory', 'Observatorium detekcji WiFi DensePose', 'WiFi DensePose 感知 Observatory'],
  'obs.autoCycle': ['Auto-Cycle', 'Auto-cykl', '自動輪播'],
  'obs.emptyRoom': ['Empty Room', 'Pusty pokoj', '空房間'],
  'obs.vitalSigns': ['Vital Signs', 'Parametry zyciowe', '生命徵象'],
  'obs.multiPerson': ['Multi-Person', 'Wiele osob', '多人'],
  'obs.fallDetect': ['Fall Detect', 'Wykrywanie upadku', '跌倒偵測'],
  'obs.sleepMonitor': ['Sleep Monitor', 'Monitor snu', '睡眠監測'],
  'obs.intrusion': ['Intrusion', 'Wlamanie', '入侵'],
  'obs.gestureCtrl': ['Gesture Ctrl', 'Sterowanie gestami', '手勢控制'],
  'obs.crowd': ['Crowd (4 ppl)', 'Tlum (4 os.)', '人群（4 人）'],
  'obs.searchRescue': ['Search Rescue', 'Poszukiwanie i ratunek', '搜救'],
  'obs.elderlyCare': ['Elderly Care', 'Opieka senioralna', '長者照護'],
  'obs.fitness': ['Fitness', 'Fitness', '健身'],
  'obs.securityPatrol': ['Security Patrol', 'Patrol bezpieczenstwa', '安全巡邏'],
  'obs.heartRate': ['Heart Rate', 'Tetno', '心率'],
  'obs.respiration': ['Respiration', 'Oddech', '呼吸'],
  'obs.confidence': ['Confidence', 'Pewnosc', '信賴度'],
  'obs.wifiSignal': ['WiFi Signal', 'Sygnal WiFi', 'WiFi 訊號'],
  'obs.variance': ['Variance', 'Wariancja', '變異數'],
  'obs.motion': ['Motion', 'Ruch', '動作'],
  'obs.persons': ['Persons', 'Osoby', '人數'],
  'obs.presence': ['Presence', 'Obecnosc', '存在狀態'],
  'obs.absent': ['ABSENT', 'BRAK', '無人'],
  'obs.present': ['PRESENT', 'OBECNY', '有人'],
  'obs.active': ['ACTIVE', 'AKTYWNY', '活動中'],
  'obs.humanPose': ['Human Pose Estimation', 'Estymacja pozy czlowieka', 'Human Pose Estimation'],
  'obs.vitalMonitoring': ['Vital Sign Monitoring', 'Monitorowanie parametrow zyciowych', '生命徵象監測'],
  'obs.presenceDetection': ['Presence Detection', 'Wykrywanie obecnosci', '存在偵測'],
  'obs.rendering': ['Rendering', 'Renderowanie', 'Rendering'],
  'obs.wireframe': ['Wireframe', 'Szkielet', 'Wireframe'],
  'obs.scene': ['Scene', 'Scena', '場景'],
  'obs.bloomStrength': ['Bloom Strength', 'Sila bloom', 'Bloom 強度'],
  'obs.bloomRadius': ['Bloom Radius', 'Promien bloom', 'Bloom 半徑'],
  'obs.bloomThreshold': ['Bloom Threshold', 'Prog bloom', 'Bloom 閾值'],
  'obs.exposure': ['Exposure', 'Ekspozycja', '曝光'],
  'obs.vignette': ['Vignette', 'Winieta', '暗角'],
  'obs.filmGrain': ['Film Grain', 'Ziarno filmu', 'Film Grain'],
  'obs.chromatic': ['Chromatic Aberration', 'Aberracja chromatyczna', '色差'],
  'obs.boneThickness': ['Bone Thickness', 'Grubosc kosci', '骨架粗細'],
  'obs.jointSize': ['Joint Size', 'Rozmiar stawu', '關節大小'],
  'obs.skeletonGlow': ['Skeleton Glow', 'Poswiata szkieletu', '骨架光暈'],
  'obs.motionTrail': ['Motion Trail', 'Smuga ruchu', '動作軌跡'],
  'obs.bodyAura': ['Body Aura', 'Aura ciala', '人體 Aura'],
  'obs.signalField': ['Signal Field', 'Pole sygnalu', '訊號場'],
  'obs.wifiWaves': ['WiFi Waves', 'Fale WiFi', 'WiFi 波紋'],
  'obs.ambientLight': ['Ambient Light', 'Swiatlo otoczenia', '環境光'],
  'obs.floorReflection': ['Floor Reflection', 'Odbicie podlogi', '地板反射'],
  'obs.fieldOfView': ['Field of View', 'Pole widzenia', '視野'],
  'obs.orbitSpeed': ['Orbit Speed', 'Predkosc orbity', 'Orbit 速度'],
  'obs.showGrid': ['Show Grid', 'Pokaz siatke', '顯示 Grid'],
  'obs.showRoom': ['Show Room', 'Pokaz pokoj', '顯示房間'],
  'obs.scenario': ['Scenario', 'Scenariusz', '情境'],
  'obs.cycleSpeed': ['Cycle Speed (s)', 'Predkosc cyklu (s)', '輪播速度（秒）'],
  'obs.stylePreset': ['Style Preset', 'Preset stylu', '樣式 Preset'],
  'obs.custom': ['Custom', 'Wlasny', '自訂'],
  'obs.foundation': ['Foundation (Default)', 'Podstawowy (domyslny)', 'Foundation（預設）'],
  'obs.cinematic': ['Cinematic', 'Kinowy', '電影感'],
  'obs.minimal': ['Minimal / Clean', 'Minimalny / czysty', '極簡／乾淨'],
  'obs.neon': ['Neon Glow', 'Neonowa poswiata', 'Neon 光暈'],
  'obs.tactical': ['Tactical / Military', 'Taktyczny / wojskowy', '戰術／軍用'],
  'obs.medical': ['Medical Monitor', 'Monitor medyczny', '醫療監測'],
  'obs.dataSource': ['Data Source', 'Zrodlo danych', '資料來源'],
  'obs.demoGenerator': ['Demo Generator', 'Generator demo', 'Demo 產生器'],
  'obs.liveWebSocket': ['Live WebSocket', 'Live WebSocket', '即時 WebSocket'],
  'obs.resetCamera': ['Reset Camera', 'Resetuj kamere', '重設 Camera'],
  'obs.resetDefaults': ['Reset to Defaults', 'Przywroc domyslne', '恢復預設值'],
  'obs.exportSettings': ['Export Settings', 'Eksportuj ustawienia', '匯出設定'],
  'obs.desc.auto': ['Auto-cycling through all sensing scenarios.', 'Automatyczne przelaczanie wszystkich scenariuszy detekcji.', '自動輪播所有感知情境。'],
  'obs.desc.empty': ['Baseline calibration with no human presence in the monitored zone.', 'Kalibracja bazowa bez ludzi w monitorowanej strefie.', '在監測區域無人時進行 baseline 校正。'],
  'obs.desc.vitals': ['Detecting vital signs through WiFi signal micro-variations.', 'Wykrywanie parametrow zyciowych z mikro-zmian sygnalu WiFi.', '透過 WiFi 訊號微小變化偵測生命徵象。'],
  'obs.desc.multi': ['Tracking multiple people simultaneously via CSI multiplex separation.', 'Jednoczesne sledzenie wielu osob przez separacje CSI.', '透過 CSI multiplex separation 同時追蹤多人。'],
  'obs.desc.fall': ['Sudden posture-change detection using acceleration feature analysis.', 'Wykrywanie naglej zmiany pozy przez analize przyspieszenia.', '利用加速度特徵分析偵測突然的姿態變化。'],
  'obs.desc.sleep': ['Monitoring breathing patterns and apnea events during sleep.', 'Monitorowanie oddechu i bezdechu podczas snu.', '監測睡眠期間的呼吸模式與 apnea 事件。'],
  'obs.desc.intrusion': ['Passive perimeter monitoring -- no cameras, pure RF sensing.', 'Pasywne monitorowanie obwodu — bez kamer, czyste RF.', '被動式周界監控—不使用 Camera，僅採用 RF 感知。'],
  'obs.desc.gesture': ['DTW-based gesture recognition from hand/arm motion signatures.', 'Rozpoznawanie gestow DTW z ruchu dloni i ramion.', '根據手部／手臂動作特徵，以 DTW 辨識手勢。'],
  'obs.desc.crowd': ['Estimating room occupancy count from aggregate CSI variance.', 'Szacowanie liczby osob z lacznej wariancji CSI.', '從 CSI 聚合變異數估算房間占用人數。'],
  'obs.desc.rescue': ['Through-wall survivor detection using WiFi-MAT multistatic mode.', 'Wykrywanie ocalalych przez sciany w trybie WiFi-MAT.', '使用 WiFi-MAT multistatic 模式進行穿牆生還者偵測。'],
  'obs.desc.elderly': ['Continuous gait analysis for early mobility-decline detection.', 'Ciagla analiza chodu do wczesnego wykrywania spadku mobilnosci.', '持續分析 gait，及早偵測行動能力下降。'],
  'obs.desc.fitness': ['Rep counting and exercise classification from body kinematics.', 'Liczenie powtorzen i klasyfikacja cwiczen z kinematyki ciala.', '根據人體運動學計算次數並分類運動。'],
  'obs.desc.security': ['Multi-zone presence patrol with camera-free motion heatmaps.', 'Patrol obecnosci wielu stref z mapami ruchu bez kamer.', '利用無 Camera 動作熱圖執行多區域存在巡邏。'],

  'model.library': ['Model Library', 'Biblioteka modeli', 'Model 資料庫'],
  'model.available': ['Available Models', 'Dostepne modele', '可用 Models'],
  'model.none': ['No .rvf models found. Train a model or place .rvf files in data/models/', 'Nie znaleziono modeli .rvf. Wytrenuj model lub umiesc pliki .rvf w data/models/', '找不到 .rvf models；請訓練 model 或將 .rvf 檔案放入 data/models/。'],
  'model.active': ['Active Model', 'Aktywny model', '目前使用的 Model'],
  'model.inference': ['Inference:', 'Wnioskowanie:', 'Inference：'],
  'model.frames': ['Frames:', 'Ramki:', 'Frames：'],
  'model.loraProfile': ['LoRA Profile:', 'Profil LoRA:', 'LoRA Profile：'],
  'model.noLora': ['-- none --', '-- brak --', '-- 無 --'],
  'training.title': ['Training', 'Trening', 'Training'],
  'training.recordings': ['CSI Recordings', 'Nagrania CSI', 'CSI 錄製資料'],
  'training.startHint': ['Start recording CSI data to train a model', 'Rozpocznij nagrywanie CSI, aby wytrenowac model', '開始錄製 CSI 資料以訓練 model'],
  'training.startRecording': ['Start Recording', 'Rozpocznij nagrywanie', '開始錄製'],
  'training.stopRecording': ['Stop Recording', 'Zatrzymaj nagrywanie', '停止錄製'],
  'training.configuration': ['Training Configuration', 'Konfiguracja treningu', 'Training 設定'],
  'training.progress': ['Training Progress', 'Postep treningu', 'Training 進度'],
  'training.complete': ['Training Complete', 'Trening zakonczony', 'Training 完成'],
  'training.startTraining': ['Start Training', 'Rozpocznij trening', '開始 Training'],
  'training.stopTraining': ['Stop Training', 'Zatrzymaj trening', '停止 Training'],
  'training.pretrain': ['Pretrain', 'Pretrain', 'Pretrain'],
};

for (const [key, values] of Object.entries(sharedUi)) {
  translations.en[key] = values[0];
  translations.pl[key] = values[1];
  translations['zh-TW'][key] = values[2];
}

export class I18n {
  constructor() {
    const saved = this.getSavedLocale();
    this.locale = translations[saved] ? saved : this.detectLocale();
    this.listeners = [];
    this.initialized = false;
    this.observer = null;
    this.reverse = this.buildReverseIndex();
  }

  init() {
    if (this.initialized) {
      this.applyTranslations();
      return;
    }
    this.initialized = true;
    document.documentElement.setAttribute('lang', this.locale);
    this.injectStyles();
    this.createSelector();
    this.applyTranslations();
    this.observeDynamicContent();
    window.addEventListener('storage', (event) => {
      if (event.key === 'ruview-locale' && translations[event.newValue]) {
        this.setLocale(event.newValue, { persist: false });
      }
    });
  }

  detectLocale() {
    const lang = navigator.language?.toLowerCase() || 'en';
    if (lang === 'zh-tw' || lang === 'zh-hk' || lang === 'zh-mo' || lang.startsWith('zh-hant')) {
      return 'zh-TW';
    }
    if (lang.startsWith('pl')) return 'pl';
    return 'en';
  }

  getSavedLocale() {
    try { return localStorage.getItem('ruview-locale'); }
    catch { return null; }
  }

  saveLocale(locale) {
    try { localStorage.setItem('ruview-locale', locale); }
    catch { /* noop */ }
  }

  t(key, variables = {}) {
    const dict = translations[this.locale] || translations.en;
    const value = dict[key] || translations.en[key] || key;
    return value.replace(/\{(\w+)\}/g, (_, name) => variables[name] ?? `{${name}}`);
  }

  setLocale(locale, { persist = true } = {}) {
    if (!translations[locale]) return;
    this.locale = locale;
    if (persist) this.saveLocale(locale);
    document.documentElement.setAttribute('lang', locale);
    this.applyTranslations();
    document.dispatchEvent(new CustomEvent('ruview:locale-change', { detail: { locale } }));
    this.listeners.forEach(cb => { try { cb(locale); } catch { /* noop */ } });
  }

  onLocaleChange(callback) {
    this.listeners.push(callback);
    return () => {
      const i = this.listeners.indexOf(callback);
      if (i > -1) this.listeners.splice(i, 1);
    };
  }

  applyTranslations(root = document) {
    this.discoverAutomaticTranslations(root);

    // Translate elements with data-i18n attribute
    this.elements(root, '[data-i18n], [data-i18n-auto]').forEach(el => {
      const key = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-auto');
      const translated = `${el.getAttribute('data-i18n-prefix') || ''}${this.t(key)}`;
      if (el.textContent !== translated) el.textContent = translated;
    });

    // Translate placeholders
    this.elements(root, '[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = this.t(key);
    });

    // Translate aria-labels
    this.elements(root, '[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', this.t(key));
    });

    // Update language selector
    const selector = document.getElementById('lang-selector');
    if (selector) selector.value = this.locale;
  }

  elements(root, selector) {
    const found = [];
    if (root instanceof Element && root.matches(selector)) found.push(root);
    if (root.querySelectorAll) found.push(...root.querySelectorAll(selector));
    return found;
  }

  normalize(value) {
    return value?.replace(/\s+/g, ' ').trim() || '';
  }

  buildReverseIndex() {
    const reverse = new Map();
    for (const locale of Object.keys(translations)) {
      for (const [key, value] of Object.entries(translations[locale])) {
        const normalized = this.normalize(value);
        if (normalized && !reverse.has(normalized)) reverse.set(normalized, key);
      }
    }
    return reverse;
  }

  discoverAutomaticTranslations(root) {
    const candidates = this.elements(root, '*');
    if (root instanceof Element) candidates.unshift(root);
    candidates.forEach(el => {
      if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(el.tagName)) return;
      if (!el.hasAttribute('data-i18n') && el.children.length === 0) {
        const normalized = this.normalize(el.textContent);
        let key = this.reverse.get(normalized);
        let prefix = '';
        if (!key) {
          const decorated = normalized.match(/^([◆◇⚙▶⏸■◉♡☼⚖♥☸]+\s*)(.+)$/u);
          if (decorated) {
            key = this.reverse.get(decorated[2]);
            prefix = key ? decorated[1] : '';
          }
        }
        if (key) {
          el.setAttribute('data-i18n-auto', key);
          if (prefix) el.setAttribute('data-i18n-prefix', prefix);
        }
      }
      for (const [attribute, marker] of [
        ['placeholder', 'data-i18n-placeholder'],
        ['aria-label', 'data-i18n-aria'],
        ['title', 'data-i18n-title'],
      ]) {
        if (!el.hasAttribute(attribute) || el.hasAttribute(marker)) continue;
        const key = this.reverse.get(this.normalize(el.getAttribute(attribute)));
        if (key) el.setAttribute(marker, key);
      }
      if (el.hasAttribute('data-i18n-title')) {
        el.setAttribute('title', this.t(el.getAttribute('data-i18n-title')));
      }
    });
  }

  observeDynamicContent() {
    this.observer = new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          const root = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
          if (root) this.applyTranslations(root);
        }
      }
    });
    this.observer.observe(document.body, { childList: true, subtree: true });
  }

  injectStyles() {
    if (document.getElementById('ruview-i18n-styles')) return;
    const style = document.createElement('style');
    style.id = 'ruview-i18n-styles';
    style.textContent = `
      .ruview-lang-selector-wrap { display:inline-flex; align-items:center; z-index:10000; }
      .ruview-lang-selector-wrap--floating { position:fixed; top:12px; right:12px; }
      .ruview-lang-selector { color:inherit; background:rgba(18,24,32,.92); border:1px solid rgba(130,160,180,.4); border-radius:5px; padding:5px 24px 5px 8px; font:600 12px system-ui,sans-serif; cursor:pointer; }
    `;
    document.head.appendChild(style);
  }

  createSelector() {
    if (document.getElementById('lang-selector')) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'lang-selector-wrap ruview-lang-selector-wrap';
    wrapper.innerHTML = `
      <select id="lang-selector" class="lang-selector ruview-lang-selector" aria-label="Language" data-i18n-aria="misc.language">
        <option value="en">EN</option>
        <option value="pl">PL</option>
        <option value="zh-TW">繁中</option>
      </select>
    `;

    const select = wrapper.querySelector('select');
    select.value = this.locale;
    select.addEventListener('change', () => this.setLocale(select.value));

    const target = document.querySelector('[data-i18n-locale-slot]') || document.querySelector('.header-info');
    if (target) target.appendChild(wrapper);
    else {
      wrapper.classList.add('ruview-lang-selector-wrap--floating');
      document.body.appendChild(wrapper);
    }
  }

  getAvailableLocales() {
    return Object.keys(translations);
  }

  dispose() {
    this.observer?.disconnect();
    this.observer = null;
    this.initialized = false;
    this.listeners = [];
  }
}

export const i18n = new I18n();
