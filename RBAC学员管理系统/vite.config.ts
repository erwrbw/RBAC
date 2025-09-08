import { ConfigEnv, UserConfigExport, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import * as path from 'path'
import { viteMockServe } from 'vite-plugin-mock'

// command 表示当前运行的命令是 serve（开发模式）还是 build（生产模式）。
export default ({ command, mode }: ConfigEnv): UserConfigExport => {
  // 调用LoadEnv方法返回当前环境的对象
  // 参数1：当前模式（默认是开发环境），参数2：当前环境的变量文件在哪里，process.cwd（）可以返回index.htmL所在的位置（也就是项目的根目录）
  let env = loadEnv(mode, process.cwd())
  console.log(env)

  return {
    plugins: [
      vue(),
      viteMockServe({
        // 是否在本地开发环境开启接口模拟功能
        localEnabled: command === 'serve',
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve('./src'),
      },
    },
    // 代理服务器
    server: {
      proxy: {
        [env.VITE_APP_BASE_API]: {
          target: env.VITE_APP_SERVICE_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/dev-api/, ''),
        },
      },
    },
  }
}
