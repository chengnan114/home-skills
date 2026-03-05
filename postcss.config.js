import pxToViewport from 'postcss-px-to-viewport-8-plugin'

export default {
  plugins: [
    pxToViewport({
      viewportWidth: 375, // 设计稿宽度
      unitPrecision: 5, // vw 小数精度
      viewportUnit: 'vw', // 转换单位
      selectorBlackList: ['.ignore'], // 忽略的选择器
      minPixelValue: 1, // 最小转换像素
      mediaQuery: false, // 媒体查询中是否也转换
    }),
  ],
}
