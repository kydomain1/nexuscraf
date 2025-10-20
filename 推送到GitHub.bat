@echo off
chcp 65001 >nul
echo ========================================
echo 推送所有修改到GitHub
echo ========================================
echo.

echo [1/3] 添加文件...
git add vercel.json
git add Vercel部署修复说明.txt
git add 推送Vercel配置.bat
git add GitHub更新成功.txt
git add 推送到GitHub.bat

echo [2/3] 提交更改...
git commit -m "Fix Vercel deployment with configuration file and add documentation"

echo [3/3] 推送到GitHub...
git push

echo.
echo ========================================
echo ✅ 推送完成！
echo ========================================
echo.
echo Vercel将在1-2分钟内自动重新部署
echo.
pause

