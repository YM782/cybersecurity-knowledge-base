# Linux 与 Windows 系统安全

本章聚焦系统管理、权限、服务、日志和基线加固。先掌握系统自带工具，再考虑引入第三方工具。

## Linux 基础检查

~~~bash
id
whoami
uname -a
cat /etc/os-release
ps aux
ss -tulpn
df -h
free -h
systemctl --type=service --state=running
~~~

注意：部分命令输出可能包含用户名、内部 IP、进程参数或敏感路径。公开分享前先脱敏。

## Linux 日志与权限

- 常见日志位置为 /var/log/；使用 systemd 的系统可通过 journalctl 查询。
- 理解 rwx、所有者、组、特殊权限位、ACL 和 sudoers。
- 不要为了“解决权限问题”而习惯性使用 chmod -R 777。
- 对服务账户采用最小权限，避免不必要的交互式登录。

只读查看示例：

~~~bash
journalctl -p warning --since "1 hour ago"
sudo -l
getent passwd
getent group
~~~

## Windows 常用安全检查

~~~powershell
whoami /all
ipconfig /all
Get-NetTCPConnection -State Listen
Get-Service
Get-Process | Sort-Object CPU -Descending | Select-Object -First 10
Get-NetFirewallProfile
~~~

事件查看器中的 Security、System 和 Application 日志可用于调查登录、服务和应用问题。具体事件是否记录，取决于审计策略和系统版本。

## 加固基线

1. 保持操作系统和应用处于受支持版本并及时安装安全更新。
2. 使用标准用户完成日常任务，管理操作单独提权。
3. 开启主机防火墙，关闭不需要的服务和监听端口。
4. 启用磁盘加密、可靠备份和恢复测试。
5. 配置登录审计、时间同步和日志留存。
6. 使用受支持的终端防护，避免安装来源不明的软件。
7. 定期检查本地管理员、SSH 密钥、计划任务和服务账户。

## 故障排查记录模板

- 症状与开始时间：
- 受影响主机、用户和业务：
- 最近变更：
- 相关事件日志与命令输出：
- 已验证的事实：
- 假设及验证结果：
- 修复操作与回滚方式：
- 修复后验证：
