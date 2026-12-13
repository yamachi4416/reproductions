import { registerHooks } from 'node:module'

// Node resolves `vue` to its CommonJS build, which has no Vapor runtime. This hook sends every Vue runtime entry,
// imported or required, to its esm-bundler build, so every importer shares one copy of Vue that exports `template`.
Object.assign(globalThis, {
  __VUE_OPTIONS_API__: false,
  __VUE_PROD_DEVTOOLS__: false,
  __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
})

const VUE_COMMONJS_ENTRY_REGEX =
  /\/node_modules\/(?<name>vue|@vue\/(?:reactivity|runtime-core|runtime-dom|shared))\/(?:index\.m?js|dist\/[\w-]+\.cjs(?:\.prod)?\.js)$/u

registerHooks({
  resolve: (specifier, context, nextResolve) => {
    const result = nextResolve(specifier, context)
    const name = VUE_COMMONJS_ENTRY_REGEX.exec(result.url)?.groups?.name
    if (!name) return result
    const buildName = name === 'vue' ? 'vue.runtime' : name.slice('@vue/'.length)
    return {
      ...result,
      format: 'module',
      url: result.url.replace(VUE_COMMONJS_ENTRY_REGEX, `/node_modules/${name}/dist/${buildName}.esm-bundler.js`),
    }
  },
})
