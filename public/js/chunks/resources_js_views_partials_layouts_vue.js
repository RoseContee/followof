"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_views_partials_layouts_vue"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/layouts.vue?vue&type=script&setup=true&lang=js":
/*!****************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/layouts.vue?vue&type=script&setup=true&lang=js ***!
  \****************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _menu__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./menu */ "./resources/js/views/partials/menu/index.vue");
/* harmony import */ var _menu_admin__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/menu/admin */ "./resources/js/src/menu/admin.js");
/* harmony import */ var _menu_frontend__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/menu/frontend */ "./resources/js/src/menu/frontend.js");
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm-bundler.js");
/* harmony import */ var vue_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! vue-router */ "./node_modules/vue-router/dist/vue-router.mjs");
/* harmony import */ var vue3_cookies__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vue3-cookies */ "./node_modules/vue3-cookies/dist/index.js");







/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'layouts',
  setup: function setup(__props, _ref) {
    var expose = _ref.expose;
    expose();
    var store = (0,vuex__WEBPACK_IMPORTED_MODULE_5__.useStore)();
    var route = (0,vue_router__WEBPACK_IMPORTED_MODULE_6__.useRoute)();
    var _useCookies = (0,vue3_cookies__WEBPACK_IMPORTED_MODULE_4__.useCookies)(),
      cookies = _useCookies.cookies;
    var announcement = (0,vue__WEBPACK_IMPORTED_MODULE_3__.computed)(function () {
      var announcement = store.getters.setting('announcement');
      if (announcement) closed_announcement.value = cookies.get('announcement') == announcement.id;
      return announcement;
    });
    var closed_announcement = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(false);
    var toggleSidebar = (0,vue__WEBPACK_IMPORTED_MODULE_3__.ref)(false);
    var menuItems = route.meta.guard === 'auth:user' ? _menu_frontend__WEBPACK_IMPORTED_MODULE_2__["default"] : _menu_admin__WEBPACK_IMPORTED_MODULE_1__["default"];
    var closeAnnouncement = function closeAnnouncement() {
      closed_announcement.value = true;
      cookies.set('announcement', announcement.value.id);
    };
    var __returned__ = {
      store: store,
      route: route,
      cookies: cookies,
      announcement: announcement,
      closed_announcement: closed_announcement,
      toggleSidebar: toggleSidebar,
      menuItems: menuItems,
      closeAnnouncement: closeAnnouncement,
      get MenuArea() {
        return _menu__WEBPACK_IMPORTED_MODULE_0__["default"];
      },
      get adminMenuItems() {
        return _menu_admin__WEBPACK_IMPORTED_MODULE_1__["default"];
      },
      get frontendMenuItems() {
        return _menu_frontend__WEBPACK_IMPORTED_MODULE_2__["default"];
      },
      ref: vue__WEBPACK_IMPORTED_MODULE_3__.ref,
      computed: vue__WEBPACK_IMPORTED_MODULE_3__.computed,
      onMounted: vue__WEBPACK_IMPORTED_MODULE_3__.onMounted,
      get useStore() {
        return vuex__WEBPACK_IMPORTED_MODULE_5__.useStore;
      },
      get useRoute() {
        return vue_router__WEBPACK_IMPORTED_MODULE_6__.useRoute;
      },
      get useCookies() {
        return vue3_cookies__WEBPACK_IMPORTED_MODULE_4__.useCookies;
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/menu/index.vue?vue&type=script&setup=true&lang=js":
/*!*******************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/menu/index.vue?vue&type=script&setup=true&lang=js ***!
  \*******************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _assets_images_logo_logo_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @assets/images/logo/logo.png */ "./resources/assets/images/logo/logo.png");
/* harmony import */ var _item__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./item */ "./resources/js/views/partials/menu/item.vue");
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var vue_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! vue-router */ "./node_modules/vue-router/dist/vue-router.mjs");
/* harmony import */ var _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/axios/request/admin/auth */ "./resources/js/src/axios/request/admin/auth.js");
/* harmony import */ var _lib_helpers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/lib/helpers */ "./resources/js/src/lib/helpers.js");






