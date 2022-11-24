"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_views_frontend_dashboard_settings_vue"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/settings.vue?vue&type=script&setup=true&lang=js":
/*!***************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/settings.vue?vue&type=script&setup=true&lang=js ***!
  \***************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm-bundler.js");
/* harmony import */ var vue_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vue-router */ "./node_modules/vue-router/dist/vue-router.mjs");
/* harmony import */ var bootstrap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! bootstrap */ "./node_modules/bootstrap/dist/js/bootstrap.esm.js");
/* harmony import */ var _lib_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/lib/utils */ "./resources/js/src/lib/utils.js");
/* harmony import */ var _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/axios/request/user/auth */ "./resources/js/src/axios/request/user/auth.js");






/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'settings',
  setup: function setup(__props, _ref) {
    var expose = _ref.expose;
    expose();
    var store = (0,vuex__WEBPACK_IMPORTED_MODULE_4__.useStore)();
    var router = (0,vue_router__WEBPACK_IMPORTED_MODULE_5__.useRouter)();
    var username = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      email = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var old_password = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      password = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      password_confirmation = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var error_bag = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(initErrors());
    var me = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return store.getters.user;
    });
    var validateAccount = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return (!me.value || !me.value.username || username.value && username.value !== me.value.username) && email.value && email.value !== me.value.email;
    });
    var validatePassword = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return old_password.value && password.value && password.value === password_confirmation.value;
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.watchEffect)(function () {
      if (me.value) {
        email.value = me.value.email;
        username.value = me.value.username;
      }
    });
    var deleteModal;
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {
      deleteModal = new bootstrap__WEBPACK_IMPORTED_MODULE_1__.Modal(document.getElementById('deleteModal'));
    });
    function initErrors() {
      return {
        username: '',
        email: '',
        old_password: '',
        password: '',
        password_confirmation: ''
      };
    }
    var updateAccount = function updateAccount() {
      var payload = {
        username: username.value,
        email: email.value
      };
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__["default"].updateAccount(payload)["catch"](function (_ref2) {
        var response = _ref2.response;
        if (response && response.data) {
          var bag = initErrors(),
            errors = response.data.errors;
          for (var field in errors) {
            bag[field] = errors[field][0];
          }
          error_bag.value = bag;
        }
      });
    };
    var checkPassword = function checkPassword() {
      if (!password.value && !password_confirmation.value) {
        error_bag.value.password = '';
      } else if (password.value.length < 6 && !password_confirmation.value.length) {
        error_bag.value.password = 'The password must be at least 6 characters.';
      } else if (password.value !== password_confirmation.value) {
        error_bag.value.password = 'The password confirmation does not match.';
      } else {
        error_bag.value.password = '';
      }
    };
    var updatePassword = function updatePassword() {
      var payload = {
        old_password: old_password.value,
        password: password.value,
        password_confirmation: password_confirmation.value
      };
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__["default"].updatePassword(payload)["catch"](function (_ref3) {
        var response = _ref3.response;
        if (response && response.data) {
          var bag = initErrors(),
            errors = response.data.errors;
          for (var field in errors) {
            bag[field] = errors[field][0];
          }
          error_bag.value = bag;
        }
      });
    };
    var closeAccount = function closeAccount() {
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__["default"].closeAccount()["finally"](function () {
        return deleteModal.hide();
      });
    };
    var __returned__ = {
      store: store,
      router: router,
      username: username,
      email: email,
      old_password: old_password,
      password: password,
      password_confirmation: password_confirmation,
      error_bag: error_bag,
      me: me,
      validateAccount: validateAccount,
      validatePassword: validatePassword,
      get deleteModal() {
        return deleteModal;
      },
      set deleteModal(v) {
        deleteModal = v;
      },
      initErrors: initErrors,
      updateAccount: updateAccount,
      checkPassword: checkPassword,
      updatePassword: updatePassword,
      closeAccount: closeAccount,
      ref: vue__WEBPACK_IMPORTED_MODULE_0__.ref,
      computed: vue__WEBPACK_IMPORTED_MODULE_0__.computed,
      watchEffect: vue__WEBPACK_IMPORTED_MODULE_0__.watchEffect,
      onMounted: vue__WEBPACK_IMPORTED_MODULE_0__.onMounted,
      get useStore() {
        return vuex__WEBPACK_IMPORTED_MODULE_4__.useStore;
      },
      get useRouter() {
        return vue_router__WEBPACK_IMPORTED_MODULE_5__.useRouter;
      },
      get Modal() {
        return bootstrap__WEBPACK_IMPORTED_MODULE_1__.Modal;
      },
      get getUTCDate() {
        return _lib_utils__WEBPACK_IMPORTED_MODULE_2__.getUTCDate;
      },
      get request() {
        return _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__["default"];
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/settings.vue?vue&type=template&id=7e97c0ac":
/*!********************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/settings.vue?vue&type=template&id=7e97c0ac ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

var _hoisted_1 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
  "class": "mb-4"
}, "Settings", -1 /* HOISTED */);
var _hoisted_2 = {
  "class": "row"
};
var _hoisted_3 = {
  "class": "col-sm-8 col-md-7 col-lg-6 col-xl-5"
};
var _hoisted_4 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", null, "Account", -1 /* HOISTED */);
var _hoisted_5 = {
  key: 0
};
var _hoisted_6 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Free Account, limited to 25 follows.", -1 /* HOISTED */);
var _hoisted_7 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  "class": "btn btn-primary"
}, " UPGRADE TO UNLIMITED ", -1 /* HOISTED */);
var _hoisted_8 = [_hoisted_6, _hoisted_7];
var _hoisted_9 = {
  key: 1
};
var _hoisted_10 = {
  key: 0
};
var _hoisted_11 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("hr", null, null, -1 /* HOISTED */);
var _hoisted_12 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", null, "Account Information", -1 /* HOISTED */);
var _hoisted_13 = {
  "class": "mb-3"
};
var _hoisted_14 = {
  "for": "username",
  "class": "invalid-feedback mt-0"
};
var _hoisted_15 = {
  "class": "mb-3"
};
var _hoisted_16 = {
  "for": "email",
  "class": "invalid-feedback mt-0"
};
var _hoisted_17 = ["disabled"];
var _hoisted_18 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("hr", null, null, -1 /* HOISTED */);
var _hoisted_19 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", null, "Change Password", -1 /* HOISTED */);
var _hoisted_20 = {
  "class": "mb-3"
};
var _hoisted_21 = {
  "for": "old-password",
  "class": "invalid-feedback mt-0"
};
var _hoisted_22 = {
  "class": "mb-3"
};
var _hoisted_23 = {
  "for": "new-password",
  "class": "invalid-feedback mt-0"
};
var _hoisted_24 = {
  "class": "mb-3"
};
var _hoisted_25 = {
  "for": "confirm-password",
  "class": "invalid-feedback mt-0"
};
var _hoisted_26 = ["disabled"];
var _hoisted_27 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("hr", null, null, -1 /* HOISTED */);
var _hoisted_28 = {
  "class": "d-flex justify-content-between"
};
var _hoisted_29 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  "class": "btn btn-danger",
  "data-bs-toggle": "modal",
  "data-bs-target": "#deleteModal"
}, "Delete Account", -1 /* HOISTED */);
var _hoisted_30 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "modal-header"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", {
  "class": "modal-title"
}, "Delete Account"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn-close",
  "data-bs-dismiss": "modal"
})], -1 /* HOISTED */);
var _hoisted_31 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "modal-body"
}, " Are you sure to close your account? ", -1 /* HOISTED */);
var _hoisted_32 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn btn-light",
  "data-bs-dismiss": "modal"
}, "No", -1 /* HOISTED */);

