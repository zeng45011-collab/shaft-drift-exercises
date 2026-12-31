@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动《井巷工程（第3版）》课后习题复习网站...
where python >nul 2>nul
if %errorlevel%==0 (
    echo 已检测到 Python，启动本地 HTTP 服务: http://127.0.0.1:8765/
    start "" "http://127.0.0.1:8765/"
    python -m http.server 8765
) else (
    echo 未检测到 Python，直接用默认浏览器打开 index.html...
    start "" "%~dp0index.html"
)
