/// <reference types="vite/client" />
// 将.vue组件设为模块
declare module '*.vue' {
  import { ComponentOptions } from 'vue'
  const componentOptions: ComponentOptions
  export default componentOptions
}
// 将文件aplayer类型设置为any
declare module 'aplayer' {
  const value: any;
  export default value;
}
// declare module 'vuex' {
//   const value: any;
//   export default value;
// }
