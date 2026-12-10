(() => {
"use strict";
var __webpack_modules__ = ({
"./src/card.css"(module, __unused_rspack_exports, __webpack_require__) {
var exports = {
  "fade": __webpack_require__("./src/keyframes.css")["fade"],
  "imported": "card.css__imported",
  "local": "card.css__local",
  "pulse": "card.css__pulse",
};

__webpack_require__.r(module.exports = exports);


},
"./src/keyframes.css"(module, __unused_rspack_exports, __webpack_require__) {
var exports = {
  "fade": "keyframes.css__fade",
};

__webpack_require__.r(module.exports = exports);


},

});
// The module cache
var __webpack_module_cache__ = {};

// The require function
function __webpack_require__(moduleId) {

// Check if module is in cache
var cachedModule = __webpack_module_cache__[moduleId];
if (cachedModule !== undefined) {
return cachedModule.exports;
}
// Create a new module (and put it into the cache)
var module = (__webpack_module_cache__[moduleId] = {
exports: {}
});
// Execute the module function
__webpack_modules__[moduleId](module, module.exports, __webpack_require__);

// Return the exports of the module
return module.exports;

}

// webpack/runtime/make_namespace_object
(() => {
// define __esModule on exports
__webpack_require__.r = (exports) => {
	if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
	}
	Object.defineProperty(exports, '__esModule', { value: true });
};
})();
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
__webpack_require__.r(__webpack_exports__);
/* import */ var _card_css__rspack_import_0 = __webpack_require__("./src/card.css");


for (const name of ["imported", "local"]) {
    const el = document.createElement("div");
    el.className = _card_css__rspack_import_0[name];
    el.textContent = `.${name}: should blink`;
    document.body.appendChild(el);
}

})();

})()
;