# Optional browser validation

This environment exposes a system Chromium browser and the Python Playwright library, but its administrator disallows URL navigations including localhost and file://. To test actual rendering anyway, the test harness injects the same generated standalone bundle into an inline document with a fake localStorage object.

This is a valid layout and interaction smoke but **not** a substitute for a public deployed URL smoke, offline PWA install, or native app testing. Standard browser smoke on an unrestricted Mac/CI should visit `http://localhost:4173/?demo=1` and exercise all flows with a real persistent origin.

Representative checks completed: responsive Food Log no horizontal overflow at 402px, Add Food modal, select and scale serving, full Nutrition Facts and nullable fields, save dated log, Insights widget add, Weight check-in, Library recipe composition, AutoLog scheduling, Simulator recalculation and Dark mode. Browser console/pageerror were quiet in these covered flows. Screenshot artifacts exist separately in the delivery evidence folder.
