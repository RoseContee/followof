"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_views_frontend_dashboard_upgrade_vue"],{

/***/ "./node_modules/@stripe/stripe-js/dist/stripe.esm.js":
/*!***********************************************************!*\
  !*** ./node_modules/@stripe/stripe-js/dist/stripe.esm.js ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "loadStripe": () => (/* binding */ loadStripe)
/* harmony export */ });
var V3_URL = 'https://js.stripe.com/v3';
var V3_URL_REGEX = /^https:\/\/js\.stripe\.com\/v3\/?(\?.*)?$/;
var EXISTING_SCRIPT_MESSAGE = 'loadStripe.setLoadParameters was called but an existing Stripe.js script already exists in the document; existing script parameters will be used';
var findScript = function findScript() {
  var scripts = document.querySelectorAll("script[src^=\"".concat(V3_URL, "\"]"));

  for (var i = 0; i < scripts.length; i++) {
    var script = scripts[i];

    if (!V3_URL_REGEX.test(script.src)) {
      continue;
    }

    return script;
  }

  return null;
};

var injectScript = function injectScript(params) {
  var queryString = params && !params.advancedFraudSignals ? '?advancedFraudSignals=false' : '';
  var script = document.createElement('script');
  script.src = "".concat(V3_URL).concat(queryString);
  var headOrBody = document.head || document.body;

  if (!headOrBody) {
    throw new Error('Expected document.body not to be null. Stripe.js requires a <body> element.');
  }

  headOrBody.appendChild(script);
  return script;
};

var registerWrapper = function registerWrapper(stripe, startTime) {
  if (!stripe || !stripe._registerWrapper) {
    return;
  }

  stripe._registerWrapper({
    name: 'stripe-js',
    version: "1.44.1",
    startTime: startTime
  });
};

var stripePromise = null;
var loadScript = function loadScript(params) {
  // Ensure that we only attempt to load Stripe.js at most once
  if (stripePromise !== null) {
    return stripePromise;
  }

  stripePromise = new Promise(function (resolve, reject) {
    if (typeof window === 'undefined') {
      // Resolve to null when imported server side. This makes the module
      // safe to import in an isomorphic code base.
      resolve(null);
      return;
    }

    if (window.Stripe && params) {
      console.warn(EXISTING_SCRIPT_MESSAGE);
    }

    if (window.Stripe) {
      resolve(window.Stripe);
      return;
    }

    try {
      var script = findScript();

      if (script && params) {
        console.warn(EXISTING_SCRIPT_MESSAGE);
      } else if (!script) {
        script = injectScript(params);
      }

      script.addEventListener('load', function () {
        if (window.Stripe) {
          resolve(window.Stripe);
        } else {
          reject(new Error('Stripe.js not available'));
        }
      });
      script.addEventListener('error', function () {
        reject(new Error('Failed to load Stripe.js'));
      });
    } catch (error) {
      reject(error);
      return;
    }
  });
  return stripePromise;
};
var initStripe = function initStripe(maybeStripe, args, startTime) {
  if (maybeStripe === null) {
    return null;
  }

  var stripe = maybeStripe.apply(undefined, args);
  registerWrapper(stripe, startTime);
  return stripe;
}; // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types

// own script injection.

var stripePromise$1 = Promise.resolve().then(function () {
  return loadScript(null);
});
var loadCalled = false;
stripePromise$1["catch"](function (err) {
  if (!loadCalled) {
    console.warn(err);
  }
});
var loadStripe = function loadStripe() {
  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
    args[_key] = arguments[_key];
  }

  loadCalled = true;
  var startTime = Date.now();
  return stripePromise$1.then(function (maybeStripe) {
    return initStripe(maybeStripe, args, startTime);
  });
};




/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/upgrade.vue?vue&type=script&setup=true&lang=js":
/*!**************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/upgrade.vue?vue&type=script&setup=true&lang=js ***!
  \**************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _partials_loading__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../partials/loading */ "./resources/js/views/partials/loading.vue");
