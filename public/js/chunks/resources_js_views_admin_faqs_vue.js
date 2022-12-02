"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["resources_js_views_admin_faqs_vue"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/faqs.vue?vue&type=script&setup=true&lang=js":
/*!**********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/faqs.vue?vue&type=script&setup=true&lang=js ***!
  \**********************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm-bundler.js");
/* harmony import */ var vue_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! vue-router */ "./node_modules/vue-router/dist/vue-router.mjs");
/* harmony import */ var bootstrap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! bootstrap */ "./node_modules/bootstrap/dist/js/bootstrap.esm.js");
/* harmony import */ var _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/axios/request/admin/auth */ "./resources/js/src/axios/request/admin/auth.js");





/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'faqs',
  setup: function setup(__props, _ref) {
    var expose = _ref.expose;
    expose();
    var store = (0,vuex__WEBPACK_IMPORTED_MODULE_3__.useStore)();
    var router = (0,vue_router__WEBPACK_IMPORTED_MODULE_4__.useRouter)();
    var loading = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false);
    var faqs = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return store.getters['admin/data'];
    });
    var selected_faqs = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return faqs.value.filter(function (el) {
        return el.type === type.value;
      });
    });
    var edit = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var type = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('home'),
      order = {
        home: 1,
        dashboard: 1,
        tip: 1
      };
    var orderChanged = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false);
    var question = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      answer = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      description = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var validateFAQ = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return !loading.value && (type.value !== 'tip' && question.value && answer.value || type.value === 'tip' && description.value);
    });
    var error_bag = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(initErrors());
    var faqModal, deleteModal;
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.onBeforeMount)(function () {
      store.dispatch('admin/clearData');
      _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_2__["default"].faqs().then(function (_ref2) {
        var data = _ref2.data;
        store.dispatch('admin/setData', data);
        data.map(function (el) {
          return order[el.type] = el.order + 1;
        });
      });
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {
      var elem = document.getElementById('faqModal');
      faqModal = new bootstrap__WEBPACK_IMPORTED_MODULE_1__.Modal(elem);
      elem.addEventListener('hidden.bs.modal', function (event) {
        return initFaqForm();
      });
      deleteModal = new bootstrap__WEBPACK_IMPORTED_MODULE_1__.Modal(document.getElementById('deleteModal'));
    });
    function initErrors() {
      return {
        question: '',
        answer: '',
        description: ''
      };
    }
    function initFaqForm() {
      question.value = '';
      answer.value = '';
      description.value = '';
    }
    var changeTab = function changeTab(which) {
      type.value = which;
      if (orderChanged.value) {
        store.dispatch('admin/sortData', {
          field: 'order',
          order: 'asc'
        });
        orderChanged.value = false;
      }
    };
    var submitFaq = function submitFaq() {
      loading.value = true;
      (edit.value ? type.value !== 'tip' ? _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_2__["default"].editFaq(edit.value, {
        question: question.value,
        answer: answer.value
      }) : _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_2__["default"].editFaq(edit.value, {
        description: description.value
      }) : type.value !== 'tip' ? _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_2__["default"].addFaq({
        type: type.value,
        question: question.value,
        answer: answer.value,
        order: order[type.value]
      }) : _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_2__["default"].addFaq({
        type: type.value,
        description: description.value
      })).then(function (_ref3) {
        var data = _ref3.data;
        if (edit.value) {
          store.dispatch('admin/updateItem', {
            index: faqs.value.findIndex(function (el) {
              return el.id == edit.value;
            }),
            item: data
          });
        } else {
          store.dispatch('admin/addItem', data);
          order[type.value]++;
        }
        faqModal.hide();
      })["catch"](function (_ref4) {
        var response = _ref4.response;
        if (response && response.data && response.data.errors) {
          var bag = initErrors(),
            errors = response.data.errors;
          for (var field in errors) {
            bag[field] = errors[field][0];
          }
          error_bag.vlue = bag;
        }
      })["finally"](function () {
        return loading.value = false;
      });
    };
    var deleteFaq = function deleteFaq() {
      _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_2__["default"].deleteFaq(edit.value).then(function () {
        store.dispatch('admin/removeItem', faqs.value.findIndex(function (el) {
          return el.id == edit.value;
        }));
        deleteModal.hide();
      });
    };
    var moveUp = function moveUp(id) {
      var index = faqs.value.findIndex(function (el) {
        return el.id == id;
      });
      var i;
      for (i = index - 1; i >= 0; i--) {
        if (faqs.value[index]['type'] === faqs.value[i]['type']) break;
      }
      if (i >= 0) applyMove(i, index);
      orderChanged.value = true;
    };
    var moveDown = function moveDown(id) {
      var index = faqs.value.findIndex(function (el) {
        return el.id == id;
      });
      var i;
      for (i = index + 1; i < faqs.value.length; i++) {
        if (faqs.value[index]['type'] === faqs.value[i]['type']) break;
      }
      if (i < faqs.value.length) applyMove(i, index);
      orderChanged.value = true;
    };
    var applyMove = function applyMove(i, index) {
      store.dispatch('admin/updateItems', [{
        index: i,
        item: faqs.value[index]
      }, {
        index: index,
        item: faqs.value[i]
      }]);
    };
    var saveOrder = function saveOrder() {
      loading.value = true;
      var orders = [];
      var i = 1;
      faqs.value.filter(function (el, index) {
        if (el.type === type.value) {
          orders.push({
            id: el.id,
            order: i++
          });
        }
      });
      _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_2__["default"].saveFaqOrder(orders).then(function () {
        orders.filter(function (el) {
          store.dispatch('admin/updateItemField', {
            index: faqs.value.findIndex(function (ell) {
              return ell.id == el.id;
            }),
            field: 'order',
            value: el.order
          });
        });
        store.dispatch('admin/sortData', {
          field: 'order',
          order: 'asc'
        });
        orderChanged.value = false;
      })["finally"](function () {
        return loading.value = false;
      });
    };
    var __returned__ = {
      store: store,
      router: router,
      loading: loading,
      faqs: faqs,
      selected_faqs: selected_faqs,
      edit: edit,
      type: type,
      order: order,
      orderChanged: orderChanged,
      question: question,
      answer: answer,
      description: description,
      validateFAQ: validateFAQ,
      error_bag: error_bag,
      get faqModal() {
        return faqModal;
      },
      set faqModal(v) {
        faqModal = v;
      },
      get deleteModal() {
        return deleteModal;
      },
      set deleteModal(v) {
        deleteModal = v;
      },
      initErrors: initErrors,
      initFaqForm: initFaqForm,
      changeTab: changeTab,
      submitFaq: submitFaq,
      deleteFaq: deleteFaq,
      moveUp: moveUp,
      moveDown: moveDown,
      applyMove: applyMove,
      saveOrder: saveOrder,
      ref: vue__WEBPACK_IMPORTED_MODULE_0__.ref,
      onBeforeMount: vue__WEBPACK_IMPORTED_MODULE_0__.onBeforeMount,
      onMounted: vue__WEBPACK_IMPORTED_MODULE_0__.onMounted,
      computed: vue__WEBPACK_IMPORTED_MODULE_0__.computed,
      get useStore() {
        return vuex__WEBPACK_IMPORTED_MODULE_3__.useStore;
      },
      get useRouter() {
        return vue_router__WEBPACK_IMPORTED_MODULE_4__.useRouter;
      },
      get Modal() {
        return bootstrap__WEBPACK_IMPORTED_MODULE_1__.Modal;
      },
      get request() {
        return _axios_request_admin_auth__WEBPACK_IMPORTED_MODULE_2__["default"];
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

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/faqs.vue?vue&type=template&id=3e61cac8":
/*!***************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/faqs.vue?vue&type=template&id=3e61cac8 ***!
  \***************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");

var _hoisted_1 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
  "class": "mb-4"
}, "Tips & FAQ", -1 /* HOISTED */);
var _hoisted_2 = {
  "class": "my-4"
};
var _hoisted_3 = {
  "class": "nav nav-tabs"
};
var _hoisted_4 = {
  "class": "nav-item"
};
var _hoisted_5 = {
  "class": "nav-item"
};
var _hoisted_6 = {
  "class": "nav-item"
};
var _hoisted_7 = {
  key: 0,
  "class": "row mt-3"
};
var _hoisted_8 = {
  "class": "col-12 d-flex justify-content-between"
};
var _hoisted_9 = ["disabled"];
var _hoisted_10 = {
  "class": "col-12 sortable"
};
var _hoisted_11 = {
  "class": "float-end"
};
var _hoisted_12 = ["onClick"];
var _hoisted_13 = ["onClick"];
var _hoisted_14 = ["onClick"];
var _hoisted_15 = ["onClick"];
var _hoisted_16 = {
  key: 1,
  "class": "row mt-3"
};
var _hoisted_17 = {
  "class": "col-12 d-flex justify-content-between"
};
var _hoisted_18 = ["disabled"];
var _hoisted_19 = {
  "class": "col-12 sortable"
};
var _hoisted_20 = {
  "class": "float-end"
};
var _hoisted_21 = ["onClick"];
var _hoisted_22 = ["onClick"];
var _hoisted_23 = ["onClick"];
var _hoisted_24 = ["onClick"];
var _hoisted_25 = {
  key: 2,
  "class": "row mt-3"
};
var _hoisted_26 = {
  key: 0,
  "class": "col-12"
};
var _hoisted_27 = {
  "class": "col-12 sortable"
};
var _hoisted_28 = {
  "class": "float-end"
};
var _hoisted_29 = ["onClick"];
var _hoisted_30 = ["onClick"];
var _hoisted_31 = {
  id: "faqModal",
  "class": "modal fade"
};
var _hoisted_32 = {
  "class": "modal-dialog modal-dialog-centered"
};
var _hoisted_33 = {
  "class": "modal-content"
};
var _hoisted_34 = {
  "class": "modal-header"
};
var _hoisted_35 = {
  "class": "modal-title"
};
var _hoisted_36 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn-close",
  "data-bs-dismiss": "modal"
}, null, -1 /* HOISTED */);
var _hoisted_37 = {
  "class": "modal-body"
};
var _hoisted_38 = {
  key: 0
};
var _hoisted_39 = {
  "class": "mb-3"
};
var _hoisted_40 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "question"
}, "Question", -1 /* HOISTED */);
var _hoisted_41 = {
  "for": "question",
  "class": "invalid-feedback mt-0"
};
var _hoisted_42 = {
  "class": "mb-3"
};
var _hoisted_43 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "answer"
}, "Answer", -1 /* HOISTED */);
var _hoisted_44 = {
  "for": "answer",
  "class": "invalid-feedback mt-0"
};
var _hoisted_45 = {
  key: 1
};
var _hoisted_46 = {
  "class": "mb-3"
};
var _hoisted_47 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "description"
}, "Description", -1 /* HOISTED */);
var _hoisted_48 = {
  "for": "description",
  "class": "invalid-feedback mt-0"
};
var _hoisted_49 = {
  "class": "modal-footer d-flex justify-content-between"
};
var _hoisted_50 = ["disabled"];
var _hoisted_51 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn btn-light",
  "data-bs-dismiss": "modal"
}, " Cancel ", -1 /* HOISTED */);
var _hoisted_52 = {
  id: "deleteModal",
  "class": "modal fade"
};
var _hoisted_53 = {
  "class": "modal-dialog modal-dialog-centered"
};
var _hoisted_54 = {
  "class": "modal-content"
};
var _hoisted_55 = {
  "class": "modal-header"
};
var _hoisted_56 = {
  "class": "modal-title"
};
var _hoisted_57 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn-close",
  "data-bs-dismiss": "modal"
}, null, -1 /* HOISTED */);
var _hoisted_58 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "modal-body"
}, " Are you sure to remove? ", -1 /* HOISTED */);
var _hoisted_59 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn btn-light",
  "data-bs-dismiss": "modal"
}, "No", -1 /* HOISTED */);

