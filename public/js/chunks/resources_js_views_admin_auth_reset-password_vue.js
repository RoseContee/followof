"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_views_admin_auth_reset-password_vue"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/auth/reset-password.vue?vue&type=script&setup=true&lang=js":
/*!*************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/auth/reset-password.vue?vue&type=script&setup=true&lang=js ***!
  \*************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var vue_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vue-router */ "./node_modules/vue-router/dist/vue-router.mjs");
/* harmony import */ var _axios_request_admin_guest__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/axios/request/admin/guest */ "./resources/js/src/axios/request/admin/guest.js");



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'reset-password',
  setup: function setup(__props, _ref) {
    var expose = _ref.expose;
    expose();
    var router = (0,vue_router__WEBPACK_IMPORTED_MODULE_2__.useRouter)(),
      route = (0,vue_router__WEBPACK_IMPORTED_MODULE_2__.useRoute)();
    var loading = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false);
    var success = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false),
      expired = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false);
    var password = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      password_confirmation = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var error_bag = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(initErrors());
    var password_type = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('password');
    var validated = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return !loading.value && password.value && password_confirmation.value && password.value === password_confirmation.value;
    });
    function initErrors() {
      return {
        password: '',
        password_confirmation: ''
      };
    }
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.onBeforeMount)(function () {
      _axios_request_admin_guest__WEBPACK_IMPORTED_MODULE_1__["default"].resetToken(route.query.token).then(function () {})["catch"](function () {
        expired.value = true;
      });
    });
    var resetPassword = function resetPassword() {
      loading.value = true;
      _axios_request_admin_guest__WEBPACK_IMPORTED_MODULE_1__["default"].reset({
        password: password.value,
        password_confirmation: password_confirmation.value,
        token: route.query.token
      }).then(function (response) {
        success.value = true;
      })["catch"](function (_ref2) {
        var response = _ref2.response;
        var bag = initErrors();
        if (response && response.data && response.data.errors) {
          var errors = response.data.errors;
          for (var field in errors) {
            bag[field] = errors[field][0];
          }
        } else {
          bag.password = 'Something went wrong.';
        }
        error_bag.value = bag;
      })["finally"](function () {
        return loading.value = false;
      });
    };
    var __returned__ = {
      router: router,
      route: route,
      loading: loading,
      success: success,
      expired: expired,
      password: password,
      password_confirmation: password_confirmation,
      error_bag: error_bag,
      password_type: password_type,
      validated: validated,
      initErrors: initErrors,
      resetPassword: resetPassword,
      ref: vue__WEBPACK_IMPORTED_MODULE_0__.ref,
      computed: vue__WEBPACK_IMPORTED_MODULE_0__.computed,
      onBeforeMount: vue__WEBPACK_IMPORTED_MODULE_0__.onBeforeMount,
      get useRouter() {
        return vue_router__WEBPACK_IMPORTED_MODULE_2__.useRouter;
      },
      get useRoute() {
        return vue_router__WEBPACK_IMPORTED_MODULE_2__.useRoute;
      },
      get request() {
        return _axios_request_admin_guest__WEBPACK_IMPORTED_MODULE_1__["default"];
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/auth/reset-password.vue?vue&type=template&id=20bd6c1e":
/*!******************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/auth/reset-password.vue?vue&type=template&id=20bd6c1e ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

var _hoisted_1 = {
  key: 0,
  "class": "alert alert-danger"
};
var _hoisted_2 = {
  key: 1
};
var _hoisted_3 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", {
  "class": "text-center mb-4"
}, "Enter new password", -1 /* HOISTED */);
var _hoisted_4 = {
  key: 0,
  "class": "alert alert-success"
};
var _hoisted_5 = {
  key: 1
};
var _hoisted_6 = {
  "class": "mb-4"
};
var _hoisted_7 = {
  "class": "input-group password"
};
var _hoisted_8 = ["type"];
var _hoisted_9 = {
  "for": "password",
  "class": "invalid-feedback mt-0"
};
var _hoisted_10 = {
  "class": "mb-4"
};
var _hoisted_11 = {
  "class": "input-group password"
};
var _hoisted_12 = ["type"];
var _hoisted_13 = {
  "for": "confirm_password",
  "class": "invalid-feedback mt-0"
};
var _hoisted_14 = {
  "class": "d-grid"
};
var _hoisted_15 = ["disabled"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _component_router_link = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("router-link");
  var _component_font_awesome_icon = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("font-awesome-icon");
  return $setup.expired ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_1, " This link has already expired. ")) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_2, [_hoisted_3, $setup.success ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" The password has been reset. "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_router_link, {
    to: {
      name: 'admin.login'
    }
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("Login")];
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["to"])])) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_5, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_6, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_7, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: $setup.password_type,
    id: "password",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", [{
      'is-invalid': $setup.error_bag.password
    }]]),
    "onUpdate:modelValue": _cache[0] || (_cache[0] = function ($event) {
      return $setup.password = $event;
    }),
    onInput: _cache[1] || (_cache[1] = function ($event) {
      return $setup.error_bag.password = '';
    }),
    placeholder: "Enter new password"
  }, null, 42 /* CLASS, PROPS, HYDRATE_EVENTS */, _hoisted_8), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelDynamic, $setup.password]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "input-group-text bg-white",
    onClick: _cache[2] || (_cache[2] = function ($event) {
      return $setup.password_type = $setup.password_type === 'password' ? 'text' : 'password';
    })
  }, [$setup.password_type === 'password' ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(_component_font_awesome_icon, {
    key: 0,
    icon: "eye"
  })) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(_component_font_awesome_icon, {
    key: 1,
    icon: "eye-slash"
  }))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_9, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.password), 1 /* TEXT */)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_10, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_11, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: $setup.password_type,
    id: "confirm_password",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", [{
      'is-invalid': $setup.error_bag.password_confirmation
    }]]),
    "onUpdate:modelValue": _cache[3] || (_cache[3] = function ($event) {
      return $setup.password_confirmation = $event;
    }),
    onInput: _cache[4] || (_cache[4] = function ($event) {
      return $setup.error_bag.password_confirmation = '';
    }),
    placeholder: "Confirm new password"
  }, null, 42 /* CLASS, PROPS, HYDRATE_EVENTS */, _hoisted_12), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelDynamic, $setup.password_confirmation]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "input-group-text bg-white",
    onClick: _cache[5] || (_cache[5] = function ($event) {
      return $setup.password_type = $setup.password_type === 'password' ? 'text' : 'password';
    })
  }, [$setup.password_type === 'password' ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(_component_font_awesome_icon, {
    key: 0,
    icon: "eye"
  })) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(_component_font_awesome_icon, {
    key: 1,
    icon: "eye-slash"
  }))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_13, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.password_confirmation), 1 /* TEXT */)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_14, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-primary btn-rounded",
    disabled: !$setup.validated,
    onClick: $setup.resetPassword
  }, "Submit", 8 /* PROPS */, _hoisted_15)])]))]));
}

