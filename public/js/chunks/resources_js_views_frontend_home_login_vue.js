"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_views_frontend_home_login_vue"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/home/login.vue?vue&type=script&setup=true&lang=js":
/*!*******************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/home/login.vue?vue&type=script&setup=true&lang=js ***!
  \*******************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var vue3_recaptcha_v2__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue3-recaptcha-v2 */ "./node_modules/vue3-recaptcha-v2/dist/vue3-recaptcha-v2.js");
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm-bundler.js");
/* harmony import */ var vue_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vue-router */ "./node_modules/vue-router/dist/vue-router.mjs");
/* harmony import */ var vue3_cookies__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vue3-cookies */ "./node_modules/vue3-cookies/dist/index.js");
/* harmony import */ var _axios_request_user_guest__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/axios/request/user/guest */ "./resources/js/src/axios/request/user/guest.js");






/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'login',
  setup: function setup(__props, _ref) {
    var expose = _ref.expose;
    expose();
    var _useCookies = (0,vue3_cookies__WEBPACK_IMPORTED_MODULE_2__.useCookies)(),
      cookies = _useCookies.cookies;
    var _useRecaptcha = (0,vue3_recaptcha_v2__WEBPACK_IMPORTED_MODULE_0__.useRecaptcha)(),
      resetRecaptcha = _useRecaptcha.resetRecaptcha;
    var recaptchaWidget = (0,vue__WEBPACK_IMPORTED_MODULE_1__.ref)(null);
    var callbackVerify = function callbackVerify(response) {
      grecaptcha.value = response;
    };
    var callbackExpired = function callbackExpired() {
      console.log('expired!');
    };
    var callbackFail = function callbackFail() {
      console.log('fail');
    };
    var actionReset = function actionReset() {
      resetRecaptcha(recaptchaWidget.value);
    };
    var store = (0,vuex__WEBPACK_IMPORTED_MODULE_4__.useStore)();
    var router = (0,vue_router__WEBPACK_IMPORTED_MODULE_5__.useRouter)();
    var loading = (0,vue__WEBPACK_IMPORTED_MODULE_1__.ref)(false);
    var attempt = (0,vue__WEBPACK_IMPORTED_MODULE_1__.ref)(0);
    var email = (0,vue__WEBPACK_IMPORTED_MODULE_1__.ref)(''),
      password = (0,vue__WEBPACK_IMPORTED_MODULE_1__.ref)(''),
      grecaptcha = (0,vue__WEBPACK_IMPORTED_MODULE_1__.ref)(null);
    var password_type = (0,vue__WEBPACK_IMPORTED_MODULE_1__.ref)('password');
    var validated = (0,vue__WEBPACK_IMPORTED_MODULE_1__.computed)(function () {
      return !loading.value && email.value && password.value && (attempt.value < 3 || grecaptcha.value);
    });
    var error_bag = (0,vue__WEBPACK_IMPORTED_MODULE_1__.ref)(initErrors());
    function initErrors() {
      return {
        email: '',
        password: '',
        grecaptcha: ''
      };
    }
    (0,vue__WEBPACK_IMPORTED_MODULE_1__.onMounted)(function () {
      attempt.value = parseInt(cookies.get('attempt')) || 0;
    });
    var login = function login() {
      loading.value = true;
      _axios_request_user_guest__WEBPACK_IMPORTED_MODULE_3__["default"].login({
        email: email.value,
        password: password.value,
        grecaptcha: grecaptcha.value
      }).then(function (response) {
        store.dispatch('fetchUser');
        router.push({
          name: 'dashboard'
        });
        cookies.set('attempt', '0');
      })["catch"](function (_ref2) {
        var response = _ref2.response;
        var bag = initErrors();
        if (response && response.data && response.data.errors) {
          var errors = response.data.errors;
          for (var field in errors) {
            bag[field] = errors[field][0];
          }
          attempt.value++;
          cookies.set('attempt', attempt.value);
          if (attempt.value >= 3) {
            actionReset();
            grecaptcha.value = null;
          }
        } else {
          bag.email = 'Something went wrong.';
        }
        error_bag.value = bag;
      })["finally"](function () {
        return loading.value = false;
      });
    };
    var __returned__ = {
      cookies: cookies,
      resetRecaptcha: resetRecaptcha,
      recaptchaWidget: recaptchaWidget,
      callbackVerify: callbackVerify,
      callbackExpired: callbackExpired,
      callbackFail: callbackFail,
      actionReset: actionReset,
      store: store,
      router: router,
      loading: loading,
      attempt: attempt,
      email: email,
      password: password,
      grecaptcha: grecaptcha,
      password_type: password_type,
      validated: validated,
      error_bag: error_bag,
      initErrors: initErrors,
      login: login,
      get VueRecaptcha() {
        return vue3_recaptcha_v2__WEBPACK_IMPORTED_MODULE_0__.VueRecaptcha;
      },
      get useRecaptcha() {
        return vue3_recaptcha_v2__WEBPACK_IMPORTED_MODULE_0__.useRecaptcha;
      },
      ref: vue__WEBPACK_IMPORTED_MODULE_1__.ref,
      computed: vue__WEBPACK_IMPORTED_MODULE_1__.computed,
      onMounted: vue__WEBPACK_IMPORTED_MODULE_1__.onMounted,
      get useStore() {
        return vuex__WEBPACK_IMPORTED_MODULE_4__.useStore;
      },
      get useRouter() {
        return vue_router__WEBPACK_IMPORTED_MODULE_5__.useRouter;
      },
      get useCookies() {
        return vue3_cookies__WEBPACK_IMPORTED_MODULE_2__.useCookies;
      },
      get request() {
        return _axios_request_user_guest__WEBPACK_IMPORTED_MODULE_3__["default"];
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/home/login.vue?vue&type=template&id=0d5923b2":
/*!************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/home/login.vue?vue&type=template&id=0d5923b2 ***!
  \************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

var _hoisted_1 = {
  "class": "row"
};
var _hoisted_2 = {
  "class": "offset-md-2 col-md-8 offset-lg-0 col-lg-8"
};
var _hoisted_3 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
  "class": "mb-5"
}, "Login to your FollowOF Account", -1 /* HOISTED */);
var _hoisted_4 = {
  "class": "mb-4"
};
var _hoisted_5 = {
  "for": "email",
  "class": "invalid-feedback mt-0"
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
  key: 0,
  "class": "mb-3"
};
var _hoisted_11 = {
  "class": "small text-danger"
};
var _hoisted_12 = {
  "class": "d-grid mb-3"
};
var _hoisted_13 = ["disabled"];
var _hoisted_14 = {
  key: 1
};
var _hoisted_15 = {
  "class": "text-center mb-4"
};
var _hoisted_16 = {
  "class": "text-center"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _component_font_awesome_icon = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("font-awesome-icon");
  var _component_router_link = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("router-link");
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_2, [_hoisted_3, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "email",
    id: "email",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", [{
      'is-invalid': $setup.error_bag.email
    }]]),
    "onUpdate:modelValue": _cache[0] || (_cache[0] = function ($event) {
      return $setup.email = $event;
    }),
    onInput: _cache[1] || (_cache[1] = function ($event) {
      return $setup.error_bag.email = '';
    }),
    placeholder: "Email"
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.email]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_5, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.email), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_6, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_7, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: $setup.password_type,
    id: "password",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", [{
      'is-invalid': $setup.error_bag.password
    }]]),
    "onUpdate:modelValue": _cache[2] || (_cache[2] = function ($event) {
      return $setup.password = $event;
    }),
    onInput: _cache[3] || (_cache[3] = function ($event) {
      return $setup.error_bag.password = '';
    }),
    placeholder: "Password"
  }, null, 42 /* CLASS, PROPS, HYDRATE_EVENTS */, _hoisted_8), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelDynamic, $setup.password]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": "input-group-text bg-white",
    onClick: _cache[4] || (_cache[4] = function ($event) {
      return $setup.password_type = $setup.password_type === 'password' ? 'text' : 'password';
    })
  }, [$setup.password_type === 'password' ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(_component_font_awesome_icon, {
    key: 0,
    icon: "eye"
  })) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(_component_font_awesome_icon, {
    key: 1,
    icon: "eye-slash"
  }))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_9, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.password), 1 /* TEXT */)])]), $setup.attempt >= 3 ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_10, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["VueRecaptcha"], {
    theme: "light",
    size: "normal",
    tabindex: 0,
    onWidgetId: _cache[5] || (_cache[5] = function ($event) {
      return $setup.recaptchaWidget = $event;
    }),
    onVerify: _cache[6] || (_cache[6] = function ($event) {
      return $setup.callbackVerify($event);
    }),
    onExpired: _cache[7] || (_cache[7] = function ($event) {
      return $setup.callbackExpired();
    }),
    onFail: _cache[8] || (_cache[8] = function ($event) {
      return $setup.callbackFail();
    })
  }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_11, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.grecaptcha), 1 /* TEXT */)])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_12, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-primary btn-rounded",
    disabled: !$setup.validated,
    onClick: $setup.login
  }, [$setup.loading ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(_component_font_awesome_icon, {
    key: 0,
    icon: "spinner",
    spin: ""
  })) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_14, "Login"))], 8 /* PROPS */, _hoisted_13)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_15, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_router_link, {
    "class": "text-decoration-none text-dark",
    to: {
      name: 'forgot-password'
    }
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("Forgot password?")];
    }),
    _: 1 /* STABLE */
  })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_16, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Don't have an account? "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_router_link, {
    "class": "text-dark fw-bold",
    to: {
      name: 'register'
    }
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("Create One")];
    }),
    _: 1 /* STABLE */
  })])])]);
}