function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [_hoisted_1, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_3, [_hoisted_4, !$setup.me || !$setup.me.subscription ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_5, _hoisted_8)) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_9, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)((0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.me.subscription.name), 1 /* TEXT */), $setup.me.subscription.follow_limit ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_10, ", limited to " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.me.subscription.follow_limit) + " follows", 1 /* TEXT */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Your membership will be expired at " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.getUTCDate($setup.me.subscription.expired_at)), 1 /* TEXT */)])), _hoisted_11, _hoisted_12, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_13, [$setup.me && $setup.me.username ? (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)(((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("input", {
    key: 0,
    id: "username",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.username
    }]),
    "onUpdate:modelValue": _cache[0] || (_cache[0] = function ($event) {
      return $setup.username = $event;
    }),
    onInput: _cache[1] || (_cache[1] = function ($event) {
      return $setup.error_bag.username = '';
    }),
    placeholder: "Username"
  }, null, 34 /* CLASS, HYDRATE_EVENTS */)), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.username]]) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_14, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.username), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_15, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "email",
    id: "email",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.email
    }]),
    "onUpdate:modelValue": _cache[2] || (_cache[2] = function ($event) {
      return $setup.email = $event;
    }),
    onInput: _cache[3] || (_cache[3] = function ($event) {
      return $setup.error_bag.email = '';
    }),
    placeholder: "Email"
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.email]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_16, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.email), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-default",
    disabled: !$setup.validateAccount,
    onClick: $setup.updateAccount
  }, " Save details ", 8 /* PROPS */, _hoisted_17), _hoisted_18, _hoisted_19, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_20, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "password",
    id: "old-password",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.old_password
    }]),
    "onUpdate:modelValue": _cache[4] || (_cache[4] = function ($event) {
      return $setup.old_password = $event;
    }),
    onInput: _cache[5] || (_cache[5] = function ($event) {
      return $setup.error_bag.old_password = '';
    }),
    placeholder: "Old password"
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.old_password]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_21, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.old_password), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_22, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "password",
    id: "new-password",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.password
    }]),
    "onUpdate:modelValue": _cache[6] || (_cache[6] = function ($event) {
      return $setup.password = $event;
    }),
    onInput: $setup.checkPassword,
    placeholder: "New password"
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.password]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_23, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.password), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_24, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "password",
    id: "confirm-password",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.password_confirmation
    }]),
    "onUpdate:modelValue": _cache[7] || (_cache[7] = function ($event) {
      return $setup.password_confirmation = $event;
    }),
    onInput: $setup.checkPassword,
    placeholder: "Confirm password"
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.password_confirmation]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_25, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.password_confirmation), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-default",
    disabled: !$setup.validatePassword,
    onClick: $setup.updatePassword
  }, " Update password ", 8 /* PROPS */, _hoisted_26), _hoisted_27, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_28, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-default",
    onClick: _cache[8] || (_cache[8] = function ($event) {
      return $setup.router.push({
        name: 'logout'
      });
    })
  }, "Logout"), _hoisted_29])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    id: "deleteModal",
    "class": "modal fade"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "modal-dialog modal-dialog-centered"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "modal-content"
  }, [_hoisted_30, _hoisted_31, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "modal-footer d-flex justify-content-between"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn btn-danger",
    onClick: $setup.closeAccount
  }, "Yes"), _hoisted_32])])])])], 64 /* STABLE_FRAGMENT */);
}