/* harmony import */ var vue_stripe_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue-stripe-js */ "./node_modules/vue-stripe-js/dist/vue-stripe.es.js");
/* harmony import */ var _stripe_stripe_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @stripe/stripe-js */ "./node_modules/@stripe/stripe-js/dist/stripe.esm.js");
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../config */ "./resources/js/config.js");
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm-bundler.js");
/* harmony import */ var vue_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! vue-router */ "./node_modules/vue-router/dist/vue-router.mjs");
/* harmony import */ var _lib_helpers__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/lib/helpers */ "./resources/js/src/lib/helpers.js");
/* harmony import */ var _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/axios/request/user/auth */ "./resources/js/src/axios/request/user/auth.js");









/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'upgrade',
  setup: function setup(__props, _ref) {
    var expose = _ref.expose;
    expose();
    var stripeLoaded = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)();
    var stripeElems = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)();
    var stripeElem = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)();
    var cardOptions = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)({
      classes: {
        base: 'stripe-elements-container'
      },
      style: {
        base: {
          backgroundColor: '#f1f4f9',
          fontSize: '16px'
        }
      }
    });
    var connectStripe = function connectStripe() {
      (0,_stripe_stripe_js__WEBPACK_IMPORTED_MODULE_2__.loadStripe)(_config__WEBPACK_IMPORTED_MODULE_3__.stripeKey).then(function () {
        return stripeLoaded.value = true;
      });
    };
    var store = (0,vuex__WEBPACK_IMPORTED_MODULE_7__.useStore)();
    var router = (0,vue_router__WEBPACK_IMPORTED_MODULE_8__.useRouter)();
    var me = (0,vue__WEBPACK_IMPORTED_MODULE_4__.computed)(function () {
      return store.getters.user;
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_4__.watchEffect)(function () {
      if (me.value) {
        if (me.value.subscription) router.push({
          name: 'dashboard'
        });else ref_by.value = me.value.ref_by;
      }
    });
    var loading = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)(true);
    var ref_by = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)();
    var membership = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)(),
      card = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)(),
      name = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)();
    var plans = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)([]),
      cards = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)([]);
    var other_card = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)(),
      card_ready = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)();
    var validated = (0,vue__WEBPACK_IMPORTED_MODULE_4__.computed)(function () {
      return membership.value && (!other_card.value && card.value || other_card.value && name.value && card_ready.value);
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_4__.watchEffect)(function () {
      if (other_card.value) connectStripe();
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_4__.onBeforeMount)(function () {
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_6__["default"].prerequisiteUpgrade().then(function (_ref2) {
        var data = _ref2.data;
        if (!data.plans.length) return router.push({
          name: 'dashboard'
        });
        ref_by.value = data.ref_by;
        name.value = data.name;
        plans.value = data.plans;
        var default_plan = data.plans.find(function (el) {
          return !!el["default"];
        }) || data.plans[0];
        membership.value = default_plan.id;
        cards.value = data.cards;
        if (data.cards.length) card.value = data.cards[0].stripe_id;else other_card.value = true;
        loading.value = false;
      });
    });
    var error_bag = (0,vue__WEBPACK_IMPORTED_MODULE_4__.ref)(initErrors());
    function initErrors() {
      return {
        membership: '',
        card: '',
        name: ''
      };
    }
    var removeCard = function removeCard(stripe_id) {
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_6__["default"].removeCard({
        stripe_id: stripe_id
      }).then(function () {
        cards.value = cards.value.filter(function (el) {
          return el.stripe_id !== stripe_id;
        });
        if (!cards.value.length) other_card.value = true;else if (!card.value) card.value = cards.value[0].stripe_id;
      });
    };
    var checkCard = function checkCard(e) {
      return card_ready.value = e.complete;
    };
    var upgrade = function upgrade() {
      var cardElement = stripeElem.value.stripeElement;
      stripeElems.value.instance.createToken(cardElement).then(function (result) {
        console.log(result);
      });
    };
    var __returned__ = {
      stripeLoaded: stripeLoaded,
      stripeElems: stripeElems,
      stripeElem: stripeElem,
      cardOptions: cardOptions,
      connectStripe: connectStripe,
      store: store,
      router: router,
      me: me,
      loading: loading,
      ref_by: ref_by,
      membership: membership,
      card: card,
      name: name,
      plans: plans,
      cards: cards,
      other_card: other_card,
      card_ready: card_ready,
      validated: validated,
      error_bag: error_bag,
      initErrors: initErrors,
      removeCard: removeCard,
      checkCard: checkCard,
      upgrade: upgrade,
      get LoadingView() {
        return _partials_loading__WEBPACK_IMPORTED_MODULE_0__["default"];
      },
      get StripeElements() {
        return vue_stripe_js__WEBPACK_IMPORTED_MODULE_1__.StripeElements;
      },
      get StripeElement() {
        return vue_stripe_js__WEBPACK_IMPORTED_MODULE_1__.StripeElement;
      },
      get loadStripe() {
        return _stripe_stripe_js__WEBPACK_IMPORTED_MODULE_2__.loadStripe;
      },
      get stripeKey() {
        return _config__WEBPACK_IMPORTED_MODULE_3__.stripeKey;
      },
      ref: vue__WEBPACK_IMPORTED_MODULE_4__.ref,
      computed: vue__WEBPACK_IMPORTED_MODULE_4__.computed,
      watchEffect: vue__WEBPACK_IMPORTED_MODULE_4__.watchEffect,
      onBeforeMount: vue__WEBPACK_IMPORTED_MODULE_4__.onBeforeMount,
      get useStore() {
        return vuex__WEBPACK_IMPORTED_MODULE_7__.useStore;
      },
      get useRouter() {
        return vue_router__WEBPACK_IMPORTED_MODULE_8__.useRouter;
      },
      get asset() {
        return _lib_helpers__WEBPACK_IMPORTED_MODULE_5__.asset;
      },
      get currencyFormat() {
        return _lib_helpers__WEBPACK_IMPORTED_MODULE_5__.currencyFormat;
      },
      get request() {
        return _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_6__["default"];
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/upgrade.vue?vue&type=template&id=93d7ddba":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/upgrade.vue?vue&type=template&id=93d7ddba ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

var _hoisted_1 = {
  "class": "container"
};
var _hoisted_2 = {
  "class": "row pt-5"
};
var _hoisted_3 = {
  "class": "col-sm-11 col-md-8 col-lg-6 col-xl-5 mx-auto"
};
var _hoisted_4 = {
  "class": "card shadow mt-5"
};
var _hoisted_5 = {
  "class": "card-body"
};
var _hoisted_6 = {
  key: 0,
  "class": "alert alert-success"
};
var _hoisted_7 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("b", null, "You've received a 50% LIFETIME DISCOUNT", -1 /* HOISTED */);
var _hoisted_8 = {
  "class": "membership-area"
};
var _hoisted_9 = ["value"];
var _hoisted_10 = {
  "class": "membership-card"
};
var _hoisted_11 = {
  "class": "mb-3"
};
var _hoisted_12 = {
  "class": "row"
};
var _hoisted_13 = {
  "class": "col-sm-8"
};
var _hoisted_14 = {
  "class": "mb-2"
};
var _hoisted_15 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
  "class": "mb-0"
}, "Cancel anytime with one click", -1 /* HOISTED */);
var _hoisted_16 = {
  "class": "col-sm-4 text-end"
};
var _hoisted_17 = {
  key: 0,
  "class": "text-danger text-decoration-line-through"
};
var _hoisted_18 = {
  "class": "fs-5 ms-1"
};
var _hoisted_19 = {
  "class": "text-danger small"
};
var _hoisted_20 = {
  key: 1,
  "class": "card-area"
};
var _hoisted_21 = {
  "class": "form-check d-flex align-items-center"
};
var _hoisted_22 = ["value"];
var _hoisted_23 = ["src"];
var _hoisted_24 = ["onClick"];
var _hoisted_25 = {
  "class": "text-danger small"
};
var _hoisted_26 = {
  "class": "text-center"
};
var _hoisted_27 = {
  key: 2
};
var _hoisted_28 = {
  "class": "mb-3"
};
var _hoisted_29 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "name",
  "class": "form-label"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
  "class": "fw-bold"
}, "Your name"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
  "class": "small ms-1"
}, "(for billing purposes, your name stays anonymous)")], -1 /* HOISTED */);
var _hoisted_30 = {
  "for": "name",
  "class": "text-danger small"
};
var _hoisted_31 = {
  "class": "mb-3"
};
var _hoisted_32 = {
  "class": "text-muted mb-4"
};
var _hoisted_33 = {
  "class": "text-success"
};
var _hoisted_34 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
  "class": "fw-bold"
}, "stripe", -1 /* HOISTED */);
var _hoisted_35 = {
  "class": "d-grid"
};
var _hoisted_36 = ["disabled"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _component_font_awesome_icon = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("font-awesome-icon");
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_3, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_5, [$setup.ref_by ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_6, [_hoisted_7, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" because you got referred by "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("b", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.ref_by), 1 /* TEXT */)])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_8, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.plans, function (plan, index) {
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("label", {
      "class": "membership-item",
      key: index
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
      type: "radio",
      name: "membership",
      "class": "d-none",
      "onUpdate:modelValue": _cache[0] || (_cache[0] = function ($event) {
        return $setup.membership = $event;
      }),
      onChange: _cache[1] || (_cache[1] = function ($event) {
        return $setup.error_bag.membership = '';
      }),
      value: plan.id
    }, null, 40 /* PROPS, HYDRATE_EVENTS */, _hoisted_9), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelRadio, $setup.membership]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_10, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", _hoisted_11, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(plan.name), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_12, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_13, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_14, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(plan.description), 1 /* TEXT */), _hoisted_15]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_16, [$setup.ref_by ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_17, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.currencyFormat(plan.original_price, 0)), 1 /* TEXT */)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_18, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.currencyFormat($setup.ref_by && plan.price || plan.original_price, 0)), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" / mo ")])])])]);
  }), 128 /* KEYED_FRAGMENT */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_19, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.membership), 1 /* TEXT */)]), $setup.cards.length && !$setup.other_card ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_20, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.cards, function (item, index) {
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
      "class": "card-item",
      key: index
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_21, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
      type: "radio",
      name: "card",
      "class": "form-check-input me-2",
      "onUpdate:modelValue": _cache[2] || (_cache[2] = function ($event) {
        return $setup.card = $event;
      }),
      onChange: _cache[3] || (_cache[3] = function ($event) {
        return $setup.error_bag.card = '';
      }),
      value: item.stripe_id
    }, null, 40 /* PROPS, HYDRATE_EVENTS */, _hoisted_22), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelRadio, $setup.card]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("img", {
      src: $setup.asset("/images/cards/".concat(item.brand_icon)),
      alt: "{{ item.brand }}",
      "class": "me-2",
      style: {
        "width": "40px"
      }
    }, null, 8 /* PROPS */, _hoisted_23), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" **** **** **** " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(item.last4), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "javascript:void(0)",
      "class": "text-danger small",
      onClick: function onClick($event) {
        return $setup.removeCard(item.stripe_id);
      }
    }, " Delete ", 8 /* PROPS */, _hoisted_24)]);
  }), 128 /* KEYED_FRAGMENT */)), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_25, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.card), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_26, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "javascript:void(0)",
    "class": "text-primary",
    onClick: _cache[4] || (_cache[4] = function ($event) {
      return $setup.other_card = true;
    })
  }, "Use other card")])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $setup.other_card ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_27, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_28, [_hoisted_29, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    id: "name",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.name
    }]),
    "onUpdate:modelValue": _cache[5] || (_cache[5] = function ($event) {
      return $setup.name = $event;
    }),
    onInput: _cache[6] || (_cache[6] = function ($event) {
      return $setup.error_bag.name = '';
    }),
    placeholder: "Aishah Doe"
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.name]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_30, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.name), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_31, [$setup.stripeLoaded ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)($setup["StripeElements"], {
    key: 0,
    ref: "stripeElems",
    "stripe-key": $setup.stripeKey
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_0__.withCtx)(function (_ref) {
      var elements = _ref.elements,
        instance = _ref.instance;
      return [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup["StripeElement"], {
        ref: "stripeElem",
        elements: elements,
        options: $setup.cardOptions,
        onChange: $setup.checkCard
      }, null, 8 /* PROPS */, ["elements", "options"])];
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["stripe-key"])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_32, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_33, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
    icon: "shield-halved"
  })]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" 100% secure checkout powered by "), _hoisted_34, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(". ")]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_35, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-primary btn-block",
    disabled: !$setup.validated,
    onClick: $setup.upgrade
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Upgrade Now "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
    icon: "arrow-right"
  })], 8 /* PROPS */, _hoisted_36)])])])])])]), $setup.loading ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)($setup["LoadingView"], {
    key: 0
  })) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)], 64 /* STABLE_FRAGMENT */);
}

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/loading.vue?vue&type=template&id=d9f81684":
/*!*********************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/loading.vue?vue&type=template&id=d9f81684 ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

var _hoisted_1 = {
  "class": "loading"
};
function render(_ctx, _cache) {
  var _component_font_awesome_icon = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("font-awesome-icon");
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
    icon: "spinner",
    size: "3x",
    inverse: "",
    "spin-pulse": ""
  })])]);
}

/***/ }),

