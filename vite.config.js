export default {
    define: {
        global: 'globalThis',
    },
    optimizeDeps: {
        include: ['jquery', 'popper.js'],
    },
    css: {
        preprocessorOptions: {
            scss: {
                quietDeps: true,
                silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'abs-percent']
            }
        }
    }
};