/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'index',
  props: {
    toggleSidebar: Boolean,
    menuItems: Array
  },
  setup: function setup(__props, _ref) {
    var expose = _ref.expose;
    expose();
    var props = __props;
    var route = (0,vue_router__WEBPACK_IMPORTED_MODULE_5__.useRoute)();
    var _toRefs = (0,vue__WEBPACK_IMPORTED_MODULE_2__.toRefs)(props),
      toggleSidebar = _toRefs.toggleSidebar,
      menuItems = _toRefs.menuItems;
    var usage = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(0),
      total = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(0),
      percent = (0,vue__WEBPACK_IMPORTED_MODULE_2__.ref)(0);
    (0,vue__WEBPACK_IMPORTED_MODULE_2__.onBeforeMount)(function () {
      if (route.meta.guard === 'auth:admin') {
        _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_3__["default"].usage().then(function (_ref2) {
          var data = _ref2.data;
          usage.value = data.usage;
          total.value = data.total;
          percent.value = data.percent;
        });
      }
    });
    var __returned__ = {
      route: route,
      props: props,
      toggleSidebar: toggleSidebar,
      menuItems: menuItems,
      usage: usage,
      total: total,
      percent: percent,
      get Logo() {
        return _assets_images_logo_logo_png__WEBPACK_IMPORTED_MODULE_0__["default"];
      },
      get MenuItem() {
        return _item__WEBPACK_IMPORTED_MODULE_1__["default"];
      },
      ref: vue__WEBPACK_IMPORTED_MODULE_2__.ref,
      toRefs: vue__WEBPACK_IMPORTED_MODULE_2__.toRefs,
      onBeforeMount: vue__WEBPACK_IMPORTED_MODULE_2__.onBeforeMount,
      get useRoute() {
        return vue_router__WEBPACK_IMPORTED_MODULE_5__.useRoute;
      },
      get request() {
        return _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_3__["default"];
      },
      get asset() {
        return _lib_helpers__WEBPACK_IMPORTED_MODULE_4__.asset;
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/menu/item.vue?vue&type=script&setup=true&lang=js":
/*!******************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/menu/item.vue?vue&type=script&setup=true&lang=js ***!
  \******************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var vue_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vue-router */ "./node_modules/vue-router/dist/vue-router.mjs");
/* harmony import */ var _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/axios/request/admin/auth */ "./resources/js/src/axios/request/admin/auth.js");



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'item',
  props: {
    menu: Object
  },
  setup: function setup(__props, _ref) {
    var expose = _ref.expose;
    expose();
    var props = __props;
    var route = (0,vue_router__WEBPACK_IMPORTED_MODULE_2__.useRoute)();
    var _toRefs = (0,vue__WEBPACK_IMPORTED_MODULE_0__.toRefs)(props),
      menu = _toRefs.menu;
    var number = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(0);
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.onBeforeMount)(function () {
      if (menu.value.name === 'admin.feedbacks') {
        _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_1__["default"].unReadFeedback().then(function (_ref2) {
          var data = _ref2.data;
          number.value = data.number;
        });
      }
    });
    var __returned__ = {
      props: props,
      route: route,
      menu: menu,
      number: number,
      ref: vue__WEBPACK_IMPORTED_MODULE_0__.ref,
      toRefs: vue__WEBPACK_IMPORTED_MODULE_0__.toRefs,
      onBeforeMount: vue__WEBPACK_IMPORTED_MODULE_0__.onBeforeMount,
      get useRoute() {
        return vue_router__WEBPACK_IMPORTED_MODULE_2__.useRoute;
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/layouts.vue?vue&type=template&id=19c80f8b":
/*!*********************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/layouts.vue?vue&type=template&id=19c80f8b ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

var _hoisted_1 = {
  "class": "wrapper"
};
var _hoisted_2 = {
  "class": "main-content"
};
var _hoisted_3 = {
  key: 0,
  "class": "bg-success p-3"
};
var _hoisted_4 = {
  key: 1,
  href: "javascript:void(0)",
  "class": "fw-bold text-dark",
  "data-bs-toggle": "modal",
  "data-bs-target": "#announcementModal"
};
var _hoisted_5 = {
  "class": "navbar"
};
var _hoisted_6 = {
  "class": "container-fluid"
};
var _hoisted_7 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("i", {
  "class": "hamburger align-self-center"
}, null, -1 /* HOISTED */);
var _hoisted_8 = [_hoisted_7];
var _hoisted_9 = {
  "class": "content"
};
var _hoisted_10 = {
  id: "announcementModal",
  "class": "modal fade"
};
var _hoisted_11 = {
  "class": "modal-dialog modal-dialog-centered"
};
var _hoisted_12 = {
  key: 0,
  "class": "modal-content"
};
var _hoisted_13 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "modal-header"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", {
  "class": "modal-title fw-normal"
}, "Announcement!")], -1 /* HOISTED */);
var _hoisted_14 = {
  "class": "modal-body"
};
var _hoisted_15 = {
  "class": "white-space-pre-line mb-0"
};
var _hoisted_16 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "modal-footer text-end"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn btn-light",
  "data-bs-dismiss": "modal"
}, "OK")], -1 /* HOISTED */);

