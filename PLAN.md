[server_build_hardening] 检查并修复 Nest 服务端的生产构建问题，确保 TypeScript/Prisma 输出可稳定生成 | cd server; npm.cmd run build | 
[admin_web_build_hardening] 检查并修复管理端 Vue/Vite 的生产构建问题，确保静态资源可打包 | cd admin-web; npm.cmd run build | server_build_hardening
[miniapp_build_hardening] 检查并修复小程序 H5 构建问题，确保 uni-app 产物可生成 | cd miniapp; npm.cmd run build:h5 | admin_web_build_hardening