/***/ }),

/***/ "./resources/js/src/lib/utils.js":
/*!***************************************!*\
  !*** ./resources/js/src/lib/utils.js ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "formattedNumber": () => (/* binding */ formattedNumber),
/* harmony export */   "getUTCDate": () => (/* binding */ getUTCDate)
/* harmony export */ });
var formattedNumber = function formattedNumber(number) {
  if (!Number(number)) return number;
  if (number < 1e4) {
    return new Intl.NumberFormat().format(number);
  } else if (number < 1e6) {
    number = Math.round(number / 1e2) / 10;
    return new Intl.NumberFormat().format(number) + 'K';
  } else if (number < 1e9) {
    number = Math.round(number / 1e5) / 10;
    return new Intl.NumberFormat().format(number) + 'M';
  }
  return '1000M+';
};
var getUTCDate = function getUTCDate(time) {
  if (!time || !Number(time)) return '-';
  time = new Date(Number(time));
  var week = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var date = time.getUTCDate() + '';
  switch (date.slice(-1)) {
    case 1:
      date += 'st';
      break;
    case 2:
      date += 'nd';
      break;
    case 3:
      date += 'rd';
      break;
    default:
      date += 'th';
  }
  var hour = time.getUTCHours(),
    l;
  if (hour < 12) {
    hour++, l = 'AM';
  } else {
    hour -= 11, l = 'PM';
  }
  hour = ('0' + hour).slice(-2);
  var minute = ('0' + time.getUTCMinutes()).slice(-2);
  return "".concat(week[time.getUTCDay()], ", ").concat(date, " ").concat(month[time.getUTCMonth()], ", ").concat(hour, ":").concat(minute).concat(l);
};

/***/ }),

/***/ "./resources/js/views/frontend/dashboard/settings.vue":
/*!************************************************************!*\
  !*** ./resources/js/views/frontend/dashboard/settings.vue ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _settings_vue_vue_type_template_id_7e97c0ac__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./settings.vue?vue&type=template&id=7e97c0ac */ "./resources/js/views/frontend/dashboard/settings.vue?vue&type=template&id=7e97c0ac");
/* harmony import */ var _settings_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./settings.vue?vue&type=script&setup=true&lang=js */ "./resources/js/views/frontend/dashboard/settings.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_settings_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_settings_vue_vue_type_template_id_7e97c0ac__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/views/frontend/dashboard/settings.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ }),

/***/ "./resources/js/views/frontend/dashboard/settings.vue?vue&type=script&setup=true&lang=js":
/*!***********************************************************************************************!*\
  !*** ./resources/js/views/frontend/dashboard/settings.vue?vue&type=script&setup=true&lang=js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_settings_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_settings_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./settings.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/settings.vue?vue&type=script&setup=true&lang=js");
 

/***/ }),

/***/ "./resources/js/views/frontend/dashboard/settings.vue?vue&type=template&id=7e97c0ac":
/*!******************************************************************************************!*\
  !*** ./resources/js/views/frontend/dashboard/settings.vue?vue&type=template&id=7e97c0ac ***!
  \******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_settings_vue_vue_type_template_id_7e97c0ac__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_settings_vue_vue_type_template_id_7e97c0ac__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./settings.vue?vue&type=template&id=7e97c0ac */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/settings.vue?vue&type=template&id=7e97c0ac");


/***/ })

}]);