/***/ }),

/***/ "./resources/js/views/frontend/home/login.vue":
/*!****************************************************!*\
  !*** ./resources/js/views/frontend/home/login.vue ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _login_vue_vue_type_template_id_0d5923b2__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./login.vue?vue&type=template&id=0d5923b2 */ "./resources/js/views/frontend/home/login.vue?vue&type=template&id=0d5923b2");
/* harmony import */ var _login_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./login.vue?vue&type=script&setup=true&lang=js */ "./resources/js/views/frontend/home/login.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_login_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_login_vue_vue_type_template_id_0d5923b2__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/views/frontend/home/login.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ }),

/***/ "./resources/js/views/frontend/home/login.vue?vue&type=script&setup=true&lang=js":
/*!***************************************************************************************!*\
  !*** ./resources/js/views/frontend/home/login.vue?vue&type=script&setup=true&lang=js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_login_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_login_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./login.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/home/login.vue?vue&type=script&setup=true&lang=js");
 

/***/ }),

/***/ "./resources/js/views/frontend/home/login.vue?vue&type=template&id=0d5923b2":
/*!**********************************************************************************!*\
  !*** ./resources/js/views/frontend/home/login.vue?vue&type=template&id=0d5923b2 ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_login_vue_vue_type_template_id_0d5923b2__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_login_vue_vue_type_template_id_0d5923b2__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./login.vue?vue&type=template&id=0d5923b2 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/home/login.vue?vue&type=template&id=0d5923b2");


/***/ }),

