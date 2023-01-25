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
/* harmony import */ var _lib_helpers__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/lib/helpers */ "./resources/js/src/lib/helpers.js");
/* harmony import */ var _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/axios/request/user/auth */ "./resources/js/src/axios/request/user/auth.js");
function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }
function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }






/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  __name: 'settings',
  setup: function setup(__props, _ref) {
    var expose = _ref.expose;
    expose();
    var store = (0,vuex__WEBPACK_IMPORTED_MODULE_4__.useStore)();
    var router = (0,vue_router__WEBPACK_IMPORTED_MODULE_5__.useRouter)();
    var loading = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false),
      canceled = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false);
    var subscription = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return store.getters.subscription;
    });
    var free_follow_limit = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return store.getters.setting('free_follow_limit');
    });
    var loadingAccount = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false),
      updatedAccount = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false);
    var email = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var validatedAccount = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return !loadingAccount.value && email.value && email.value !== (store.getters.user || {}).email;
    });
    var loadingPassword = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false),
      updatedPassword = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false);
    var old_password = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      password = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      password_confirmation = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var validatedPassword = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return !loadingPassword.value && old_password.value && password.value.length >= 6 && password.value === password_confirmation.value;
    });
    var loadingBank = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false),
      addedBank = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false),
      updatedBank = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false),
      deletedBank = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(false);
    var bank = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(null);
    var bankModal;
    var country = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      currency = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      holder_name = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      bank_name = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var routing_number = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      account_number = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(''),
      iban = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)('');
    var validatedBank = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(function () {
      return !loadingBank.value && country.value && currency.value && holder_name.value && bank_name.value && routing_number.value && (account_number.value || iban.value) && (!bank.value || currency.value !== bank.value.currency || country.value !== bank.value.country || holder_name.value !== bank.value.holder_name || bank_name.value !== bank.value.bank_name || routing_number.value !== bank.value.routing_number || account_number.value !== bank.value.account_number || iban.value !== bank.value.iban);
    });
    var cancelModal, deleteModal;
    var error_bag = (0,vue__WEBPACK_IMPORTED_MODULE_0__.ref)(initErrors());
    (0,vue__WEBPACK_IMPORTED_MODULE_0__.onMounted)(function () {
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__["default"].settings().then(function (_ref2) {
        var data = _ref2.data;
        email.value = data.email;
        bank.value = data.bank;
        initBankForm();
      });
      cancelModal = new bootstrap__WEBPACK_IMPORTED_MODULE_1__.Modal(document.getElementById('cancelBillModel'));
      var elem = document.getElementById('bankModal');
      bankModal = new bootstrap__WEBPACK_IMPORTED_MODULE_1__.Modal(elem);
      elem.addEventListener('hidden.bs.modal', function (event) {
        return initBankForm();
      });
      deleteModal = new bootstrap__WEBPACK_IMPORTED_MODULE_1__.Modal(document.getElementById('deleteModal'));
    });
    function initErrors() {
      return {
        email: '',
        old_password: '',
        password: '',
        password_confirmation: '',
        country: '',
        currency: '',
        holder_name: '',
        bank_name: '',
        routing_number: '',
        account_number: '',
        iban: ''
      };
    }
    function initBankForm() {
      country.value = bank.value && bank.value.country || '';
      currency.value = bank.value && bank.value.currency || '';
      holder_name.value = bank.value && bank.value.holder_name || '';
      bank_name.value = bank.value && bank.value.bank_name || '';
      routing_number.value = bank.value && bank.value.routing_number || '';
      account_number.value = bank.value && bank.value.account_number || '';
      iban.value = bank.value && bank.value.iban || '';
    }
    var updateAccount = function updateAccount() {
      loadingAccount.value = true;
      var payload = {
        email: email.value
      };
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__["default"].updateAccount(payload).then(function () {
        store.dispatch('updateUser', payload);
        updatedAccount.value = true;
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
        return loadingAccount.value = false;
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
      var payload = {
        old_password: old_password.value,
        password: password.value,
        password_confirmation: password_confirmation.value
      };
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__["default"].updatePassword(payload).then(function () {
        updatedPassword.value = true;
      })["catch"](function (_ref4) {
        var response = _ref4.response;
        if (response && response.data) {
          var bag = initErrors(),
            errors = response.data.errors;
          for (var field in errors) {
            bag[field] = errors[field][0];
          }
          error_bag.value = bag;
        }
      })["finally"](function () {
        return loadingPassword.value = false;
      });
    };
    var submitBank = function submitBank() {
      loadingBank.value = true;
      var payload = {
        country: country.value,
        currency: currency.value,
        holder_name: holder_name.value,
        bank_name: bank_name.value,
        routing_number: routing_number.value,
        account_number: account_number.value,
        iban: iban.value
      };
      (bank.value && _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__["default"].updateBank(payload) || _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__["default"].addBank(payload)).then(function () {
        deletedBank.value = false;
        if (bank.value) updatedBank.value = true;else addedBank.value = true;
        bank.value = payload;
        bankModal.hide();
      })["catch"](function (_ref5) {
        var response = _ref5.response;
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
        return loadingBank.value = false;
      });
    };
    var deleteBank = function deleteBank() {
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__["default"].deleteBank().then(function () {
        addedBank.value = updatedBank.value = false;
        deletedBank.value = true;
        bank.value = null;
        initBankForm();
      });
    };
    var closeAccount = function closeAccount() {
      if ((subscription.value || {}).active) {
        deleteModal.hide();
        return;
      }
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__["default"].closeAccount()["finally"](function () {
        return deleteModal.hide();
      });
    };
    var gotoContact = function gotoContact() {
      cancelModal.hide();
      router.push({
        name: 'feedback'
      });
    };
    var cancelSubscription = function cancelSubscription() {
      loading.value = true;
      _axios_request_user_auth__WEBPACK_IMPORTED_MODULE_3__["default"].cancelSubscription().then(function (_ref6) {
        var data = _ref6.data;
        loading.value = false;
        store.dispatch('updateUser', {
          subscription: _objectSpread(_objectSpread({}, subscription.value), {}, {
            active: false
          })
        });
        canceled.value = true;
      })["finally"](function () {
        return cancelModal.hide();
      });
    };
    var __returned__ = {
      store: store,
      router: router,
      loading: loading,
      canceled: canceled,
      subscription: subscription,
      free_follow_limit: free_follow_limit,
      loadingAccount: loadingAccount,
      updatedAccount: updatedAccount,
      email: email,
      validatedAccount: validatedAccount,
      loadingPassword: loadingPassword,
      updatedPassword: updatedPassword,
      old_password: old_password,
      password: password,
      password_confirmation: password_confirmation,
      validatedPassword: validatedPassword,
      loadingBank: loadingBank,
      addedBank: addedBank,
      updatedBank: updatedBank,
      deletedBank: deletedBank,
      bank: bank,
      get bankModal() {
        return bankModal;
      },
      set bankModal(v) {
        bankModal = v;
      },
      country: country,
      currency: currency,
      holder_name: holder_name,
      bank_name: bank_name,
      routing_number: routing_number,
      account_number: account_number,
      iban: iban,
      validatedBank: validatedBank,
      get cancelModal() {
        return cancelModal;
      },
      set cancelModal(v) {
        cancelModal = v;
      },
      get deleteModal() {
        return deleteModal;
      },
      set deleteModal(v) {
        deleteModal = v;
      },
      error_bag: error_bag,
      initErrors: initErrors,
      initBankForm: initBankForm,
      updateAccount: updateAccount,
      checkPassword: checkPassword,
      updatePassword: updatePassword,
      submitBank: submitBank,
      deleteBank: deleteBank,
      closeAccount: closeAccount,
      gotoContact: gotoContact,
      cancelSubscription: cancelSubscription,
      ref: vue__WEBPACK_IMPORTED_MODULE_0__.ref,
      computed: vue__WEBPACK_IMPORTED_MODULE_0__.computed,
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
      get formattedDate() {
        return _lib_helpers__WEBPACK_IMPORTED_MODULE_2__.formattedDate;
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

var _hoisted_1 = {
  key: 0,
  "class": "alert alert-success"
};
var _hoisted_2 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h3", {
  "class": "mb-4"
}, "Settings", -1 /* HOISTED */);
var _hoisted_3 = {
  "class": "row"
};
var _hoisted_4 = {
  "class": "col-sm-8 col-md-7 col-lg-6"
};
var _hoisted_5 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", null, "Account", -1 /* HOISTED */);
var _hoisted_6 = {
  key: 0
};
var _hoisted_7 = {
  key: 1
};
var _hoisted_8 = {
  key: 0,
  "class": "text-success fw-bold"
};
var _hoisted_9 = {
  key: 1,
  "class": "text-danger fw-bold"
};
var _hoisted_10 = {
  key: 0
};
var _hoisted_11 = {
  key: 0
};
var _hoisted_12 = {
  "class": "text-muted small"
};
var _hoisted_13 = {
  key: 1
};
var _hoisted_14 = {
  "class": "text-muted small mb-1"
};
var _hoisted_15 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Click below to make sure you don't lose your unlimited follows!", -1 /* HOISTED */);
var _hoisted_16 = {
  key: 2,
  "class": "btn btn-default",
  "data-bs-toggle": "modal",
  "data-bs-target": "#cancelBillModel"
};
var _hoisted_17 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("hr", null, null, -1 /* HOISTED */);
var _hoisted_18 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", {
  "class": "mb-3"
}, "Account Information", -1 /* HOISTED */);
var _hoisted_19 = {
  key: 0,
  "class": "alert alert-success alert-dismissible message"
};
var _hoisted_20 = {
  "class": "mb-3"
};
var _hoisted_21 = {
  "for": "email",
  "class": "invalid-feedback mt-0"
};
var _hoisted_22 = ["disabled"];
var _hoisted_23 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("hr", null, null, -1 /* HOISTED */);
var _hoisted_24 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", {
  "class": "mb-3"
}, "Change Password", -1 /* HOISTED */);
var _hoisted_25 = {
  key: 0,
  "class": "alert alert-success alert-dismissible message"
};
var _hoisted_26 = {
  "class": "mb-3"
};
var _hoisted_27 = {
  "for": "old-password",
  "class": "invalid-feedback mt-0"
};
var _hoisted_28 = {
  "class": "mb-3"
};
var _hoisted_29 = {
  "for": "new-password",
  "class": "invalid-feedback mt-0"
};
var _hoisted_30 = {
  "class": "mb-3"
};
var _hoisted_31 = {
  "for": "confirm-password",
  "class": "invalid-feedback mt-0"
};
var _hoisted_32 = ["disabled"];
var _hoisted_33 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("hr", null, null, -1 /* HOISTED */);
var _hoisted_34 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", null, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("Bank Information "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", {
  "class": "text-muted small"
}, "(for referral income payouts)")], -1 /* HOISTED */);
var _hoisted_35 = {
  key: 0,
  "class": "alert alert-success alert-dismissible message"
};
var _hoisted_36 = {
  key: 1,
  "class": "alert alert-success alert-dismissible message"
};
var _hoisted_37 = {
  key: 2,
  "class": "alert alert-warning alert-dismissible message"
};
var _hoisted_38 = {
  key: 3,
  "class": "border p-2 mb-3"
};
var _hoisted_39 = {
  "class": "fw-bold"
};
var _hoisted_40 = {
  "class": "mb-0"
};
var _hoisted_41 = {
  "class": "ms-2"
};
var _hoisted_42 = {
  "class": "ms-2"
};
var _hoisted_43 = {
  "class": "ms-2"
};
var _hoisted_44 = {
  "class": "btn btn-primary",
  "data-bs-toggle": "modal",
  "data-bs-target": "#bankModal"
};
var _hoisted_45 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("hr", null, null, -1 /* HOISTED */);
var _hoisted_46 = {
  "class": "d-flex justify-content-between"
};
var _hoisted_47 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  "class": "btn btn-danger",
  "data-bs-toggle": "modal",
  "data-bs-target": "#deleteModal"
}, "Delete Account", -1 /* HOISTED */);
var _hoisted_48 = {
  id: "cancelBillModel",
  "class": "modal fade"
};
var _hoisted_49 = {
  "class": "modal-dialog modal-dialog-centered"
};
var _hoisted_50 = {
  key: 0,
  "class": "modal-content"
};
var _hoisted_51 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "modal-header"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", {
  "class": "modal-title fw-normal"
}, "Cancel Subscription"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn-close",
  "data-bs-dismiss": "modal"
})], -1 /* HOISTED */);
var _hoisted_52 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Are you sure you want to cancel your current subscription? You will lose your current subscription discount!", -1 /* HOISTED */);
var _hoisted_53 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn btn-light",
  "data-bs-dismiss": "modal"
}, "No", -1 /* HOISTED */);
var _hoisted_54 = {
  id: "bankModal",
  "class": "modal fade"
};
var _hoisted_55 = {
  "class": "modal-dialog modal-dialog-centered"
};
var _hoisted_56 = {
  "class": "modal-content"
};
var _hoisted_57 = {
  "class": "modal-header"
};
var _hoisted_58 = {
  "class": "modal-title"
};
var _hoisted_59 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn-close",
  "data-bs-dismiss": "modal"
}, null, -1 /* HOISTED */);
var _hoisted_60 = {
  "class": "modal-body"
};
var _hoisted_61 = {
  "class": "mb-3"
};
var _hoisted_62 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "country"
}, "Country of Bank Account", -1 /* HOISTED */);
var _hoisted_63 = {
  "for": "country",
  "class": "invalid-feedback mt-0"
};
var _hoisted_64 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", {
  "class": "text-muted small mb-0"
}, " We will convert funds to the local currency of that country ", -1 /* HOISTED */);
var _hoisted_65 = {
  "class": "mb-3"
};
var _hoisted_66 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "currency"
}, "Currency", -1 /* HOISTED */);
var _hoisted_67 = {
  "for": "currency",
  "class": "invalid-feedback mt-0"
};
var _hoisted_68 = {
  "class": "mb-3"
};
var _hoisted_69 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "holder_name"
}, "Full name of the account holder", -1 /* HOISTED */);
var _hoisted_70 = {
  "for": "holder_name",
  "class": "invalid-feedback mt-0"
};
var _hoisted_71 = {
  "class": "mb-3"
};
var _hoisted_72 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "bank_name"
}, "Bank Name", -1 /* HOISTED */);
var _hoisted_73 = {
  "for": "bank_name",
  "class": "invalid-feedback mt-0"
};
var _hoisted_74 = {
  "class": "mb-3"
};
var _hoisted_75 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "routing_number"
}, "ACH Routing Number / Sort Code", -1 /* HOISTED */);
var _hoisted_76 = {
  "for": "routing_number",
  "class": "invalid-feedback mt-0"
};
var _hoisted_77 = {
  "class": "mb-3"
};
var _hoisted_78 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "account_number"
}, "Account Number", -1 /* HOISTED */);
var _hoisted_79 = {
  "for": "account_number",
  "class": "invalid-feedback mt-0"
};
var _hoisted_80 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "mb-3"
}, " Or ", -1 /* HOISTED */);
var _hoisted_81 = {
  "class": "mb-3"
};
var _hoisted_82 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", {
  "for": "iban"
}, "IBAN", -1 /* HOISTED */);
var _hoisted_83 = {
  "for": "iban",
  "class": "invalid-feedback mt-0"
};
var _hoisted_84 = {
  "class": "modal-footer d-flex justify-content-between"
};
var _hoisted_85 = ["disabled"];
var _hoisted_86 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn btn-light",
  "data-bs-dismiss": "modal"
}, " Cancel ", -1 /* HOISTED */);
var _hoisted_87 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "modal-header"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", {
  "class": "modal-title"
}, "Delete Account"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn-close",
  "data-bs-dismiss": "modal"
})], -1 /* HOISTED */);
var _hoisted_88 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
  "class": "modal-body"
}, " Are you sure to close your account? ", -1 /* HOISTED */);
var _hoisted_89 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
  type: "button",
  "class": "btn btn-light",
  "data-bs-dismiss": "modal"
}, "No", -1 /* HOISTED */);

