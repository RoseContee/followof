"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_views_admin_settings_vue"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/settings.vue?vue&type=script&setup=true&lang=js":
/*!**************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/settings.vue?vue&type=script&setup=true&lang=js ***!
  \**************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm-bundler.js");
/* harmony import */ var vue_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! vue-router */ "./node_modules/vue-router/dist/vue-router.mjs");
/* harmony import */ var _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/axios/request/admin/auth */ "./resources/js/src/axios/request/admin/auth.js");




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'settings',
  setup: function setup(__props, _ref) {
    var expose = _ref.expose;
    expose();
    var store = (0,vuex__WEBPACK_IMPORTED_MODULE_2__.useStore)();
    var router = (0,vue_router__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
    var loadingSetting = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false),
      updatedSetting = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false);
    var contact_email = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      feedback_email = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      chrome_store = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var free_follow_limit = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(25);
    var fetch_limit = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(10),
      scan_intervals = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)([]);
    var interval = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(1),
      interval_unit = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('hours');
    var follow_min_interval = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(30000),
      follow_max_interval = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(90000);
    var old_password = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      password = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      password_confirmation = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var error_bag = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(initErrors());
    var validatedSetting = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return !loadingSetting.value && contact_email.value && feedback_email.value && chrome_store.value && free_follow_limit.value > 0 && fetch_limit.value > 0 && scan_intervals.value.length > 0 && follow_min_interval.value > 0 && follow_max_interval.value > 0 && follow_min_interval.value <= follow_max_interval.value;
    });
    var loadingPassword = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false),
      updatedPassword = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false);
    var validatedPassword = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return !loadingPassword.value && old_password.value && password.value.length >= 6 && password.value === password_confirmation.value;
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.onBeforeMount)(function () {
      _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_1__["default"].settings().then(function (_ref2) {
        var data = _ref2.data;
        contact_email.value = data.contact_email;
        feedback_email.value = data.feedback_email;
        chrome_store.value = data.chrome_store;
        free_follow_limit.value = data.free_follow_limit;
        fetch_limit.value = data.fetch_limit;
        scan_intervals.value = data.scan_intervals.split(',');
        follow_min_interval.value = data.follow_min_interval;
        follow_max_interval.value = data.follow_max_interval;
      });
    });
    function initErrors() {
      return {
        contact_email: '',
        feedback_email: '',
        chrome_store: '',
        free_follow_limit: '',
        fetch_limit: '',
        scan_intervals: '',
        follow_interval: '',
        old_password: '',
        password: '',
        password_confirmation: ''
      };
    }
    var addInterval = function addInterval() {
      var interval_value = "".concat(interval.value, " ").concat(interval_unit.value);
      if (!scan_intervals.value.includes(interval_value)) {
        scan_intervals.value.push(interval_value);
        scan_intervals.value.sort(scanIntervalsComparator);
      }
    };
    var removeInterval = function removeInterval() {
      var interval_value = "".concat(interval.value, " ").concat(interval_unit.value);
      scan_intervals.value = scan_intervals.value.filter(function (el) {
        return el !== interval_value;
      });
      scan_intervals.value.sort(scanIntervalsComparator);
      if (!scan_intervals.value.length) error_bag.value.scan_intervals = 'The scan intervals is required.';else error_bag.value.scan_intervals = '';
    };
    var scanIntervalsComparator = function scanIntervalsComparator(a, b) {
      var aVal = a.split(' '),
        bVal = b.split(' ');
      if (aVal[1] !== bVal[1]) {
        if (aVal[1] === 'hours') return -1;else if (aVal[1] === 'days') {
          if (bVal[1] === 'hours') return 1;
          return -1;
        } else if (aVal[1] === 'weeks') {
          if (['hours', 'days'].includes(bVal[1])) return 1;
          return -1;
        }
        return 1;
      }
      return parseInt(aVal[0]) - parseInt(bVal[0]);
    };
    var checkFollowInterval = function checkFollowInterval() {
      if (!follow_min_interval.value) {
        error_bag.value.follow_interval = 'The follow min interval is required.';
      } else if (!follow_max_interval.value) {
        error_bag.value.follow_interval = 'The follow max interval is required.';
      } else if (follow_min_interval.value < 0 || follow_max_interval.value < 0) {
        error_bag.value.follow_interval = 'The follow interval must be positive.';
      } else if (follow_min_interval.value > follow_max_interval.value) {
        error_bag.value.follow_interval = 'Min value must be less than max value.';
      } else {
        error_bag.value.follow_interval = '';
      }
    };
    var saveSetting = function saveSetting() {
      loadingSetting.value = true;
      updatedSetting.value = false;
      _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_1__["default"].saveSetting({
        contact_email: contact_email.value,
        feedback_email: feedback_email.value,
        chrome_store: chrome_store.value,
        free_follow_limit: free_follow_limit.value,
        fetch_limit: fetch_limit.value,
        scan_intervals: scan_intervals.value.join(','),
        follow_min_interval: follow_min_interval.value,
        follow_max_interval: follow_max_interval.value
      }).then(function () {
        updatedSetting.value = true;
      })["catch"](function (_ref3) {
        var response = _ref3.response;
        if (response && response.data) {
          if (response.data.errors) {
            var bag = initErrors(),
              errors = response.data.errors;
            for (var field in errors) {
              bag[field] = errors[field][0];
            }
            error_bag.value = bag;
          }
        }
      })["finally"](function () {
        return loadingSetting.value = false;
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
      loadingPassword.value = true;
      updatedPassword.value = false;
      _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_1__["default"].updatePassword({
        old_password: old_password.value,
        password: password.value,
        password_confirmation: password_confirmation.value
      }).then(function () {
        updatedPassword.value = true;
      })["catch"](function (_ref4) {
        var response = _ref4.response;
        if (response && response.data) {
          if (response.data.errors) {
            var bag = initErrors(),
              errors = response.data.errors;
            for (var field in errors) {
              bag[field] = errors[field][0];
            }
            error_bag.value = bag;
          }
        }
      })["finally"](function () {
        return loadingPassword.value = false;
      });
    };
    var __returned__ = {
      store: store,
      router: router,
      loadingSetting: loadingSetting,
      updatedSetting: updatedSetting,
      contact_email: contact_email,
      feedback_email: feedback_email,
      chrome_store: chrome_store,
      free_follow_limit: free_follow_limit,
      fetch_limit: fetch_limit,
      scan_intervals: scan_intervals,
      interval: interval,
      interval_unit: interval_unit,
      follow_min_interval: follow_min_interval,
      follow_max_interval: follow_max_interval,
      old_password: old_password,
      password: password,
      password_confirmation: password_confirmation,
      error_bag: error_bag,
      validatedSetting: validatedSetting,
      loadingPassword: loadingPassword,
      updatedPassword: updatedPassword,
      validatedPassword: validatedPassword,
      initErrors: initErrors,
      addInterval: addInterval,
      removeInterval: removeInterval,
      scanIntervalsComparator: scanIntervalsComparator,
      checkFollowInterval: checkFollowInterval,
      saveSetting: saveSetting,
      checkPassword: checkPassword,
      updatePassword: updatePassword,
      ref: vue__WEBPACK_IMPORTED_MODULE_0__.ref,
      computed: vue__WEBPACK_IMPORTED_MODULE_0__.computed,
      onBeforeMount: vue__WEBPACK_IMPORTED_MODULE_0__.onBeforeMount,
      get useStore() {
        return vuex__WEBPACK_IMPORTED_MODULE_2__.useStore;
      },
      get useRouter() {
        return vue_router__WEBPACK_IMPORTED_MODULE_3__.useRouter;
      },
      get request() {
        return _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_1__["default"];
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/settings.vue?vue&type=template&id=98a5ffbc":
/*!*******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/settings.vue?vue&type=template&id=98a5ffbc ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************/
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
  "class": "col-lg-6"
};
var _hoisted_4 = {
  key: 0,
  "class": "alert alert-success alert-dismissible message"
};
var _hoisted_5 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", null, "FollowOF Setting", -1 /* HOISTED */);
var _hoisted_6 = {
  "class": "mb-3"
};
var _hoisted_7 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "contact_email"
}, "Contact Email", -1 /* HOISTED */);
var _hoisted_8 = {
  "for": "contact_email",
  "class": "text-danger small mt-0"
};
var _hoisted_9 = {
  "class": "mb-3"
};
var _hoisted_10 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "feedback_email"
}, "Feedback Email", -1 /* HOISTED */);
var _hoisted_11 = {
  "for": "feedback_email",
  "class": "text-danger small mt-0"
};
var _hoisted_12 = {
  "class": "mb-3"
};
var _hoisted_13 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "chrome_store"
}, "Chrome Store", -1 /* HOISTED */);
var _hoisted_14 = {
  "for": "chrome_store",
  "class": "text-danger small mt-0"
};
var _hoisted_15 = {
  "class": "mb-3"
};
var _hoisted_16 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "free_follow_limit"
}, "Free Follow Limit", -1 /* HOISTED */);
var _hoisted_17 = {
  "for": "free_follow_limit",
  "class": "text-danger small mt-0"
};
var _hoisted_18 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("hr", null, null, -1 /* HOISTED */);
var _hoisted_19 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", null, "Onlyfans Setting", -1 /* HOISTED */);
var _hoisted_20 = {
  "class": "mb-3"
};
var _hoisted_21 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "fetch_limit"
}, "Fetch Limit", -1 /* HOISTED */);
var _hoisted_22 = {
  "for": "fetch_limit",
  "class": "text-danger small mt-0"
};
var _hoisted_23 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
  "class": "text-muted small"
}, "This is the limitation that onlyfans api can fetch subs at the moment. Need to check their setting before change this value. They are using 10(max 20) for now.", -1 /* HOISTED */);
var _hoisted_24 = {
  "class": "mb-3"
};
var _hoisted_25 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "scan_intervals"
}, "Scan Intervals", -1 /* HOISTED */);
var _hoisted_26 = {
  "class": "fst-italic"
};
var _hoisted_27 = {
  "class": "input-group"
};
var _hoisted_28 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: "hours"
}, "hours", -1 /* HOISTED */);
var _hoisted_29 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: "days"
}, "days", -1 /* HOISTED */);
var _hoisted_30 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: "weeks"
}, "weeks", -1 /* HOISTED */);
var _hoisted_31 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: "months"
}, "months", -1 /* HOISTED */);
var _hoisted_32 = [_hoisted_28, _hoisted_29, _hoisted_30, _hoisted_31];
var _hoisted_33 = {
  "for": "scan_intervals",
  "class": "text-danger small mt-0"
};
var _hoisted_34 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
  "class": "text-muted small"
}, "This is the intervals user can select on dashboard and extension for scanning subs.", -1 /* HOISTED */);
var _hoisted_35 = {
  "class": "mb-3"
};
var _hoisted_36 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", null, "Follow Interval", -1 /* HOISTED */);
var _hoisted_37 = {
  "class": "input-group"
};
var _hoisted_38 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "d-flex align-items-center mx-3"
}, " - ", -1 /* HOISTED */);
var _hoisted_39 = {
  "class": "text-danger small mt-0"
};
var _hoisted_40 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
  "class": "text-muted small"
}, "This is min and max follow interval in milliseconds(1 second = 1000 milliseconds). The extension will follow in random interval between min and max.", -1 /* HOISTED */);
var _hoisted_41 = {
  "class": "d-grid"
};
var _hoisted_42 = ["disabled"];
var _hoisted_43 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "row"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "col-lg-6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("hr")])], -1 /* HOISTED */);
var _hoisted_44 = {
  "class": "row mt-4"
};
var _hoisted_45 = {
  "class": "col-lg-6"
};
var _hoisted_46 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", null, "Change Password", -1 /* HOISTED */);
var _hoisted_47 = {
  key: 0,
  "class": "alert alert-success alert-dismissible message"
};
var _hoisted_48 = {
  "class": "mb-3"
};
var _hoisted_49 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "old_password"
}, "Current Password", -1 /* HOISTED */);
var _hoisted_50 = {
  "for": "old_password",
  "class": "invalid-feedback mt-0"
};
var _hoisted_51 = {
  "class": "mb-3"
};
var _hoisted_52 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "password"
}, "Password", -1 /* HOISTED */);
var _hoisted_53 = {
  "for": "password",
  "class": "invalid-feedback mt-0"
};
var _hoisted_54 = {
  "class": "mb-3"
};
var _hoisted_55 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "password_confirmation"
}, "Confirm Password", -1 /* HOISTED */);
var _hoisted_56 = {
  "for": "password_confirmation",
  "class": "invalid-feedback mt-0"
};
var _hoisted_57 = {
  "class": "d-grid"
};
var _hoisted_58 = ["disabled"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [_hoisted_1, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_3, [$setup.updatedSetting ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" The settings has been saved. "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn-close",
    onClick: _cache[0] || (_cache[0] = function ($event) {
      return $setup.updatedSetting = false;
    })
  })])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), _hoisted_5, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_6, [_hoisted_7, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "email",
    id: "contact_email",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.contact_email
    }]),
    "onUpdate:modelValue": _cache[1] || (_cache[1] = function ($event) {
      return $setup.contact_email = $event;
    }),
    onInput: _cache[2] || (_cache[2] = function ($event) {
      return $setup.error_bag.contact_email = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.contact_email]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_8, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.contact_email), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_9, [_hoisted_10, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "email",
    id: "feedback_email",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.feedback_email
    }]),
    "onUpdate:modelValue": _cache[3] || (_cache[3] = function ($event) {
      return $setup.feedback_email = $event;
    }),
    onInput: _cache[4] || (_cache[4] = function ($event) {
      return $setup.error_bag.feedback_email = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.feedback_email]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_11, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.feedback_email), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_12, [_hoisted_13, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    id: "chrome_store",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.chrome_store
    }]),
    "onUpdate:modelValue": _cache[5] || (_cache[5] = function ($event) {
      return $setup.chrome_store = $event;
    }),
    onInput: _cache[6] || (_cache[6] = function ($event) {
      return $setup.error_bag.chrome_store = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.chrome_store]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_14, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.chrome_store), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_15, [_hoisted_16, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "number",
    id: "free_follow_limit",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.free_follow_limit
    }]),
    "onUpdate:modelValue": _cache[7] || (_cache[7] = function ($event) {
      return $setup.free_follow_limit = $event;
    }),
    onInput: _cache[8] || (_cache[8] = function ($event) {
      return $setup.error_bag.free_follow_limit = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.free_follow_limit]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_17, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.free_follow_limit), 1 /* TEXT */)]), _hoisted_18, _hoisted_19, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_20, [_hoisted_21, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "number",
    id: "fetch_limit",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.fetch_limit
    }]),
    "onUpdate:modelValue": _cache[9] || (_cache[9] = function ($event) {
      return $setup.fetch_limit = $event;
    }),
    onInput: _cache[10] || (_cache[10] = function ($event) {
      return $setup.error_bag.fetch_limit = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.fetch_limit]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_22, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.fetch_limit), 1 /* TEXT */), _hoisted_23]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_24, [_hoisted_25, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_26, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.scan_intervals.join(',')), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_27, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "number",
    id: "scan_intervals",
    "class": "form-control",
    min: "1",
    "onUpdate:modelValue": _cache[11] || (_cache[11] = function ($event) {
      return $setup.interval = $event;
    })
  }, null, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.interval]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("select", {
    "class": "form-control ms-2",
    "onUpdate:modelValue": _cache[12] || (_cache[12] = function ($event) {
      return $setup.interval_unit = $event;
    })
  }, _hoisted_32, 512 /* NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelSelect, $setup.interval_unit]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-info ms-2",
    onClick: $setup.addInterval
  }, "Add"), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-danger ms-2",
    onClick: $setup.removeInterval
  }, "Remove")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_33, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.scan_intervals), 1 /* TEXT */), _hoisted_34]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_35, [_hoisted_36, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_37, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "number",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.follow_interval || $setup.error_bag.follow_min_interval
    }]),
    "onUpdate:modelValue": _cache[13] || (_cache[13] = function ($event) {
      return $setup.follow_min_interval = $event;
    }),
    onInput: $setup.checkFollowInterval
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.follow_min_interval]]), _hoisted_38, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "number",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.follow_interval || $setup.error_bag.follow_max_interval
    }]),
    "onUpdate:modelValue": _cache[14] || (_cache[14] = function ($event) {
      return $setup.follow_max_interval = $event;
    }),
    onInput: $setup.checkFollowInterval
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.follow_max_interval]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_39, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.follow_interval || $setup.error_bag.follow_min_interval || $setup.error_bag.follow_max_interval), 1 /* TEXT */), _hoisted_40]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_41, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-primary",
    disabled: !$setup.validatedSetting,
    onClick: $setup.saveSetting
  }, " Save ", 8 /* PROPS */, _hoisted_42)])])]), _hoisted_43, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_44, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_45, [_hoisted_46, $setup.updatedPassword ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_47, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Your password has been updated. "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn-close",
    onClick: _cache[15] || (_cache[15] = function ($event) {
      return $setup.updatedPassword = false;
    })
  })])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_48, [_hoisted_49, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "password",
    id: "old_password",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.old_password
    }]),
    "onUpdate:modelValue": _cache[16] || (_cache[16] = function ($event) {
      return $setup.old_password = $event;
    }),
    onInput: _cache[17] || (_cache[17] = function ($event) {
      return $setup.error_bag.old_password = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.old_password]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_50, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.old_password), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_51, [_hoisted_52, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "password",
    id: "password",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.password
    }]),
    "onUpdate:modelValue": _cache[18] || (_cache[18] = function ($event) {
      return $setup.password = $event;
    }),
    onInput: $setup.checkPassword
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.password]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_53, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.password), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_54, [_hoisted_55, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "password",
    id: "password_confirmation",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.password_confirmation
    }]),
    "onUpdate:modelValue": _cache[19] || (_cache[19] = function ($event) {
      return $setup.password_confirmation = $event;
    }),
    onInput: $setup.checkPassword
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.password_confirmation]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_56, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.password_confirmation), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_57, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-primary",
    disabled: !$setup.validatedPassword,
    onClick: $setup.updatePassword
  }, " Update ", 8 /* PROPS */, _hoisted_58)])])])], 64 /* STABLE_FRAGMENT */);
}

