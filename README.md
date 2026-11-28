# PeiQi 漏洞学习增强平台

基于 PeiQi 文库公开分类建立的个人学习扩展平台：保留原文入口，增加原创漏洞研究模板、分类导航、浏览器本地收藏和学习进度，并继续保留系统化网络安全基础课程。

**网站：** https://ym782.github.io/cybersecurity-knowledge-base/

**原始资料：**
- PeiQi 文库：https://peiqi.wgpsec.org/
- 原项目仓库：https://github.com/PeiQi0/PeiQi-WIKI-Book

## 重要说明

本项目不是 PeiQi 官方网站，也不代表 PeiQi 作者。第三方文章通过原始链接访问；本仓库不批量复制第三方文章、图片或附件。PeiQi 项目未声明 GitHub 标准许可证，官网对文章转载、修改和商业使用另有说明。请在获得相应许可后再考虑镜像或转载。

## 功能

- PeiQi 漏洞分类、红蓝对抗和 CTF 分类入口
- MkDocs Material 全站搜索
- 漏洞案例研究模板与学习方法
- 当前浏览器本地收藏（localStorage）
- 当前浏览器本地学习进度
- 原有计算机、网络、系统、Web、云、AI 和防御课程
- GitHub Actions 自动构建 GitHub Pages

## 本地预览

需要 Python 3.10 或更高版本：

~~~bash
python -m venv .venv
pip install -r requirements.txt
mkdocs serve
~~~

## 部署

仓库使用 GitHub Actions 构建并发布到 gh-pages 分支。GitHub Pages 的 Source 选择 Deploy from a branch，Branch 选择 gh-pages，Folder 选择 /(root)。

## 本地数据说明

收藏和学习进度只保存在浏览器 localStorage，不会上传到 GitHub，也不会自动跨设备同步。清除浏览器站点数据可能导致本地记录丢失。

## 内容与安全

本站原创内容与第三方资料分开标注。所有安全测试仅限自有设备、明确授权的资产或专门设计的靶场。不得将资料用于未授权访问、破坏、窃取数据或干扰服务。