function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _component_font_awesome_icon = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("font-awesome-icon");
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [_hoisted_1, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("ul", _hoisted_3, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "javascript:void(0)",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["nav-link", {
      'active': $setup.type === 'home'
    }]),
    onClick: _cache[0] || (_cache[0] = function ($event) {
      return $setup.changeTab('home');
    })
  }, " Index ", 2 /* CLASS */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_5, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "javascript:void(0)",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["nav-link", {
      'active': $setup.type === 'dashboard'
    }]),
    onClick: _cache[1] || (_cache[1] = function ($event) {
      return $setup.changeTab('dashboard');
    })
  }, " Logged In FAQ ", 2 /* CLASS */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("li", _hoisted_6, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "javascript:void(0)",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["nav-link", {
      'active': $setup.type === 'tip'
    }]),
    onClick: _cache[2] || (_cache[2] = function ($event) {
      return $setup.changeTab('tip');
    })
  }, " Tips ", 2 /* CLASS */)])]), $setup.type === 'home' ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_7, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_8, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-primary",
    "data-bs-toggle": "modal",
    "data-bs-target": "#faqModal",
    onClick: _cache[3] || (_cache[3] = function ($event) {
      return $setup.edit = 0;
    })
  }, " Add New "), $setup.orderChanged ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("button", {
    key: 0,
    "class": "btn btn-info",
    disabled: $setup.loading,
    onClick: $setup.saveOrder
  }, " Save Order ", 8 /* PROPS */, _hoisted_9)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_10, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.selected_faqs, function (faq, index) {
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
      "class": "mt-4",
      key: index
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h6", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_11, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(faq.order), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "javascript:void(0)",
      "class": "text-dark ms-2 move-up",
      onClick: function onClick($event) {
        return $setup.moveUp(faq.id);
      }
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
      icon: "angles-up"
    })], 8 /* PROPS */, _hoisted_12), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "javascript:void(0)",
      "class": "text-dark ms-2 move-down",
      onClick: function onClick($event) {
        return $setup.moveDown(faq.id);
      }
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
      icon: "angles-down"
    })], 8 /* PROPS */, _hoisted_13), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "javascript:void(0)",
      "class": "text-dark ms-2",
      "data-bs-toggle": "modal",
      "data-bs-target": "#faqModal",
      onClick: function onClick($event) {
        $setup.edit = faq.id;
        $setup.question = faq.question;
        $setup.answer = faq.answer;
      }
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
      icon: "pencil"
    })], 8 /* PROPS */, _hoisted_14), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "javascript:void(0)",
      "class": "text-danger ms-2",
      "data-bs-toggle": "modal",
      "data-bs-target": "#deleteModal",
      onClick: function onClick($event) {
        return $setup.edit = faq.id;
      }
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
      icon: "trash"
    })], 8 /* PROPS */, _hoisted_15)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(faq.question), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(faq.answer), 1 /* TEXT */)]);
  }), 128 /* KEYED_FRAGMENT */))])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $setup.type === 'dashboard' ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_16, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_17, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-primary",
    "data-bs-toggle": "modal",
    "data-bs-target": "#faqModal",
    onClick: _cache[4] || (_cache[4] = function ($event) {
      return $setup.edit = 0;
    })
  }, " Add New "), $setup.orderChanged ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("button", {
    key: 0,
    "class": "btn btn-info",
    disabled: $setup.loading,
    onClick: $setup.saveOrder
  }, " Save Order ", 8 /* PROPS */, _hoisted_18)) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_19, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.selected_faqs, function (faq, index) {
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
      "class": "mt-4",
      key: index
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h6", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_20, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(faq.order), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "javascript:void(0)",
      "class": "text-dark ms-2 move-up",
      onClick: function onClick($event) {
        return $setup.moveUp(faq.id);
      }
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
      icon: "angles-up"
    })], 8 /* PROPS */, _hoisted_21), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "javascript:void(0)",
      "class": "text-dark ms-2 move-down",
      onClick: function onClick($event) {
        return $setup.moveDown(faq.id);
      }
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
      icon: "angles-down"
    })], 8 /* PROPS */, _hoisted_22), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "javascript:void(0)",
      "class": "text-dark ms-2",
      "data-bs-toggle": "modal",
      "data-bs-target": "#faqModal",
      onClick: function onClick($event) {
        $setup.edit = faq.id;
        $setup.question = faq.question;
        $setup.answer = faq.answer;
      }
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
      icon: "pencil"
    })], 8 /* PROPS */, _hoisted_23), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "javascript:void(0)",
      "class": "text-danger ms-2",
      "data-bs-toggle": "modal",
      "data-bs-target": "#deleteModal",
      onClick: function onClick($event) {
        return $setup.edit = faq.id;
      }
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
      icon: "trash"
    })], 8 /* PROPS */, _hoisted_24)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(faq.question), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(faq.answer), 1 /* TEXT */)]);
  }), 128 /* KEYED_FRAGMENT */))])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $setup.type === 'tip' ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_25, [!$setup.selected_faqs.length ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_26, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-primary",
    "data-bs-toggle": "modal",
    "data-bs-target": "#faqModal",
    onClick: _cache[5] || (_cache[5] = function ($event) {
      return $setup.edit = 0;
    })
  }, " Add New ")])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_27, [((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($setup.selected_faqs, function (faq, index) {
    return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", {
      "class": "mt-4",
      key: index
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_28, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "javascript:void(0)",
      "class": "text-dark ms-2",
      "data-bs-toggle": "modal",
      "data-bs-target": "#faqModal",
      onClick: function onClick($event) {
        $setup.edit = faq.id;
        $setup.description = faq.answer;
      }
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
      icon: "pencil"
    })], 8 /* PROPS */, _hoisted_29), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
      href: "javascript:void(0)",
      "class": "text-danger ms-2",
      "data-bs-toggle": "modal",
      "data-bs-target": "#deleteModal",
      onClick: function onClick($event) {
        return $setup.edit = faq.id;
      }
    }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
      icon: "trash"
    })], 8 /* PROPS */, _hoisted_30)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(faq.answer), 1 /* TEXT */)])]);
  }), 128 /* KEYED_FRAGMENT */))])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_31, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_32, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_33, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_34, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", _hoisted_35, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.edit ? 'Edit' : 'Add') + " " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.type !== 'tip' ? 'FAQ' : 'Tip'), 1 /* TEXT */), _hoisted_36]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_37, [$setup.type !== 'tip' ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_38, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_39, [_hoisted_40, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    id: "question",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.question
    }]),
    "onUpdate:modelValue": _cache[6] || (_cache[6] = function ($event) {
      return $setup.question = $event;
    }),
    onInput: _cache[7] || (_cache[7] = function ($event) {
      return $setup.error_bag.question = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.question]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_41, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.question), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_42, [_hoisted_43, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("textarea", {
    id: "answer",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.answer
    }]),
    rows: "10",
    "onUpdate:modelValue": _cache[8] || (_cache[8] = function ($event) {
      return $setup.answer = $event;
    }),
    onInput: _cache[9] || (_cache[9] = function ($event) {
      return $setup.error_bag.answer = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.answer]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_44, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.answer), 1 /* TEXT */)])])) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_45, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_46, [_hoisted_47, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("textarea", {
    id: "description",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.description
    }]),
    rows: "10",
    "onUpdate:modelValue": _cache[10] || (_cache[10] = function ($event) {
      return $setup.description = $event;
    }),
    onInput: _cache[11] || (_cache[11] = function ($event) {
      return $setup.error_bag.description = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.description]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_48, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.description), 1 /* TEXT */)])]))]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_49, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn btn-primary",
    disabled: !$setup.validateFAQ,
    onClick: $setup.submitFaq
  }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.edit ? 'Update' : 'Add'), 9 /* TEXT, PROPS */, _hoisted_50), _hoisted_51])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_52, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_53, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_54, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_55, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", _hoisted_56, "Delete " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.type !== 'tip' ? 'FAQ' : 'Tip'), 1 /* TEXT */), _hoisted_57]), _hoisted_58, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "modal-footer d-flex justify-content-between"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn btn-danger",
    onClick: $setup.deleteFaq
  }, "Yes"), _hoisted_59])])])])], 64 /* STABLE_FRAGMENT */);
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
    key: "users",
    value: function users() {
      return this.axios.get('users');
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

/***/ "./resources/js/views/admin/faqs.vue":
/*!*******************************************!*\
  !*** ./resources/js/views/admin/faqs.vue ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _faqs_vue_vue_type_template_id_3e61cac8__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./faqs.vue?vue&type=template&id=3e61cac8 */ "./resources/js/views/admin/faqs.vue?vue&type=template&id=3e61cac8");