/***/ }),

/***/ "./resources/js/src/axios/request/admin/auth.js":
/*!******************************************************!*\
  !*** ./resources/js/src/axios/request/admin/auth.js ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! axios */ "./node_modules/axios/lib/axios.js");
/* harmony import */ var _interceptors_admin__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../interceptors/admin */ "./resources/js/src/axios/interceptors/admin.js");
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../config */ "./resources/js/src/axios/request/config.js");
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }



var Auth = /*#__PURE__*/function () {
  function Auth() {
    _classCallCheck(this, Auth);
    this.axios = axios__WEBPACK_IMPORTED_MODULE_2__["default"].create({
      baseURL: _config__WEBPACK_IMPORTED_MODULE_1__.adminBaseURL,
      headers: {
        guard: 'auth:admin'
      }
    });
    this.axios.interceptors.request.use(_interceptors_admin__WEBPACK_IMPORTED_MODULE_0__["default"].requestInterceptor, _interceptors_admin__WEBPACK_IMPORTED_MODULE_0__["default"].requestRejectedInterceptor);
    this.axios.interceptors.response.use(_interceptors_admin__WEBPACK_IMPORTED_MODULE_0__["default"].responseInterceptor, _interceptors_admin__WEBPACK_IMPORTED_MODULE_0__["default"].responseRejectedInterceptor);
  }
  _createClass(Auth, [{
    key: "usage",
    value: function usage() {
      return this.axios.get('usage');
    }
  }, {
    key: "users",
    value: function users() {
      return this.axios.get('users');
    }
  }, {
    key: "fetchUser",
    value: function fetchUser(id) {
      return this.axios.get("users/".concat(id));
    }
  }, {
    key: "updateUserSetting",
    value: function updateUserSetting(id, payload) {
      return this.axios.put("users/".concat(id, "/setting"), payload);
    }
  }, {
    key: "updateUser",
    value: function updateUser(id, payload) {
      return this.axios.put("users/".concat(id), payload);
    }
  }, {
    key: "subs",
    value: function subs() {
      return this.axios.get('subs');
    }
  }, {
    key: "faqs",
    value: function faqs() {
      return this.axios.get('faqs');
    }
  }, {
    key: "addFaq",
    value: function addFaq(payload) {
      return this.axios.post('faqs', payload);
    }
  }, {
    key: "editFaq",
    value: function editFaq(id, payload) {
      return this.axios.put("faqs/".concat(id), payload);
    }
  }, {
    key: "deleteFaq",
    value: function deleteFaq(id) {
      return this.axios["delete"]("faqs/".concat(id));
    }
  }, {
    key: "saveFaqOrder",
    value: function saveFaqOrder(payload) {
      return this.axios.post("faqs/order", payload);
    }
  }, {
    key: "feedbacks",
    value: function feedbacks() {
      return this.axios.get('feedbacks');
    }
  }, {
    key: "unReadFeedback",
    value: function unReadFeedback() {
      return this.axios.get('feedbacks/un-reads');
    }
  }, {
    key: "markAsReadFeedback",
    value: function markAsReadFeedback() {
      return this.axios.post('feedbacks/read');
    }
  }, {
    key: "referrals",
    value: function referrals() {
      return this.axios.get('referrals');
    }
  }, {
    key: "savePrices",
    value: function savePrices(payload) {
      return this.axios.put('referrals/prices', payload);
    }
  }, {
    key: "addOffer",
    value: function addOffer(payload) {
      return this.axios.post('referrals', payload);
    }
  }, {
    key: "updateOffer",
    value: function updateOffer(id, payload) {
      return this.axios.put("referrals/".concat(id), payload);
    }
  }, {
    key: "deleteOffer",
    value: function deleteOffer(id) {
      return this.axios["delete"]("referrals/".concat(id));
    }
  }, {
    key: "withdrawals",
    value: function withdrawals() {
      return this.axios.get('withdrawals');
    }
  }, {
    key: "fetchWithdrawal",
    value: function fetchWithdrawal(id) {
      return this.axios.get("withdrawals/".concat(id));
    }
  }, {
    key: "updateWithdrawal",
    value: function updateWithdrawal(id, payload) {
      return this.axios.put("withdrawals/".concat(id), payload);
    }
  }, {
    key: "announcements",
    value: function announcements() {
      return this.axios.get('announcements');
    }
  }, {
    key: "addAnnouncement",
    value: function addAnnouncement(payload) {
      return this.axios.post('announcements', payload);
    }
  }, {
    key: "editAnnouncement",
    value: function editAnnouncement(id, payload) {
      return this.axios.put("announcements/".concat(id), payload);
    }
  }, {
    key: "updateAnnouncement",
    value: function updateAnnouncement(id) {
      return this.axios.put("announcements/".concat(id, "/update"));
    }
  }, {
    key: "deleteAnnouncement",
    value: function deleteAnnouncement(id) {
      return this.axios["delete"]("announcements/".concat(id));
    }
  }, {
    key: "logs",
    value: function logs() {
      return this.axios.get('logs');
    }
  }, {
    key: "settings",
    value: function settings() {
      return this.axios.get('settings');
    }
  }, {
    key: "saveSetting",
    value: function saveSetting(payload) {
      return this.axios.post('settings', payload);
    }
  }, {
    key: "updatePassword",
    value: function updatePassword(payload) {
      return this.axios.post('password', payload);
    }
  }]);
  return Auth;
}();
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (new Auth());

