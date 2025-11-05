module.exports = {
    OPENCMS_VITE_SECRET: process.env.OPENCMS_VITE_SECRET || "??????????",
    OPENCMS_SERVER: process.env.OPENCMS_SERVER || "http://localhost:8080",
    OPENCMS_SITE: process.env.OPENCMS_SITE || "/sites/default/",
    OPENCMS_WORKSPACE: process.env.WORKSPACE + "/mercury-vite-work",
    OPENCMS_VITE_REPLACE_CUSTOM: true,
};