function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _component_router_view = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("router-view");
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["MenuArea"], {
    "toggle-sidebar": $setup.toggleSidebar,
    "menu-items": $setup.menuItems
  }, null, 8 /* PROPS */, ["toggle-sidebar", "menu-items"]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_2, [$setup.announcement && !$setup.closed_announcement ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_3, [$setup.announcement.allow_close ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("button", {
    key: 0,
    "class": "btn-close float-end",
    onClick: $setup.closeAnnouncement
  })) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.announcement.title) + " ", 1 /* TEXT */), $setup.announcement.description ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("a", _hoisted_4, " Read More ")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("nav", _hoisted_5, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_6, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    "class": "sidebar-toggle",
    onClick: _cache[0] || (_cache[0] = function ($event) {
      return $setup.toggleSidebar = !$setup.toggleSidebar;
    })
  }, _hoisted_8)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("main", _hoisted_9, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_router_view)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_10, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_11, [($setup.announcement || {}).description ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_12, [_hoisted_13, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_14, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_15, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.announcement.description), 1 /* TEXT */)]), _hoisted_16])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])])]);
}

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/menu/index.vue?vue&type=template&id=53bb5ae0":
/*!************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/menu/index.vue?vue&type=template&id=53bb5ae0 ***!
  \************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

var _hoisted_1 = {
  "class": "sidebar-content"
};
var _hoisted_2 = {
  href: "javascript:void(0)",
  "class": "d-block navbar-brand fs-3 p-4"
};
var _hoisted_3 = ["src"];
var _hoisted_4 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("b", {
  "class": "ms-2"
}, "Follow", -1 /* HOISTED */);
var _hoisted_5 = {
  "class": "navbar"
};
var _hoisted_6 = {
  "class": "navbar-nav"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("aside", {
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["sidebar", {
      'collapsed': $setup.toggleSidebar
    }])
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
    src: $setup.asset($setup.Logo),
    alt: "Logo",
    style: {
      "width": "60px"
    },
    "class": "rounded-pill"
  }, null, 8 /* PROPS */, _hoisted_3), _hoisted_4, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("OF ")]), $setup.route.meta.guard === 'auth:admin' ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("p", {
    key: 0,
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["text-center small mb-0", {
      'text-muted': $setup.percent <= 85,
      'text-danger': $setup.percent > 85
    }])
  }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.usage) + "GB / " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.total) + "GB (" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.percent) + "%) ", 3 /* TEXT, CLASS */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("nav", _hoisted_5, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_6, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.menuItems, function (menu, index) {
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)($setup["MenuItem"], {
      key: index,
      menu: menu
    }, null, 8 /* PROPS */, ["menu"]);
  }), 128 /* KEYED_FRAGMENT */))])])])], 2 /* CLASS */);
}

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/menu/item.vue?vue&type=template&id=8c20c176":
/*!***********************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/menu/item.vue?vue&type=template&id=8c20c176 ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

var _hoisted_1 = {
  "class": "nav-item"
};
var _hoisted_2 = {
  key: 1,
  "class": "badge bg-info"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _component_font_awesome_icon = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("font-awesome-icon");
  var _component_router_link = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("router-link");
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("li", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_router_link, {
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["nav-link", {
      'active': [$setup.route.name, $setup.route.meta.parent].includes($setup.menu.name),
      'justify-content-between': $setup.menu.name === 'admin.feedbacks'
    }]),
    to: {
      name: $setup.menu.name
    }
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function () {
      return [$setup.menu.icon ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(_component_font_awesome_icon, {
        key: 0,
        "class": "nav-icon me-3",
        icon: $setup.menu.icon
      }, null, 8 /* PROPS */, ["icon"])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.menu.text) + " ", 1 /* TEXT */), $setup.menu.name === 'admin.feedbacks' && $setup.number ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_2, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.number), 1 /* TEXT */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)];
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["class", "to"])]);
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