function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _component_font_awesome_icon = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("font-awesome-icon");
  var _component_loading_view = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("loading-view");
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [$setup.canceled ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_1, " Your subscription has been canceled. ")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), _hoisted_2, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_3, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_4, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [_hoisted_5, !$setup.subscription ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_6, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, "Free Account, limited to " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.free_follow_limit) + " follows.", 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-primary",
    onClick: _cache[0] || (_cache[0] = function ($event) {
      return $setup.router.push({
        name: 'upgrade'
      });
    })
  }, " UPGRADE TO UNLIMITED ")])) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_7, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h5", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Unlimited Follows - "), $setup.subscription.active ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_8, "Active")) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("span", _hoisted_9, "Canceled"))]), $setup.subscription.price ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_10, [$setup.subscription.active ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_11, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_12, " Next Rebill, on " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formattedDate($setup.subscription.expires_on)) + " - $" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.subscription.price), 1 /* TEXT */)])) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_13, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_14, " Unlimited ends, on " + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.formattedDate($setup.subscription.expires_on)), 1 /* TEXT */), _hoisted_15])), $setup.subscription.active ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("button", _hoisted_16, " Cancel My Subscription ")) : ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("button", {
    key: 3,
    "class": "btn btn-primary",
    onClick: _cache[1] || (_cache[1] = function ($event) {
      return $setup.router.push({
        name: 'upgrade'
      });
    })
  }, " Renew subscription "))])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]))]), _hoisted_17, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [_hoisted_18, $setup.updatedAccount ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_19, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Your account information has been updated. "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn-close",
    onClick: _cache[2] || (_cache[2] = function ($event) {
      return $setup.updatedAccount = false;
    })
  })])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_20, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "email",
    id: "email",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.email
    }]),
    "onUpdate:modelValue": _cache[3] || (_cache[3] = function ($event) {
      return $setup.email = $event;
    }),
    onInput: _cache[4] || (_cache[4] = function ($event) {
      return $setup.error_bag.email = '';
    }),
    placeholder: "Email"
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.email]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_21, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.email), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-default",
    disabled: !$setup.validatedAccount,
    onClick: $setup.updateAccount
  }, " Save details ", 8 /* PROPS */, _hoisted_22)]), _hoisted_23, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [_hoisted_24, $setup.updatedPassword ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_25, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Your password has been updated. "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn-close",
    onClick: _cache[5] || (_cache[5] = function ($event) {
      return $setup.updatedPassword = false;
    })
  })])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_26, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "password",
    id: "old-password",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.old_password
    }]),
    "onUpdate:modelValue": _cache[6] || (_cache[6] = function ($event) {
      return $setup.old_password = $event;
    }),
    onInput: _cache[7] || (_cache[7] = function ($event) {
      return $setup.error_bag.old_password = '';
    }),
    placeholder: "Old password"
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.old_password]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_27, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.old_password), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_28, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "password",
    id: "new-password",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.password
    }]),
    "onUpdate:modelValue": _cache[8] || (_cache[8] = function ($event) {
      return $setup.password = $event;
    }),
    onInput: $setup.checkPassword,
    placeholder: "New password"
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.password]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_29, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.password), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_30, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    type: "password",
    id: "confirm-password",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.password_confirmation
    }]),
    "onUpdate:modelValue": _cache[9] || (_cache[9] = function ($event) {
      return $setup.password_confirmation = $event;
    }),
    onInput: $setup.checkPassword,
    placeholder: "Confirm password"
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.password_confirmation]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_31, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.password_confirmation), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-default",
    disabled: !$setup.validatedPassword,
    onClick: $setup.updatePassword
  }, " Update password ", 8 /* PROPS */, _hoisted_32)]), _hoisted_33, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", null, [_hoisted_34, $setup.addedBank ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_35, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Your bank information has been added. "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn-close",
    onClick: _cache[10] || (_cache[10] = function ($event) {
      return $setup.addedBank = false;
    })
  })])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $setup.updatedBank ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_36, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Your bank information has been updated. "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn-close",
    onClick: _cache[11] || (_cache[11] = function ($event) {
      return $setup.updatedBank = false;
    })
  })])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $setup.deletedBank ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_37, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Your bank information has been deleted. "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn-close",
    onClick: _cache[12] || (_cache[12] = function ($event) {
      return $setup.deletedBank = false;
    })
  })])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), $setup.bank ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_38, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_39, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.bank.holder_name), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", _hoisted_40, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_font_awesome_icon, {
    icon: "building-columns"
  }), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_41, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.bank.bank_name), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(", "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_42, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.bank.currency), 1 /* TEXT */), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(", "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("span", _hoisted_43, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.bank.account_number), 1 /* TEXT */)])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", _hoisted_44, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.bank && 'Edit' || 'Add') + " Bank ", 1 /* TEXT */), $setup.bank ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("button", {
    key: 4,
    "class": "btn btn-danger ms-3",
    onClick: $setup.deleteBank
  }, "Delete")) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)]), _hoisted_45, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_46, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    "class": "btn btn-default",
    onClick: _cache[13] || (_cache[13] = function ($event) {
      return $setup.router.push({
        name: 'logout'
      });
    })
  }, "Logout"), _hoisted_47])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_48, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_49, [($setup.subscription || {}).active ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)("div", _hoisted_50, [_hoisted_51, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "modal-body"
  }, [_hoisted_52, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("p", null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)("If you are having any issues or have ideas for additional features we could add to improve this tool for you please "), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("a", {
    href: "javascript:void(0)",
    "class": "text-primary text-decoration-none",
    onClick: $setup.gotoContact
  }, "contact us")])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "modal-footer d-flex justify-content-between"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn btn-default",
    onClick: $setup.cancelSubscription
  }, "Yes - Cancel my subscription"), _hoisted_53])])) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_54, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_55, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_56, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_57, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("h4", _hoisted_58, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.bank && 'Update' || 'Add') + " Bank information", 1 /* TEXT */), _hoisted_59]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_60, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_61, [_hoisted_62, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    id: "country",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.country
    }]),
    "onUpdate:modelValue": _cache[14] || (_cache[14] = function ($event) {
      return $setup.country = $event;
    }),
    onInput: _cache[15] || (_cache[15] = function ($event) {
      return $setup.error_bag.country = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.country]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_63, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.country), 1 /* TEXT */), _hoisted_64]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_65, [_hoisted_66, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    id: "currency",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.currency
    }]),
    "onUpdate:modelValue": _cache[16] || (_cache[16] = function ($event) {
      return $setup.currency = $event;
    }),
    onInput: _cache[17] || (_cache[17] = function ($event) {
      return $setup.error_bag.currency = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.currency]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_67, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.currency), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_68, [_hoisted_69, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    id: "holder_name",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.holder_name
    }]),
    "onUpdate:modelValue": _cache[18] || (_cache[18] = function ($event) {
      return $setup.holder_name = $event;
    }),
    onInput: _cache[19] || (_cache[19] = function ($event) {
      return $setup.error_bag.holder_name = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.holder_name]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_70, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.holder_name), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_71, [_hoisted_72, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    id: "bank_name",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.bank_name
    }]),
    "onUpdate:modelValue": _cache[20] || (_cache[20] = function ($event) {
      return $setup.bank_name = $event;
    }),
    onInput: _cache[21] || (_cache[21] = function ($event) {
      return $setup.error_bag.bank_name = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.bank_name]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_73, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.bank_name), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_74, [_hoisted_75, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    id: "routing_number",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.routing_number
    }]),
    "onUpdate:modelValue": _cache[22] || (_cache[22] = function ($event) {
      return $setup.routing_number = $event;
    }),
    onInput: _cache[23] || (_cache[23] = function ($event) {
      return $setup.error_bag.routing_number = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.routing_number]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_76, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.routing_number), 1 /* TEXT */)]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_77, [_hoisted_78, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    id: "account_number",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.account_number
    }]),
    "onUpdate:modelValue": _cache[24] || (_cache[24] = function ($event) {
      return $setup.account_number = $event;
    }),
    onInput: _cache[25] || (_cache[25] = function ($event) {
      return $setup.error_bag.account_number = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.account_number]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_79, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.account_number), 1 /* TEXT */)]), _hoisted_80, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_81, [_hoisted_82, (0,vue__WEBPACK_IMPORTED_MODULE_0__.withDirectives)((0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("input", {
    id: "iban",
    "class": (0,vue__WEBPACK_IMPORTED_MODULE_0__.normalizeClass)(["form-control", {
      'is-invalid': $setup.error_bag.iban
    }]),
    "onUpdate:modelValue": _cache[26] || (_cache[26] = function ($event) {
      return $setup.iban = $event;
    }),
    onInput: _cache[27] || (_cache[27] = function ($event) {
      return $setup.error_bag.iban = '';
    })
  }, null, 34 /* CLASS, HYDRATE_EVENTS */), [[vue__WEBPACK_IMPORTED_MODULE_0__.vModelText, $setup.iban]]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("label", _hoisted_83, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error_bag.iban), 1 /* TEXT */)])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", _hoisted_84, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn btn-primary",
    disabled: !$setup.validatedBank,
    onClick: $setup.submitBank
  }, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.bank && 'Update' || 'Add'), 9 /* TEXT, PROPS */, _hoisted_85), _hoisted_86])])])]), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    id: "deleteModal",
    "class": "modal fade"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "modal-dialog modal-dialog-centered"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "modal-content"
  }, [_hoisted_87, _hoisted_88, (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("div", {
    "class": "modal-footer d-flex justify-content-between"
  }, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)("button", {
    type: "button",
    "class": "btn btn-danger",
    onClick: $setup.closeAccount
  }, "Yes"), _hoisted_89])])])]), $setup.loading ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(_component_loading_view, {
    key: 1
  })) : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("v-if", true)], 64 /* STABLE_FRAGMENT */);
}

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