/***/ "./node_modules/vue3-cookies/dist/index.js":
/*!*************************************************!*\
  !*** ./node_modules/vue3-cookies/dist/index.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "globalCookiesConfig": () => (/* binding */ globalCookiesConfig),
/* harmony export */   "useCookies": () => (/* binding */ useCookies)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/**
 * Vue3 Cookies v1.0.0
 *
 * Forked from
 * https://github.com/cmp-cc/vue-cookies
 * And changed format to support Vue.js 3
 *
 */

var defaultConfig = {
    expireTimes: "1d",
    path: "; path=/",
    domain: "",
    secure: false,
    sameSite: "; SameSite=Lax",
};
var VueCookiesManager = /** @class */ (function () {
    function VueCookiesManager() {
        this.current_default_config = defaultConfig;
    }
    VueCookiesManager.prototype.config = function (config) {
        for (var propertyName in this.current_default_config) {
            this.current_default_config[propertyName] = config[propertyName]
                ? config[propertyName]
                : defaultConfig[propertyName];
        }
    };
    VueCookiesManager.prototype.get = function (keyName) {
        var value = decodeURIComponent(document.cookie.replace(new RegExp("(?:(?:^|.*;)\\s*" +
            encodeURIComponent(keyName).replace(/[\-\.\+\*]/g, "\\$&") +
            "\\s*\\=\\s*([^;]*).*$)|^.*$"), "$1")) || null;
        if (value &&
            value.substring(0, 1) === "{" &&
            value.substring(value.length - 1, value.length) === "}") {
            try {
                value = JSON.parse(value);
            }
            catch (e) {
                return value;
            }
        }
        return value;
    };
    VueCookiesManager.prototype.set = function (keyName, value, expireTimes, path, domain, secure, sameSite) {
        if (!keyName) {
            throw new Error("Cookie name is not found in the first argument.");
        }
        else if (/^(?:expires|max-age|path|domain|secure|SameSite)$/i.test(keyName)) {
            throw new Error('Cookie name illegality. Cannot be set to ["expires","max-age","path","domain","secure","SameSite"]\t current key name: ' +
                keyName);
        }
        // support json object
        if (value && value.constructor === Object) {
            value = JSON.stringify(value);
        }
        var _expires = "";
        if (expireTimes == undefined) {
            expireTimes = this.current_default_config.expireTimes
                ? this.current_default_config.expireTimes
                : "";
        }
        if (expireTimes && expireTimes != 0) {
            switch (expireTimes.constructor) {
                case Number:
                    if (expireTimes === Infinity || expireTimes === -1)
                        _expires = "; expires=Fri, 31 Dec 9999 23:59:59 GMT";
                    else
                        _expires = "; max-age=" + expireTimes;
                    break;
                case String:
                    if (/^(?:\d+(y|m|d|h|min|s))$/i.test(expireTimes)) {
                        // get capture number group
                        var _expireTime = expireTimes.replace(/^(\d+)(?:y|m|d|h|min|s)$/i, "$1");
                        // get capture type group , to lower case
                        switch (expireTimes
                            .replace(/^(?:\d+)(y|m|d|h|min|s)$/i, "$1")
                            .toLowerCase()) {
                            // Frequency sorting
                            case "m":
                                _expires = "; max-age=" + +_expireTime * 2592000;
                                break; // 60 * 60 * 24 * 30
                            case "d":
                                _expires = "; max-age=" + +_expireTime * 86400;
                                break; // 60 * 60 * 24
                            case "h":
                                _expires = "; max-age=" + +_expireTime * 3600;
                                break; // 60 * 60
                            case "min":
                                _expires = "; max-age=" + +_expireTime * 60;
                                break; // 60
                            case "s":
                                _expires = "; max-age=" + _expireTime;
                                break;
                            case "y":
                                _expires = "; max-age=" + +_expireTime * 31104000;
                                break; // 60 * 60 * 24 * 30 * 12
                            default:
                                new Error('unknown exception of "set operation"');
                        }
                    }
                    else {
                        _expires = "; expires=" + expireTimes;
                    }
                    break;
                case Date:
                    _expires = "; expires=" + expireTimes.toUTCString();
                    break;
            }
        }
        document.cookie =
            encodeURIComponent(keyName) +
                "=" +
                encodeURIComponent(value) +
                _expires +
                (domain
                    ? "; domain=" + domain
                    : this.current_default_config.domain
                        ? this.current_default_config.domain
                        : "") +
                (path
                    ? "; path=" + path
                    : this.current_default_config.path
                        ? this.current_default_config.path
                        : "; path=/") +
                (secure == undefined
                    ? this.current_default_config.secure
                        ? "; Secure"
                        : ""
                    : secure
                        ? "; Secure"
                        : "") +
                (sameSite == undefined
                    ? this.current_default_config.sameSite
                        ? "; SameSute=" + this.current_default_config.sameSite
                        : ""
                    : sameSite
                        ? "; SameSite=" + sameSite
                        : "");
        return this;
    };
    VueCookiesManager.prototype.remove = function (keyName, path, domain) {
        if (!keyName || !this.isKey(keyName)) {
            return false;
        }
        document.cookie =
            encodeURIComponent(keyName) +
                "=; expires=Thu, 01 Jan 1970 00:00:00 GMT" +
                (domain
                    ? "; domain=" + domain
                    : this.current_default_config.domain
                        ? this.current_default_config.domain
                        : "") +
                (path
                    ? "; path=" + path
                    : this.current_default_config.path
                        ? this.current_default_config.path
                        : "; path=/") +
                "; SameSite=Lax";
        return true;
    };
    VueCookiesManager.prototype.isKey = function (keyName) {
        return new RegExp("(?:^|;\\s*)" +
            encodeURIComponent(keyName).replace(/[\-\.\+\*]/g, "\\$&") +
            "\\s*\\=").test(document.cookie);
    };
    VueCookiesManager.prototype.keys = function () {
        if (!document.cookie)
            return [];
        var _keys = document.cookie
            .replace(/((?:^|\s*;)[^\=]+)(?=;|$)|^\s*|\s*(?:\=[^;]*)?(?:\1|$)/g, "")
            .split(/\s*(?:\=[^;]*)?;\s*/);
        for (var _index = 0; _index < _keys.length; _index++) {
            _keys[_index] = decodeURIComponent(_keys[_index]);
        }
        return _keys;
    };
    return VueCookiesManager;
}());
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
    install: function (app, options) {
        app.config.globalProperties.$cookies = new VueCookiesManager();
        if (options) {
            app.config.globalProperties.$cookies.config(options);
        }
    },
});
var GLOBAL_COOKIES_MANAGER = null;
function globalCookiesConfig(options) {
    if (GLOBAL_COOKIES_MANAGER == null) {
        GLOBAL_COOKIES_MANAGER = new VueCookiesManager();
    }
    GLOBAL_COOKIES_MANAGER.config(options);
}
function useCookies() {
    if (GLOBAL_COOKIES_MANAGER == null) {
        GLOBAL_COOKIES_MANAGER = new VueCookiesManager();
    }
    var cookies = (0,vue__WEBPACK_IMPORTED_MODULE_0__.reactive)(GLOBAL_COOKIES_MANAGER);
    return { cookies: cookies };
}



/***/ })

}]);