/***/ }),

/***/ "./resources/js/views/admin/settings.vue":
/*!***********************************************!*\
  !*** ./resources/js/views/admin/settings.vue ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _settings_vue_vue_type_template_id_98a5ffbc__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./settings.vue?vue&type=template&id=98a5ffbc */ "./resources/js/views/admin/settings.vue?vue&type=template&id=98a5ffbc");
/* harmony import */ var _settings_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./settings.vue?vue&type=script&setup=true&lang=js */ "./resources/js/views/admin/settings.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_settings_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_settings_vue_vue_type_template_id_98a5ffbc__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/views/admin/settings.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ }),

/***/ "./resources/js/views/admin/settings.vue?vue&type=script&setup=true&lang=js":
/*!**********************************************************************************!*\
  !*** ./resources/js/views/admin/settings.vue?vue&type=script&setup=true&lang=js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_settings_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_settings_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./settings.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/settings.vue?vue&type=script&setup=true&lang=js");
 

/***/ }),

/***/ "./resources/js/views/admin/settings.vue?vue&type=template&id=98a5ffbc":
/*!*****************************************************************************!*\
  !*** ./resources/js/views/admin/settings.vue?vue&type=template&id=98a5ffbc ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_settings_vue_vue_type_template_id_98a5ffbc__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_settings_vue_vue_type_template_id_98a5ffbc__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./settings.vue?vue&type=template&id=98a5ffbc */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/settings.vue?vue&type=template&id=98a5ffbc");


/***/ })

}]);