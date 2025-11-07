module.exports = {
    OPENCMS_VITE_SECRET: process.env.OPENCMS_VITE_SECRET || "??????????",
    OPENCMS_SERVER: process.env.OPENCMS_SERVER || "http://localhost:8080",
    OPENCMS_SITE: process.env.OPENCMS_SITE || "/sites/default/",
    OPENCMS_WORKSPACE: process.env.WORKSPACE + "/mercury-examples",
    OPENCMS_VITE_REPLACE_CUSTOM: true,
    OPENCMS_VITE_ROOT: process.env.WORKSPACE + "/mercury-examples/demo-scss/template-src/",
    OPENCMS_VITE_PREFIX: ['/template-src/', '/node_modules/'],
    OPENCMS_MERCURY_SCSS: "/scss/themes/demo/"
};
