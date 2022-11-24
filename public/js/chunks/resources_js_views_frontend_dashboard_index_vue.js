"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_views_frontend_dashboard_index_vue"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/index.vue?vue&type=script&setup=true&lang=js":
/*!************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/index.vue?vue&type=script&setup=true&lang=js ***!
  \************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm-bundler.js");
/* harmony import */ var _lib_utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/lib/utils */ "./resources/js/src/lib/utils.js");
/* harmony import */ var _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/axios/request/user/auth */ "./resources/js/src/axios/request/user/auth.js");




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'index',
  setup: function setup(__props, _ref) {
    var expose = _ref.expose;
    expose();
    var store = (0,vuex__WEBPACK_IMPORTED_MODULE_3__.useStore)();
    var installed = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(true);
    var username = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var active_followers = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('-'),
      expired_followers = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('-'),
      following = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('-');
    var chrome_store = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var subscription = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(null),
      follow_limit = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('-');
    var today_followed = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(0),
      hit_daily_limit = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false);
    var follow_tool = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(true);
    var follow_active_subs = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(true),
      follow_expired_subs = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(true),
      follow_priority = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('expired');
    var daily_max_follow = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var scan_tool = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(true),
      scan_interval = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(172800000),
      scan_intervals = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)({
        172800000: '2 days'
      });
    var scanned_at = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('-');
    var subs = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)([]);
    var error_bag = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(initErrors());
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {
      var me = store.getters['user'];
      if (me) {
        username.value = me.username;
        subscription.value = me.subscription;
      }
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_2__["default"].dashboard().then(function (_ref2) {
        var data = _ref2.data;
        username.value = data.username;
        active_followers.value = data.active_followers;
        expired_followers.value = data.expired_followers;
        following.value = data.following;
        chrome_store.value = data.chrome_store;
        subscription.value = data.subscription;
        follow_tool.value = data.follow_tool;
        follow_active_subs.value = data.follow_active_subs;
        follow_expired_subs.value = data.follow_expired_subs;
        follow_priority.value = data.follow_priority;
        daily_max_follow.value = data.daily_max_follow;
        scan_tool.value = data.scan_tool;
        scan_interval.value = data.scan_interval;
        scan_intervals.value = data.scan_intervals;
        scanned_at.value = data.scanned_at;
        today_followed.value = data.followed_active + data.followed_expired;
        hit_daily_limit.value = daily_max_follow.value && daily_max_follow.value <= today_followed.value;
        var free_follow_limit = data.free_follow_limit;
        var total_followed = data.total_followed;
        follow_limit.value = "".concat(total_followed, "/").concat(subscription.value && subscription.value.follow_limit || free_follow_limit, " Limit");
      });
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_2__["default"].subs().then(function (_ref3) {
        var data = _ref3.data;
        subs.value = data.subs.data;
      });
    });
    function initErrors() {
      return {
        follow_priority: '',
        daily_max_follow: '',
        scan_interval: ''
      };
    }
    var validateDailyMaxFollow = function validateDailyMaxFollow() {
      if (daily_max_follow.value < 0) {
        error_bag.value.daily_max_follow = 'This value cannot be negative';
      } else if (daily_max_follow.value === 0) {
        error_bag.value.daily_max_follow = 'You cannot follow any subs. If you want to stop follow, please switch off follow tool instead of.';
      } else {
        error_bag.value.daily_max_follow = '';
      }
    };
    var saveChange = function saveChange() {
      var payload = {
        follow_tool: follow_tool.value,
        follow_active_subs: follow_active_subs.value,
        follow_expired_subs: follow_expired_subs.value,
        follow_priority: follow_priority.value,
        daily_max_follow: daily_max_follow.value,
        scan_tool: scan_tool.value,
        scan_interval: scan_interval.value
      };
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_2__["default"].saveProfile(payload)["catch"](function (_ref4) {
        var response = _ref4.response;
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
    var __returned__ = {
      store: store,
      installed: installed,
      username: username,
      active_followers: active_followers,
      expired_followers: expired_followers,
      following: following,
      chrome_store: chrome_store,
      subscription: subscription,
      follow_limit: follow_limit,
      today_followed: today_followed,
      hit_daily_limit: hit_daily_limit,
      follow_tool: follow_tool,
      follow_active_subs: follow_active_subs,
      follow_expired_subs: follow_expired_subs,
      follow_priority: follow_priority,
      daily_max_follow: daily_max_follow,
      scan_tool: scan_tool,
      scan_interval: scan_interval,
      scan_intervals: scan_intervals,
      scanned_at: scanned_at,
      subs: subs,
      error_bag: error_bag,
      initErrors: initErrors,
      validateDailyMaxFollow: validateDailyMaxFollow,
      saveChange: saveChange,
      ref: vue__WEBPACK_IMPORTED_MODULE_0__.ref,
      onMounted: vue__WEBPACK_IMPORTED_MODULE_0__.onMounted,
      get useStore() {
        return vuex__WEBPACK_IMPORTED_MODULE_3__.useStore;
      },
      get formattedNumber() {
        return _lib_utils__WEBPACK_IMPORTED_MODULE_1__.formattedNumber;
      },
      get getUTCDate() {
        return _lib_utils__WEBPACK_IMPORTED_MODULE_1__.getUTCDate;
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/index.vue?vue&type=template&id=a8c7b6ce":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/index.vue?vue&type=template&id=a8c7b6ce ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

var _hoisted_1 = {
  "class": "d-flex align-items-center mb-4"
};
var _hoisted_2 = {
  "class": "user-avatar"
};
var _hoisted_3 = {
  "class": "ms-2"
};
var _hoisted_4 = {
  "class": "text-muted small mb-0"
};
var _hoisted_5 = {
  "class": "ms-3"
};
var _hoisted_6 = {
  "class": "ms-3"
};
var _hoisted_7 = {
  key: 0
};
var _hoisted_8 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, " Please install the chrome extension and follow the onscreen instructions to start following users. ", -1 /* HOISTED */);
var _hoisted_9 = ["href"];
var _hoisted_10 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("If you have any question, please "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
  href: "javascript:void(0)",
  "class": "text-primary"
}, "contact us")], -1 /* HOISTED */);
var _hoisted_11 = {
  key: 1
};
var _hoisted_12 = {
  key: 0
};
var _hoisted_13 = {
  "class": "fw-bold text-danger"
};
var _hoisted_14 = {
  "class": "btn btn-primary"
};
var _hoisted_15 = {
  "class": "fw-bold"
};
var _hoisted_16 = {
  key: 0
};
var _hoisted_17 = {
  "class": "mb-4"
};
var _hoisted_18 = {
  "class": "follow-tool-switch mb-2"
};
var _hoisted_19 = {
  "class": "form-switch ms-2"
};
var _hoisted_20 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
  "class": "text-muted small"
}, "The tool can only follow fans when chrome is open", -1 /* HOISTED */);
var _hoisted_21 = {
  "class": "d-md-flex mb-4 mb-md-2"
};
var _hoisted_22 = {
  "class": "d-flex align-items-center mb-2"
};
var _hoisted_23 = {
  "class": "form-switch ms-2"
};
var _hoisted_24 = {
  "class": "d-flex align-items-center ms-0 ms-md-3 mb-2"
};
var _hoisted_25 = {
  "class": "form-switch ms-2"
};
var _hoisted_26 = {
  "class": "ms-0 ms-md-3 mb-2"
};
var _hoisted_27 = {
  "class": "d-flex align-items-center"
};
var _hoisted_28 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: "expired"
}, "Expired", -1 /* HOISTED */);
var _hoisted_29 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: "active"
}, "Active", -1 /* HOISTED */);
var _hoisted_30 = [_hoisted_28, _hoisted_29];
var _hoisted_31 = {
  "class": "d-block text-danger small"
};
var _hoisted_32 = {
  "class": "mb-4"
};
var _hoisted_33 = {
  "class": "mb-2"
};
var _hoisted_34 = {
  "class": "d-block text-danger small"
};
var _hoisted_35 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
  "class": "text-muted small"
}, " Leave empty(-) to follow the maximum amount of fans until you hit daily onlyfans limit ", -1 /* HOISTED */);
var _hoisted_36 = {
  "class": "d-md-flex"
};
var _hoisted_37 = {
  "class": "d-flex align-items-center mb-2"
};
var _hoisted_38 = {
  "class": "form-switch ms-2"
};
var _hoisted_39 = {
  "class": "ms-0 ms-md-3 mb-2"
};
var _hoisted_40 = {
  "class": "d-flex align-items-center"
};
var _hoisted_41 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
  "class": "fw-bold"
}, "Every:", -1 /* HOISTED */);
var _hoisted_42 = ["value"];
var _hoisted_43 = {
  "class": "d-flex text-danger small"
};
var _hoisted_44 = {
  "class": "text-muted small"
};
var _hoisted_45 = {
  "class": "table-responsive"
};
var _hoisted_46 = {
  "class": "table table-hover"
};
var _hoisted_47 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tr", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Name"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Sub Status"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Sign Up"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Canceled"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Total Duration"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Money Spent"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Last Seen"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, "Action")], -1 /* HOISTED */);
var _hoisted_48 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
  "class": "custom-control"
})], -1 /* HOISTED */);
var _hoisted_49 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("select", {
  "class": "custom-control"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: ""
}), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: "active"
}, "Active"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: "expired"
}, "Expired")])], -1 /* HOISTED */);
var _hoisted_50 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
  "class": "custom-control"
})], -1 /* HOISTED */);
var _hoisted_51 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
  "class": "custom-control"
})], -1 /* HOISTED */);
var _hoisted_52 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
  "class": "custom-control"
})], -1 /* HOISTED */);
var _hoisted_53 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
  "class": "custom-control"
})], -1 /* HOISTED */);
var _hoisted_54 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
  "class": "custom-control"
})], -1 /* HOISTED */);
var _hoisted_55 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("select", {
  "class": "custom-control"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: ""
}), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: "followed"
}, "Followed"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: "skipped"
}, "Skipped"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("option", {
  value: "pending"
}, "Pending")])], -1 /* HOISTED */);
var _hoisted_56 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, null, -1 /* HOISTED */);
var _hoisted_57 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Name"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("br"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
  "class": "text-muted small"
}, "@username")], -1 /* HOISTED */);
var _hoisted_58 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, "Active", -1 /* HOISTED */);
var _hoisted_59 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, " 2nd Dec, 2021 ", -1 /* HOISTED */);
var _hoisted_60 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "text-center"
}, "-")], -1 /* HOISTED */);
var _hoisted_61 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, " 9 months ", -1 /* HOISTED */);
var _hoisted_62 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, " $120 ", -1 /* HOISTED */);
var _hoisted_63 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, " 11st Nov, 2022 ", -1 /* HOISTED */);
var _hoisted_64 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("td", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
  "class": "info success"
}, " Followed ")], -1 /* HOISTED */);
var _hoisted_65 = [_hoisted_56, _hoisted_57, _hoisted_58, _hoisted_59, _hoisted_60, _hoisted_61, _hoisted_62, _hoisted_63, _hoisted_64];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _component_font_awesome_icon = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("font-awesome-icon");
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
    icon: "far fa-circle-user"
  })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_3, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.username && $setup.username + "'s" || '') + " Dashboard", 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, "Active Followers: " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formattedNumber($setup.active_followers)), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_5, "Expired Followers: " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formattedNumber($setup.expired_followers)), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_6, "Following: " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formattedNumber($setup.following)), 1 /* TEXT */)])])]), !$setup.installed ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_7, [_hoisted_8, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, [$setup.chrome_store ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("a", {
    key: 0,
    href: $setup.chrome_store,
    "class": "btn btn-primary"
  }, "INSTALL EXTENSION", 8 /* PROPS */, _hoisted_9)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]), _hoisted_10])) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_11, [!$setup.subscription || $setup.subscription.follow_limit ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_12, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("Fans followed: "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_13, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.follow_limit), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", _hoisted_14, "UPGRADE " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(!$setup.subscription && 'TO UNLIMITED FOLLOWS' || 'PLAN'), 1 /* TEXT */)])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Fans followed today: "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_15, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)((0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.today_followed) + ". ", 1 /* TEXT */), $setup.hit_daily_limit ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_16, "Hit Daily Limit")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_17, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_18, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Follow tool: "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_19, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "checkbox",
    "class": "form-check-input",
    "onUpdate:modelValue": _cache[0] || (_cache[0] = function ($event) {
      return $setup.follow_tool = $event;
    }),
    onChange: $setup.saveChange
  }, null, 544 /* HYDRATE_EVENTS, NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelCheckbox, $setup.follow_tool]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["fw-bold ms-2", {
      'text-danger': !$setup.follow_tool
    }])
  }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.follow_tool && 'Active' || 'Inactive'), 3 /* TEXT, CLASS */)]), _hoisted_20]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_21, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_22, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Follow Active Subs: "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["fw-bold ms-2", {
      'text-danger': !$setup.follow_active_subs
    }])
  }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.follow_active_subs && 'On' || 'Off'), 3 /* TEXT, CLASS */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_23, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "checkbox",
    "class": "form-check-input",
    "onUpdate:modelValue": _cache[1] || (_cache[1] = function ($event) {
      return $setup.follow_active_subs = $event;
    }),
    onChange: $setup.saveChange
  }, null, 544 /* HYDRATE_EVENTS, NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelCheckbox, $setup.follow_active_subs]])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_24, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Follow Expired Subs: "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["fw-bold ms-2", {
      'text-danger': !$setup.follow_expired_subs
    }])
  }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.follow_expired_subs && 'On' || 'Off'), 3 /* TEXT, CLASS */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_25, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "checkbox",
    "class": "form-check-input",
    "onUpdate:modelValue": _cache[2] || (_cache[2] = function ($event) {
      return $setup.follow_expired_subs = $event;
    }),
    onChange: $setup.saveChange
  }, null, 544 /* HYDRATE_EVENTS, NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelCheckbox, $setup.follow_expired_subs]])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_26, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_27, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Give Priority to: "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("select", {
    "class": "custom-control py-1 ms-2",
    style: {
      "width": "100px"
    },
    "onUpdate:modelValue": _cache[3] || (_cache[3] = function ($event) {
      return $setup.follow_priority = $event;
    }),
    onChange: _cache[4] || (_cache[4] = function ($event) {
      return $setup.saveChange(), $setup.error_bag.follow_priority = '';
    })
  }, _hoisted_30, 544 /* HYDRATE_EVENTS, NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelSelect, $setup.follow_priority]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_31, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.follow_priority), 1 /* TEXT */)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_32, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_33, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Maximum fans to follow a day "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "number",
    "class": "custom-control py-1 ms-0 ms-md-2",
    min: "0",
    placeholder: "-",
    style: {
      "width": "100px"
    },
    "onUpdate:modelValue": _cache[5] || (_cache[5] = function ($event) {
      return $setup.daily_max_follow = $event;
    }),
    onChange: $setup.saveChange,
    onInput: $setup.validateDailyMaxFollow
  }, null, 544 /* HYDRATE_EVENTS, NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.daily_max_follow]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_34, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.daily_max_follow), 1 /* TEXT */)]), _hoisted_35]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_36, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_37, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Scan for new subs to follow: "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["fw-bold ms-2", {
      'text-danger': !$setup.scan_tool
    }])
  }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.scan_tool ? 'On' : 'Off'), 3 /* TEXT, CLASS */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_38, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "checkbox",
    "class": "form-check-input",
    "onUpdate:modelValue": _cache[6] || (_cache[6] = function ($event) {
      return $setup.scan_tool = $event;
    }),
    onChange: $setup.saveChange
  }, null, 544 /* HYDRATE_EVENTS, NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelCheckbox, $setup.scan_tool]])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_39, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_40, [_hoisted_41, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("select", {
    "class": "custom-control py-1 ms-2",
    style: {
      "width": "100px"
    },
    "onUpdate:modelValue": _cache[7] || (_cache[7] = function ($event) {
      return $setup.scan_interval = $event;
    }),
    onChange: _cache[8] || (_cache[8] = function ($event) {
      return $setup.saveChange(), $setup.error_bag.scan_interval = '';
    })
  }, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.scan_intervals, function (value, key) {
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("option", {
      key: key,
      value: key
    }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(value), 9 /* TEXT, PROPS */, _hoisted_42);
  }), 128 /* KEYED_FRAGMENT */))], 544 /* HYDRATE_EVENTS, NEED_PATCH */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelSelect, $setup.scan_interval]])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_43, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.scan_interval), 1 /* TEXT */)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_44, " Last follower scan: " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.getUTCDate($setup.scanned_at)), 1 /* TEXT */)])])), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_45, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("table", _hoisted_46, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("thead", null, [_hoisted_47, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tr", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("th", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
    icon: "search"
  })]), _hoisted_48, _hoisted_49, _hoisted_50, _hoisted_51, _hoisted_52, _hoisted_53, _hoisted_54, _hoisted_55])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("tbody", null, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.subs, function (sub, index) {
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("tr", {
      key: index
    }, _hoisted_65);
  }), 128 /* KEYED_FRAGMENT */))])])])], 64 /* STABLE_FRAGMENT */);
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