/***/ "./resources/js/views/frontend/dashboard/upgrade.vue":
/*!***********************************************************!*\
  !*** ./resources/js/views/frontend/dashboard/upgrade.vue ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _upgrade_vue_vue_type_template_id_93d7ddba__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./upgrade.vue?vue&type=template&id=93d7ddba */ "./resources/js/views/frontend/dashboard/upgrade.vue?vue&type=template&id=93d7ddba");
/* harmony import */ var _upgrade_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./upgrade.vue?vue&type=script&setup=true&lang=js */ "./resources/js/views/frontend/dashboard/upgrade.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_upgrade_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_upgrade_vue_vue_type_template_id_93d7ddba__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/views/frontend/dashboard/upgrade.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ }),

/***/ "./resources/js/views/partials/loading.vue":
/*!*************************************************!*\
  !*** ./resources/js/views/partials/loading.vue ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _loading_vue_vue_type_template_id_d9f81684__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./loading.vue?vue&type=template&id=d9f81684 */ "./resources/js/views/partials/loading.vue?vue&type=template&id=d9f81684");
/* harmony import */ var C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");

const script = {}

;
const __exports__ = /*#__PURE__*/(0,C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_1__["default"])(script, [['render',_loading_vue_vue_type_template_id_d9f81684__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/views/partials/loading.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ }),

/***/ "./resources/js/views/frontend/dashboard/upgrade.vue?vue&type=script&setup=true&lang=js":
/*!**********************************************************************************************!*\
  !*** ./resources/js/views/frontend/dashboard/upgrade.vue?vue&type=script&setup=true&lang=js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_upgrade_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_upgrade_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./upgrade.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/upgrade.vue?vue&type=script&setup=true&lang=js");
 

/***/ }),