/***/ "./resources/js/src/menu/admin.js":
/*!****************************************!*\
  !*** ./resources/js/src/menu/admin.js ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  url: "/admin/users",
  name: "admin.users",
  text: 'Users'
}, {
  path: '/admin/subs',
  name: 'admin.subs',
  text: 'Subs'
}, {
  path: '/admin/faqs',
  name: 'admin.faqs',
  text: 'FAQ'
}, {
  path: '/admin/feedbacks',
  name: 'admin.feedbacks',
  text: 'Feedbacks'
}, {
  path: '/admin/offers',
  name: 'admin.offers',
  text: 'Offers'
}, {
  path: '/admin/withdrawals',
  name: 'admin.withdrawals',
  text: 'Withdrawals'
}, {
  path: '/admin/announcements',
  name: 'admin.announcements',
  text: 'Announcements'
}, {
  path: '/admin/settings',
  name: 'admin.settings',
  text: 'Settings'
}, {
  path: '/admin/logout',
  name: 'admin.logout',
  text: 'Logout'
}]);

/***/ }),

/***/ "./resources/js/src/menu/frontend.js":
/*!*******************************************!*\
  !*** ./resources/js/src/menu/frontend.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  url: '/dashboard',
  name: 'dashboard',
  icon: 'house-user',
  text: 'Dashboard'
}, {
  url: '/faq',
  name: 'faq',
  icon: 'circle-question',
  text: 'Tips and FAQ'
}, {
  url: '/settings',
  name: 'settings',
  icon: 'gear',
  text: 'Settings'
}, {
  url: '/referral',
  name: 'referral',
  icon: 'sack-dollar',
  text: 'Referral'
}, {
  url: '/feedback',
  name: 'feedback',
  icon: 'comment',
  text: 'Feedback'
}, {
  url: '/logout',
  name: 'logout',
  icon: 'right-from-bracket',
  text: 'Logout'
}]);

/***/ }),

/***/ "./resources/assets/images/logo/logo.png":
/*!***********************************************!*\
  !*** ./resources/assets/images/logo/logo.png ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("/images/logo.png?c655f60f6255c46dec17d1c07761efaa");

/***/ }),

/***/ "./resources/js/views/partials/layouts.vue":
/*!*************************************************!*\
  !*** ./resources/js/views/partials/layouts.vue ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _layouts_vue_vue_type_template_id_19c80f8b__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./layouts.vue?vue&type=template&id=19c80f8b */ "./resources/js/views/partials/layouts.vue?vue&type=template&id=19c80f8b");
