@echo off
cd /d "%~dp0"
powershell -ExecutionPolicy Bypass -File "%~dp0auto-sync.ps1"