/***/ "./resources/js/views/frontend/dashboard/upgrade.vue?vue&type=template&id=93d7ddba":
/*!*****************************************************************************************!*\
  !*** ./resources/js/views/frontend/dashboard/upgrade.vue?vue&type=template&id=93d7ddba ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_upgrade_vue_vue_type_template_id_93d7ddba__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_upgrade_vue_vue_type_template_id_93d7ddba__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./upgrade.vue?vue&type=template&id=93d7ddba */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/frontend/dashboard/upgrade.vue?vue&type=template&id=93d7ddba");


/***/ }),

/***/ "./resources/js/views/partials/loading.vue?vue&type=template&id=d9f81684":
/*!*******************************************************************************!*\
  !*** ./resources/js/views/partials/loading.vue?vue&type=template&id=d9f81684 ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_loading_vue_vue_type_template_id_d9f81684__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_loading_vue_vue_type_template_id_d9f81684__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./loading.vue?vue&type=template&id=d9f81684 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/partials/loading.vue?vue&type=template&id=d9f81684");


/***/ }),

/***/ "./node_modules/vue-stripe-js/dist/vue-stripe.es.js":
/*!**********************************************************!*\
  !*** ./node_modules/vue-stripe-js/dist/vue-stripe.es.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StripeElement": () => (/* binding */ StripeElement),
