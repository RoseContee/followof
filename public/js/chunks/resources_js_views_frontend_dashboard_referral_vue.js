"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_views_frontend_dashboard_referral_vue"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/referral.vue?vue&type=script&setup=true&lang=js":
/*!***************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/referral.vue?vue&type=script&setup=true&lang=js ***!
  \***************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var bootstrap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! bootstrap */ "./node_modules/bootstrap/dist/js/bootstrap.esm.js");
/* harmony import */ var _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/axios/request/user/auth */ "./resources/js/src/axios/request/user/auth.js");



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'referral',
  setup: function setup(__props, _ref) {
    var expose = _ref.expose;
    expose();
    var referral_link = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var tooltip;
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_2__["default"].referral().then(function (_ref2) {
        var data = _ref2.data;
        referral_link.value = data.referral_link;
      });
      var tooltipElement = document.getElementById('copy-to-clipboard');
      tooltip = new bootstrap__WEBPACK_IMPORTED_MODULE_1__.Tooltip(tooltipElement, {
        container: 'body',
        trigger: 'hover'
      });
    });
    var onCopy = function onCopy() {
      document.querySelector('.tooltip-inner').innerHTML = 'Copied!';
      tooltip.update();
    };
    var createReferral = function createReferral() {
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_2__["default"].createReferral().then(function (_ref3) {
        var data = _ref3.data;
        referral_link.value = data.referral_link;
      });
    };
    var __returned__ = {
      referral_link: referral_link,
      get tooltip() {
        return tooltip;
      },
      set tooltip(v) {
        tooltip = v;
      },
      onCopy: onCopy,
      createReferral: createReferral,
      ref: vue__WEBPACK_IMPORTED_MODULE_0__.ref,
      onMounted: vue__WEBPACK_IMPORTED_MODULE_0__.onMounted,
      get Tooltip() {
        return bootstrap__WEBPACK_IMPORTED_MODULE_1__.Tooltip;
      },
      get request() {
        return _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_2__["default"];
      }
    };
    Object.defineProperty(__returned__, '__isScriptSetup', {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/referral.vue?vue&type=template&id=4a7999b4":
/*!********************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/referral.vue?vue&type=template&id=4a7999b4 ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

var _hoisted_1 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
  "class": "mb-4"
}, "Referral", -1 /* HOISTED */);
var _hoisted_2 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Share this link with your friends and other creators. By using your link they will get 50% off for lifetime and you will earn $50 for each new user that upgrades their account.", -1 /* HOISTED */);
var _hoisted_3 = {
  "class": "row mb-4"
};
var _hoisted_4 = {
  "class": "col-md-7 col-lg-6 col-xl-5"
};
var _hoisted_5 = {
  "class": "input-group"
};
var _hoisted_6 = {
  "class": "form-control custom-control d-flex align-items-center text-truncate"
};
var _hoisted_7 = {
  id: "copy-to-clipboard",
  "class": "btn btn-secondary",
  "data-bs-toggle": "tooltip",
  title: "Copy to clipboard"
};
var _hoisted_8 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)("<h3 class=\"mb-3\">Tracking</h3><div class=\"d-md-flex\"><p class=\"d-flex align-items-center\"> Clicks: <b class=\"ms-2\">23</b></p><p class=\"d-flex align-items-center ms-0 ms-md-4\"> Sign ups: <b class=\"ms-2\">2</b></p><p class=\"d-flex align-items-center ms-0 ms-md-4\"> Upgrades: <b class=\"ms-2\">1</b></p><p class=\"d-flex align-items-center ms-0 ms-md-4\"> Balance: <b class=\"ms-2\">$50</b></p><!--&lt;p class=&quot;d-flex align-items-center ms-0 ms-md-4&quot;&gt;\n            &lt;a href=&quot;javascript:void(0)&quot; class=&quot;text-primary text-decoration-none&quot;&gt;Withdraw Balance&lt;/a&gt;\n        &lt;/p&gt;--></div>", 2);
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _directive_clipboard = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveDirective)("clipboard");
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [_hoisted_1, _hoisted_2, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_3, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_5, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_6, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.referral_link), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)(((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("button", _hoisted_7, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Copy ")])), [[vue__WEBPACK_IMPORTED_MODULE_0__.vShow, $setup.referral_link], [_directive_clipboard, $setup.referral_link, "copy"], [_directive_clipboard, $setup.onCopy, "success"]]), !$setup.referral_link ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("button", {
    key: 0,
    "class": "btn btn-primary",
    onClick: $setup.createReferral
  }, "Create")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])])]), _hoisted_8], 64 /* STABLE_FRAGMENT */);
}

/***/ }),

/***/ "./resources/js/views/frontend/dashboard/referral.vue":
/*!************************************************************!*\
  !*** ./resources/js/views/frontend/dashboard/referral.vue ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _referral_vue_vue_type_template_id_4a7999b4__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./referral.vue?vue&type=template&id=4a7999b4 */ "./resources/js/views/frontend/dashboard/referral.vue?vue&type=template&id=4a7999b4");
/* harmony import */ var _referral_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./referral.vue?vue&type=script&setup=true&lang=js */ "./resources/js/views/frontend/dashboard/referral.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_referral_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_referral_vue_vue_type_template_id_4a7999b4__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/views/frontend/dashboard/referral.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ }),

/***/ "./resources/js/views/frontend/dashboard/referral.vue?vue&type=script&setup=true&lang=js":
/*!***********************************************************************************************!*\
  !*** ./resources/js/views/frontend/dashboard/referral.vue?vue&type=script&setup=true&lang=js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_referral_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_referral_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./referral.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/referral.vue?vue&type=script&setup=true&lang=js");
 

/***/ }),

/***/ "./resources/js/views/frontend/dashboard/referral.vue?vue&type=template&id=4a7999b4":
/*!******************************************************************************************!*\
  !*** ./resources/js/views/frontend/dashboard/referral.vue?vue&type=template&id=4a7999b4 ***!
  \******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_referral_vue_vue_type_template_id_4a7999b4__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_referral_vue_vue_type_template_id_4a7999b4__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./referral.vue?vue&type=template&id=4a7999b4 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/referral.vue?vue&type=template&id=4a7999b4");


/***/ })

}]);