/* harmony import */ var _faqs_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./faqs.vue?vue&type=script&setup=true&lang=js */ "./resources/js/views/admin/faqs.vue?vue&type=script&setup=true&lang=js");
/* harmony import */ var C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/vue-loader/dist/exportHelper.js */ "./node_modules/vue-loader/dist/exportHelper.js");




;
const __exports__ = /*#__PURE__*/(0,C_xampp_htdocs_followof_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_faqs_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"], [['render',_faqs_vue_vue_type_template_id_3e61cac8__WEBPACK_IMPORTED_MODULE_0__.render],['__file',"resources/js/views/admin/faqs.vue"]])
/* hot reload */
if (false) {}


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);

/***/ }),

/***/ "./resources/js/views/admin/faqs.vue?vue&type=script&setup=true&lang=js":
/*!******************************************************************************!*\
  !*** ./resources/js/views/admin/faqs.vue?vue&type=script&setup=true&lang=js ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_faqs_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_faqs_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./faqs.vue?vue&type=script&setup=true&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/faqs.vue?vue&type=script&setup=true&lang=js");
 

/***/ }),

/***/ "./resources/js/views/admin/faqs.vue?vue&type=template&id=3e61cac8":
/*!*************************************************************************!*\
  !*** ./resources/js/views/admin/faqs.vue?vue&type=template&id=3e61cac8 ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_faqs_vue_vue_type_template_id_3e61cac8__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_5_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_faqs_vue_vue_type_template_id_3e61cac8__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!../../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./faqs.vue?vue&type=template&id=3e61cac8 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-5.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./resources/js/views/admin/faqs.vue?vue&type=template&id=3e61cac8");


/***/ })

}]);