/***/ "./resources/js/views/frontend/dashboard/index.vue":
/*!*********************************************************!*\
  !*** ./resources/js/views/frontend/dashboard/index.vue ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _index_vue_vue_type_template_id_a8c7b6ce__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.vue?vue&type=template&id=a8c7b6ce */ "./resources/js/views/frontend/dashboard/index.vue?vue&type=template&id=a8c7b6ce");
/* harmony import */ var _index_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./index.vue?vue&type=script&setup=true&lang=js */ "./resources/js/views/frontend/dashboard/index.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_index_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_index_vue_vue_type_template_id_a8c7b6ce__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/views/frontend/dashboard/index.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ }),

/***/ "./resources/js/views/frontend/dashboard/index.vue?vue&type=script&setup=true&lang=js":
/*!********************************************************************************************!*\
  !*** ./resources/js/views/frontend/dashboard/index.vue?vue&type=script&setup=true&lang=js ***!
  \********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_index_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_index_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./index.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/index.vue?vue&type=script&setup=true&lang=js");
 

/***/ }),

/***/ "./resources/js/views/frontend/dashboard/index.vue?vue&type=template&id=a8c7b6ce":
/*!***************************************************************************************!*\
  !*** ./resources/js/views/frontend/dashboard/index.vue?vue&type=template&id=a8c7b6ce ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_index_vue_vue_type_template_id_a8c7b6ce__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_index_vue_vue_type_template_id_a8c7b6ce__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./index.vue?vue&type=template&id=a8c7b6ce */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/index.vue?vue&type=template&id=a8c7b6ce");


/***/ })

}]);