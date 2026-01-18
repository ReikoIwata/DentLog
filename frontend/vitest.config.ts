import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8', // 高速なv8プロバイダーを使用
      reporter: ['text', 'json', 'lcov'], // デントログ用のlcovと確認用のtext
      enabled: true,
      // 除外するファイル
      exclude: ['node_modules/**', 'dist/**'],
      // 特定の数値を下回ったらエラーにする設定
      thresholds: {
        lines: 70,
        functions: 70,
        branches: 70,
        statements: 70
      }
    },
  },
})