/* harmony import */ var _layouts_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./layouts.vue?vue&type=script&setup=true&lang=js */ "./resources/js/views/partials/layouts.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_layouts_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_layouts_vue_vue_type_template_id_19c80f8b__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/views/partials/layouts.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ }),

/***/ "./resources/js/views/partials/menu/index.vue":
/*!****************************************************!*\
  !*** ./resources/js/views/partials/menu/index.vue ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _index_vue_vue_type_template_id_53bb5ae0__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.vue?vue&type=template&id=53bb5ae0 */ "./resources/js/views/partials/menu/index.vue?vue&type=template&id=53bb5ae0");
/* harmony import */ var _index_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./index.vue?vue&type=script&setup=true&lang=js */ "./resources/js/views/partials/menu/index.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_index_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_index_vue_vue_type_template_id_53bb5ae0__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/views/partials/menu/index.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ }),

/***/ "./resources/js/views/partials/menu/item.vue":
/*!***************************************************!*\
  !*** ./resources/js/views/partials/menu/item.vue ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _item_vue_vue_type_template_id_8c20c176__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./item.vue?vue&type=template&id=8c20c176 */ "./resources/js/views/partials/menu/item.vue?vue&type=template&id=8c20c176");
/* harmony import */ var _item_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./item.vue?vue&type=script&setup=true&lang=js */ "./resources/js/views/partials/menu/item.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_item_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_item_vue_vue_type_template_id_8c20c176__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/views/partials/menu/item.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ }),

/***/ "./resources/js/views/partials/layouts.vue?vue&type=script&setup=true&lang=js":
/*!************************************************************************************!*\
  !*** ./resources/js/views/partials/layouts.vue?vue&type=script&setup=true&lang=js ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_layouts_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_layouts_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./layouts.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/layouts.vue?vue&type=script&setup=true&lang=js");
 

/***/ }),

/***/ "./resources/js/views/partials/menu/index.vue?vue&type=script&setup=true&lang=js":
/*!***************************************************************************************!*\
  !*** ./resources/js/views/partials/menu/index.vue?vue&type=script&setup=true&lang=js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_index_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_index_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./index.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/menu/index.vue?vue&type=script&setup=true&lang=js");
 

/***/ }),

/***/ "./resources/js/views/partials/menu/item.vue?vue&type=script&setup=true&lang=js":
/*!**************************************************************************************!*\
  !*** ./resources/js/views/partials/menu/item.vue?vue&type=script&setup=true&lang=js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_item_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_item_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./item.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/menu/item.vue?vue&type=script&setup=true&lang=js");
 

/***/ }),

/***/ "./resources/js/views/partials/layouts.vue?vue&type=template&id=19c80f8b":
/*!*******************************************************************************!*\
  !*** ./resources/js/views/partials/layouts.vue?vue&type=template&id=19c80f8b ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_layouts_vue_vue_type_template_id_19c80f8b__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_layouts_vue_vue_type_template_id_19c80f8b__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./layouts.vue?vue&type=template&id=19c80f8b */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/layouts.vue?vue&type=template&id=19c80f8b");


/***/ }),

/***/ "./resources/js/views/partials/menu/index.vue?vue&type=template&id=53bb5ae0":
/*!**********************************************************************************!*\
  !*** ./resources/js/views/partials/menu/index.vue?vue&type=template&id=53bb5ae0 ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_index_vue_vue_type_template_id_53bb5ae0__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_index_vue_vue_type_template_id_53bb5ae0__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./index.vue?vue&type=template&id=53bb5ae0 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/menu/index.vue?vue&type=template&id=53bb5ae0");


/***/ }),

/***/ "./resources/js/views/partials/menu/item.vue?vue&type=template&id=8c20c176":
/*!*********************************************************************************!*\
  !*** ./resources/js/views/partials/menu/item.vue?vue&type=template&id=8c20c176 ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_item_vue_vue_type_template_id_8c20c176__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_item_vue_vue_type_template_id_8c20c176__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./item.vue?vue&type=template&id=8c20c176 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/menu/item.vue?vue&type=template&id=8c20c176");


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