@echo off
chcp 65001 >nul
echo ========================================
echo 推送Vercel配置到GitHub
echo ========================================
echo.

echo [1/3] 添加vercel.json文件...
git add vercel.json

echo [2/3] 提交更改...
git commit -m "Add Vercel configuration for static site deployment"

echo [3/3] 推送到GitHub...
git push

echo.
echo ========================================
echo 完成！Vercel将在1-2分钟内自动重新部署
echo ========================================
echo.
pause