/* harmony export */   "StripeElements": () => (/* binding */ StripeElements),
/* harmony export */   "createElement": () => (/* binding */ createElement),
/* harmony export */   "createElements": () => (/* binding */ createElements),
/* harmony export */   "initStripe": () => (/* binding */ initStripe)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

const ERRORS = {
  STRIPE_NOT_LOADED: "Stripe v3 library is not loaded",
  INSTANCE_NOT_DEFINED: "Instance object is not defined. Make sure you initialized Stripe before creating elements",
  ELEMENTS_NOT_DEFINED: "Elements object is not defined. You can't create stripe element without it",
  ELEMENT_TYPE_NOT_DEFINED: "elementType is required. You can't create stripe element without it"
};
const initStripe = (key, options) => {
  try {
    if (!window.Stripe) {
      throw new Error(ERRORS.STRIPE_NOT_LOADED);
    }
    const stripeInstance = window.Stripe(key, options);
    return stripeInstance;
  } catch (error) {
    console.error(error);
    return error;
  }
};
const createElements = (instance, options) => {
  try {
    if (!instance) {
      throw new Error(ERRORS.INSTANCE_NOT_DEFINED);
    }
    const elements = instance.elements(options);
    return elements;
  } catch (error) {
    console.error(error);
    return error;
  }
};
const createElement = (elements, elementType, options) => {
  try {
    if (!elements) {
      throw new Error(ERRORS.ELEMENTS_NOT_DEFINED);
    }
    if (!elementType) {
      throw new Error(ERRORS.ELEMENT_TYPE_NOT_DEFINED);
    }
    const element = elements.create(elementType, options);
    return element;
  } catch (error) {
    console.error(error);
    return error;
  }
};
var _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$1 = (0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({
  name: "StripeElement",
  props: {
    elements: {
      type: Object,
      required: true
    },
    type: {
      type: String,
      default: () => "card"
    },
    options: {
      type: Object,
      default: () => ({})
    }
  },
  setup(props, { emit }) {
    const domElement = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(document.createElement("div"));
    const stripeElement = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)();
    const mountPoint = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)();
    const { elements, type, options } = (0,vue__WEBPACK_IMPORTED_MODULE_0__.toRefs)(props);
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(() => {
      const mountElement = () => {
        stripeElement.value = createElement(elements.value, type.value, options.value);
        stripeElement.value.mount(domElement.value);
        mountPoint.value.appendChild(domElement.value);
      };
      const wrapperFn = (t, e) => {
        emit(t, e);
      };
      const handleEvents = () => {
        const eventTypes = [
          "change",
          "ready",
          "focus",
          "blur",
          "click",
          "escape"
        ];
        eventTypes.forEach((t) => {
          stripeElement.value.on(t, wrapperFn.bind(null, t));
        });
      };
      try {
        mountElement();
        handleEvents();
      } catch (error) {
        console.error(error);
      }
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.onBeforeUnmount)(() => {
      var _a, _b;
      (_a = stripeElement.value) == null ? void 0 : _a.unmount();
      (_b = stripeElement.value) == null ? void 0 : _b.destroy();
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.watch)(options, () => {
      var _a;
      (_a = stripeElement.value) == null ? void 0 : _a.update(props.options);
    });
    return {
      stripeElement,
      domElement,
      mountPoint
    };
  }
});
const _hoisted_1$1 = { ref: "mountPoint" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_1$1, null, 512);
}
var StripeElement = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1]]);
const _sfc_main = (0,vue__WEBPACK_IMPORTED_MODULE_0__.defineComponent)({
  name: "StripeElements",
  props: {
    stripeKey: {
      type: String,
      required: true
    },
    instanceOptions: {
      type: Object,
      default: () => ({})
    },
    elementsOptions: {
      type: Object,
      default: () => ({})
    }
  },
  setup(props) {
    const { stripeKey, instanceOptions, elementsOptions } = (0,vue__WEBPACK_IMPORTED_MODULE_0__.toRefs)(props);
    const instance = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)();
    const elements = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)();
    const elementsUsable = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(() => {
      return elements.value ? Object.keys(elements.value).length > 0 : false;
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(() => {
      instance.value = initStripe(stripeKey.value, instanceOptions.value);
      elements.value = createElements(instance.value, elementsOptions.value);
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.watch)(elementsOptions, () => {
      var _a;
      (_a = elements.value) == null ? void 0 : _a.update(elementsOptions.value);
    });
    return {
      elements,
      instance,
      elementsUsable
    };
  }
});
const _hoisted_1 = { key: 0 };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return _ctx.elementsUsable ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_1, [
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderSlot)(_ctx.$slots, "default", {
      instance: _ctx.instance,
      elements: _ctx.elements
    })
  ])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("", true);
}
var StripeElements = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render]]);



/***/ })

}]);