const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: process.env.NODE_ENV === 'production'
    ? '/Portofolio/'
    : '/',
  pages: {
    index: {
      entry: 'src/main.js',
      title: 'Abdullah Hawwas | Senior PHP/Laravel Engineer',
    },
  },
})
