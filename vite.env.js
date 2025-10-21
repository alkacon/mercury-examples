module.exports = {
    OPENCMS_VITE_SECRET: process.env.OPENCMS_VITE_SECRET || "??????????",
    OPENCMS_SERVER: "https://ci-mercury.alkacon.net",
    OPENCMS_SITE: "/sites/alkacon/mercury-doku/",
    OPENCMS_WORKSPACE: process.env.WORKSPACE + "/mercury-vite-work",
    OPENCMS_VITE_REPLACE_CUSTOM: true,
};