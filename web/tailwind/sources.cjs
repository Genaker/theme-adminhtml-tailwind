/**
 * SCSS merge roots and Tailwind content globs (adminhtml).
 * Paths are relative to the theme package root (parent of web/tailwind).
 */
const path = require("path");

const themeRoot = path.join(__dirname, "..", "..");

/** @type {string[]} */
const scssRootGlobs = [
  "web/tailwind/modules/**/*.scss",
  "web/tailwind/extensions/**/*.scss",
  "../../vendor/magento/module-*/view/adminhtml/web/tailwind/**/*.scss",
  "../../app/code/*/*/view/adminhtml/web/tailwind/**/*.scss",
  "../../src/**/view/adminhtml/web/tailwind/**/*.scss",
];

/** Optional layered merge config — see web/tailwind/scss-config.cjs */
const scssConfigGlobs = [
  "../../vendor/magento/module-*/view/adminhtml/web/tailwind/scss.config.json",
  "../../app/code/*/*/view/adminhtml/web/tailwind/scss.config.json",
  "../../src/**/view/adminhtml/web/tailwind/scss.config.json",
];

/** @type {string[]} */
const contentFiles = [
  "./Magento_*/**/*.phtml",
  "./Magento_*/**/*.xml",
  "./Magento_*/web/template/**/*.html",
  "./Magento_*/web/templates/**/*.html",
  "./web/tailwind/**/*.scss",
  "../../vendor/magento/module-*/view/adminhtml/templates/**/*.phtml",
  "../../vendor/magento/module-*/view/adminhtml/layout/**/*.xml",
  "../../vendor/magento/module-*/view/adminhtml/web/template/**/*.html",
  "../../vendor/magento/module-*/view/adminhtml/web/tailwind/**/*.scss",
  "../../app/code/*/*/view/adminhtml/templates/**/*.phtml",
  "../../app/code/*/*/view/adminhtml/layout/**/*.xml",
  "../../app/code/*/*/view/adminhtml/web/template/**/*.html",
  "../../app/code/*/*/view/adminhtml/web/tailwind/**/*.scss",
  "../../app/design/adminhtml/*/*/Magento_*/templates/**/*.phtml",
  "../../app/design/adminhtml/*/*/Magento_*/layout/**/*.xml",
  "../../src/**/view/adminhtml/templates/**/*.phtml",
  "../../src/**/view/adminhtml/web/tailwind/**/*.scss",
];

const defaultPubStaticPath = "pub/static/adminhtml/Genaker/tailwind/en_US";

const defaultPubStaticPaths = [defaultPubStaticPath];

module.exports = {
  themeRoot,
  scssRootGlobs,
  scssConfigGlobs,
  contentFiles,
  defaultPubStaticPath,
  defaultPubStaticPaths,
};