/***/ }),

/***/ "./resources/js/views/admin/auth/reset-password.vue":
/*!**********************************************************!*\
  !*** ./resources/js/views/admin/auth/reset-password.vue ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _reset_password_vue_vue_type_template_id_20bd6c1e__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reset-password.vue?vue&type=template&id=20bd6c1e */ "./resources/js/views/admin/auth/reset-password.vue?vue&type=template&id=20bd6c1e");
/* harmony import */ var _reset_password_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./reset-password.vue?vue&type=script&setup=true&lang=js */ "./resources/js/views/admin/auth/reset-password.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_reset_password_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_reset_password_vue_vue_type_template_id_20bd6c1e__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/views/admin/auth/reset-password.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ }),

/***/ "./resources/js/views/admin/auth/reset-password.vue?vue&type=script&setup=true&lang=js":
/*!*********************************************************************************************!*\
  !*** ./resources/js/views/admin/auth/reset-password.vue?vue&type=script&setup=true&lang=js ***!
  \*********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_reset_password_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_reset_password_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./reset-password.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/auth/reset-password.vue?vue&type=script&setup=true&lang=js");
 

/***/ }),

/***/ "./resources/js/views/admin/auth/reset-password.vue?vue&type=template&id=20bd6c1e":
/*!****************************************************************************************!*\
  !*** ./resources/js/views/admin/auth/reset-password.vue?vue&type=template&id=20bd6c1e ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_reset_password_vue_vue_type_template_id_20bd6c1e__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_reset_password_vue_vue_type_template_id_20bd6c1e__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./reset-password.vue?vue&type=template&id=20bd6c1e */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/auth/reset-password.vue?vue&type=template&id=20bd6c1e");


/***/ })

}]);