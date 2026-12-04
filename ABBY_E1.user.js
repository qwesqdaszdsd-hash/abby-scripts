// ==UserScript==
// @name         ABBY E1 v0.3.17.57 — PvP, Relog GUI and Return tab
// @namespace    abby.e1.single-encounter-pvp-review
// @version      0.3.17.108
// @description  Standalone E1 relay and Automatic PvP with a styled panel; PvP OFF by default. Adds a Return tab: Town / Back buttons and automatic heal + return to E1 after death.
// @match        https://*.margonem.pl/*
// @match        http://*.margonem.pl/*
// @updateURL    https://raw.githubusercontent.com/qwesqdaszdsd-hash/abby-scripts/main/ABBY_E1.user.js
// @downloadURL  https://raw.githubusercontent.com/qwesqdaszdsd-hash/abby-scripts/main/ABBY_E1.user.js
// @run-at       document-idle
// @grant        unsafeWindow
// @grant        GM_xmlhttpRequest
// @connect      discord.com
// @connect      hc-ping.com
// @connect      ntfy.sh
// @connect      127.0.0.1
// @connect      localhost
// @connect      discordapp.com
// ==/UserScript==
(() => {
  'use strict';
  const PAGE = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const existingNames=['ABBY_E1_UNIVERSAL_V03141','ABBY_E1_UNIVERSAL_V0314','ABBY_E1_UNIVERSAL_V0313','ABBY_E1_UNIVERSAL_V0312','ABBY_E1_UNIVERSAL_V0311','ABBY_E1_UNIVERSAL_V0310','ABBY_E1_UNIVERSAL_V039','ABBY_E1_UNIVERSAL_V038','ABBY_E2_HUNTER_V013','ABBY_UNIVERSAL_COMBINED_V090','ABBY_UNIVERSAL_STAGE4_V040','ABBY_WORLD_LIVE','ABBY_FARM'];
  if(existingNames.some(k=>k in PAGE))throw Error('ABBY_STANDALONE_CONFLICT_HOLD');
  let standaloneSessionAuthorized=false,standaloneSessionIdentity=null;
  function standaloneSessionKey(){const account=String(E()?.hero?.d?.account??''),character=heroId();return /^[1-9][0-9]*$/.test(account)&&/^[1-9][0-9]*$/.test(character)?JSON.stringify([account,character,location.hostname]):null;}
/* Acorn license: - Acorn, located at deps/acorn, is licensed as follows:
  """
    MIT License

    Copyright (C) 2012-2022 by various contributors (see AUTHORS)

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in
    all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
    THE SOFTWARE.
  """
 */
const ABBY_ACORN=(()=>{const module={exports:{}};const exports=module.exports;
(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.acorn = {}));
})(this, (function (exports) { 'use strict';

  // This file was generated. Do not modify manually!
  var astralIdentifierCodes = [509, 0, 227, 0, 150, 4, 294, 9, 1368, 2, 2, 1, 6, 3, 41, 2, 5, 0, 166, 1, 574, 3, 9, 9, 7, 9, 32, 4, 318, 1, 78, 5, 71, 10, 50, 3, 123, 2, 54, 14, 32, 10, 3, 1, 11, 3, 46, 10, 8, 0, 46, 9, 7, 2, 37, 13, 2, 9, 6, 1, 45, 0, 13, 2, 49, 13, 9, 3, 2, 11, 83, 11, 7, 0, 3, 0, 158, 11, 6, 9, 7, 3, 56, 1, 2, 6, 3, 1, 3, 2, 10, 0, 11, 1, 3, 6, 4, 4, 68, 8, 2, 0, 3, 0, 2, 3, 2, 4, 2, 0, 15, 1, 83, 17, 10, 9, 5, 0, 82, 19, 13, 9, 214, 6, 3, 8, 28, 1, 83, 16, 16, 9, 82, 12, 9, 9, 7, 19, 58, 14, 5, 9, 243, 14, 166, 9, 71, 5, 2, 1, 3, 3, 2, 0, 2, 1, 13, 9, 120, 6, 3, 6, 4, 0, 29, 9, 41, 6, 2, 3, 9, 0, 10, 10, 47, 15, 199, 7, 137, 9, 54, 7, 2, 7, 17, 9, 57, 21, 2, 13, 123, 5, 4, 0, 2, 1, 2, 6, 2, 0, 9, 9, 49, 4, 2, 1, 2, 4, 9, 9, 55, 9, 266, 3, 10, 1, 2, 0, 49, 6, 4, 4, 14, 10, 5350, 0, 7, 14, 11465, 27, 2343, 9, 87, 9, 39, 4, 60, 6, 26, 9, 535, 9, 470, 0, 2, 54, 8, 3, 82, 0, 12, 1, 19628, 1, 4178, 9, 519, 45, 3, 22, 543, 4, 4, 5, 9, 7, 3, 6, 31, 3, 149, 2, 1418, 49, 513, 54, 5, 49, 9, 0, 15, 0, 23, 4, 2, 14, 1361, 6, 2, 16, 3, 6, 2, 1, 2, 4, 101, 0, 161, 6, 10, 9, 357, 0, 62, 13, 499, 13, 245, 1, 2, 9, 233, 0, 3, 0, 8, 1, 6, 0, 475, 6, 110, 6, 6, 9, 4759, 9, 787719, 239];

  // This file was generated. Do not modify manually!
  var astralIdentifierStartCodes = [0, 11, 2, 25, 2, 18, 2, 1, 2, 14, 3, 13, 35, 122, 70, 52, 268, 28, 4, 48, 48, 31, 14, 29, 6, 37, 11, 29, 3, 35, 5, 7, 2, 4, 43, 157, 19, 35, 5, 35, 5, 39, 9, 51, 13, 10, 2, 14, 2, 6, 2, 1, 2, 10, 2, 14, 2, 6, 2, 1, 4, 51, 13, 310, 10, 21, 11, 7, 25, 5, 2, 41, 2, 8, 70, 5, 3, 0, 2, 43, 2, 1, 4, 0, 3, 22, 11, 22, 10, 30, 66, 18, 2, 1, 11, 21, 11, 25, 7, 25, 39, 55, 7, 1, 65, 0, 16, 3, 2, 2, 2, 28, 43, 28, 4, 28, 36, 7, 2, 27, 28, 53, 11, 21, 11, 18, 14, 17, 111, 72, 56, 50, 14, 50, 14, 35, 39, 27, 10, 22, 251, 41, 7, 1, 17, 5, 57, 28, 11, 0, 9, 21, 43, 17, 47, 20, 28, 22, 13, 52, 58, 1, 3, 0, 14, 44, 33, 24, 27, 35, 30, 0, 3, 0, 9, 34, 4, 0, 13, 47, 15, 3, 22, 0, 2, 0, 36, 17, 2, 24, 20, 1, 64, 6, 2, 0, 2, 3, 2, 14, 2, 9, 8, 46, 39, 7, 3, 1, 3, 21, 2, 6, 2, 1, 2, 4, 4, 0, 19, 0, 13, 4, 31, 9, 2, 0, 3, 0, 2, 37, 2, 0, 26, 0, 2, 0, 45, 52, 19, 3, 21, 2, 31, 47, 21, 1, 2, 0, 185, 46, 42, 3, 37, 47, 21, 0, 60, 42, 14, 0, 72, 26, 38, 6, 186, 43, 117, 63, 32, 7, 3, 0, 3, 7, 2, 1, 2, 23, 16, 0, 2, 0, 95, 7, 3, 38, 17, 0, 2, 0, 29, 0, 11, 39, 8, 0, 22, 0, 12, 45, 20, 0, 19, 72, 200, 32, 32, 8, 2, 36, 18, 0, 50, 29, 113, 6, 2, 1, 2, 37, 22, 0, 26, 5, 2, 1, 2, 31, 15, 0, 24, 43, 261, 18, 16, 0, 2, 12, 2, 33, 125, 0, 80, 921, 103, 110, 18, 195, 2637, 96, 16, 1071, 18, 5, 26, 3994, 6, 582, 6842, 29, 1763, 568, 8, 30, 18, 78, 18, 29, 19, 47, 17, 3, 32, 20, 6, 18, 433, 44, 212, 63, 33, 24, 3, 24, 45, 74, 6, 0, 67, 12, 65, 1, 2, 0, 15, 4, 10, 7381, 42, 31, 98, 114, 8702, 3, 2, 6, 2, 1, 2, 290, 16, 0, 30, 2, 3, 0, 15, 3, 9, 395, 2309, 106, 6, 12, 4, 8, 8, 9, 5991, 84, 2, 70, 2, 1, 3, 0, 3, 1, 3, 3, 2, 11, 2, 0, 2, 6, 2, 64, 2, 3, 3, 7, 2, 6, 2, 27, 2, 3, 2, 4, 2, 0, 4, 6, 2, 339, 3, 24, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 7, 1845, 30, 7, 5, 262, 61, 147, 44, 11, 6, 17, 0, 322, 29, 19, 43, 485, 27, 229, 29, 3, 0, 208, 30, 2, 2, 2, 1, 2, 6, 3, 4, 10, 1, 225, 6, 2, 3, 2, 1, 2, 14, 2, 196, 60, 67, 8, 0, 1205, 3, 2, 26, 2, 1, 2, 0, 3, 0, 2, 9, 2, 3, 2, 0, 2, 0, 7, 0, 5, 0, 2, 0, 2, 0, 2, 2, 2, 1, 2, 0, 3, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 1, 2, 0, 3, 3, 2, 6, 2, 3, 2, 3, 2, 0, 2, 9, 2, 16, 6, 2, 2, 4, 2, 16, 4421, 42719, 33, 4381, 3, 5773, 3, 7472, 16, 621, 2467, 541, 1507, 4938, 6, 8489];

  // This file was generated. Do not modify manually!
  var nonASCIIidentifierChars = "\u200c\u200d\xb7\u0300-\u036f\u0387\u0483-\u0487\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u0610-\u061a\u064b-\u0669\u0670\u06d6-\u06dc\u06df-\u06e4\u06e7\u06e8\u06ea-\u06ed\u06f0-\u06f9\u0711\u0730-\u074a\u07a6-\u07b0\u07c0-\u07c9\u07eb-\u07f3\u07fd\u0816-\u0819\u081b-\u0823\u0825-\u0827\u0829-\u082d\u0859-\u085b\u0897-\u089f\u08ca-\u08e1\u08e3-\u0903\u093a-\u093c\u093e-\u094f\u0951-\u0957\u0962\u0963\u0966-\u096f\u0981-\u0983\u09bc\u09be-\u09c4\u09c7\u09c8\u09cb-\u09cd\u09d7\u09e2\u09e3\u09e6-\u09ef\u09fe\u0a01-\u0a03\u0a3c\u0a3e-\u0a42\u0a47\u0a48\u0a4b-\u0a4d\u0a51\u0a66-\u0a71\u0a75\u0a81-\u0a83\u0abc\u0abe-\u0ac5\u0ac7-\u0ac9\u0acb-\u0acd\u0ae2\u0ae3\u0ae6-\u0aef\u0afa-\u0aff\u0b01-\u0b03\u0b3c\u0b3e-\u0b44\u0b47\u0b48\u0b4b-\u0b4d\u0b55-\u0b57\u0b62\u0b63\u0b66-\u0b6f\u0b82\u0bbe-\u0bc2\u0bc6-\u0bc8\u0bca-\u0bcd\u0bd7\u0be6-\u0bef\u0c00-\u0c04\u0c3c\u0c3e-\u0c44\u0c46-\u0c48\u0c4a-\u0c4d\u0c55\u0c56\u0c62\u0c63\u0c66-\u0c6f\u0c81-\u0c83\u0cbc\u0cbe-\u0cc4\u0cc6-\u0cc8\u0cca-\u0ccd\u0cd5\u0cd6\u0ce2\u0ce3\u0ce6-\u0cef\u0cf3\u0d00-\u0d03\u0d3b\u0d3c\u0d3e-\u0d44\u0d46-\u0d48\u0d4a-\u0d4d\u0d57\u0d62\u0d63\u0d66-\u0d6f\u0d81-\u0d83\u0dca\u0dcf-\u0dd4\u0dd6\u0dd8-\u0ddf\u0de6-\u0def\u0df2\u0df3\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\u0e50-\u0e59\u0eb1\u0eb4-\u0ebc\u0ec8-\u0ece\u0ed0-\u0ed9\u0f18\u0f19\u0f20-\u0f29\u0f35\u0f37\u0f39\u0f3e\u0f3f\u0f71-\u0f84\u0f86\u0f87\u0f8d-\u0f97\u0f99-\u0fbc\u0fc6\u102b-\u103e\u1040-\u1049\u1056-\u1059\u105e-\u1060\u1062-\u1064\u1067-\u106d\u1071-\u1074\u1082-\u108d\u108f-\u109d\u135d-\u135f\u1369-\u1371\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17b4-\u17d3\u17dd\u17e0-\u17e9\u180b-\u180d\u180f-\u1819\u18a9\u1920-\u192b\u1930-\u193b\u1946-\u194f\u19d0-\u19da\u1a17-\u1a1b\u1a55-\u1a5e\u1a60-\u1a7c\u1a7f-\u1a89\u1a90-\u1a99\u1ab0-\u1abd\u1abf-\u1add\u1ae0-\u1aeb\u1b00-\u1b04\u1b34-\u1b44\u1b50-\u1b59\u1b6b-\u1b73\u1b80-\u1b82\u1ba1-\u1bad\u1bb0-\u1bb9\u1be6-\u1bf3\u1c24-\u1c37\u1c40-\u1c49\u1c50-\u1c59\u1cd0-\u1cd2\u1cd4-\u1ce8\u1ced\u1cf4\u1cf7-\u1cf9\u1dc0-\u1dff\u200c\u200d\u203f\u2040\u2054\u20d0-\u20dc\u20e1\u20e5-\u20f0\u2cef-\u2cf1\u2d7f\u2de0-\u2dff\u302a-\u302f\u3099\u309a\u30fb\ua620-\ua629\ua66f\ua674-\ua67d\ua69e\ua69f\ua6f0\ua6f1\ua802\ua806\ua80b\ua823-\ua827\ua82c\ua880\ua881\ua8b4-\ua8c5\ua8d0-\ua8d9\ua8e0-\ua8f1\ua8ff-\ua909\ua926-\ua92d\ua947-\ua953\ua980-\ua983\ua9b3-\ua9c0\ua9d0-\ua9d9\ua9e5\ua9f0-\ua9f9\uaa29-\uaa36\uaa43\uaa4c\uaa4d\uaa50-\uaa59\uaa7b-\uaa7d\uaab0\uaab2-\uaab4\uaab7\uaab8\uaabe\uaabf\uaac1\uaaeb-\uaaef\uaaf5\uaaf6\uabe3-\uabea\uabec\uabed\uabf0-\uabf9\ufb1e\ufe00-\ufe0f\ufe20-\ufe2f\ufe33\ufe34\ufe4d-\ufe4f\uff10-\uff19\uff3f\uff65";

  // This file was generated. Do not modify manually!
  var nonASCIIidentifierStartChars = "\xaa\xb5\xba\xc0-\xd6\xd8-\xf6\xf8-\u02c1\u02c6-\u02d1\u02e0-\u02e4\u02ec\u02ee\u0370-\u0374\u0376\u0377\u037a-\u037d\u037f\u0386\u0388-\u038a\u038c\u038e-\u03a1\u03a3-\u03f5\u03f7-\u0481\u048a-\u052f\u0531-\u0556\u0559\u0560-\u0588\u05d0-\u05ea\u05ef-\u05f2\u0620-\u064a\u066e\u066f\u0671-\u06d3\u06d5\u06e5\u06e6\u06ee\u06ef\u06fa-\u06fc\u06ff\u0710\u0712-\u072f\u074d-\u07a5\u07b1\u07ca-\u07ea\u07f4\u07f5\u07fa\u0800-\u0815\u081a\u0824\u0828\u0840-\u0858\u0860-\u086a\u0870-\u0887\u0889-\u088f\u08a0-\u08c9\u0904-\u0939\u093d\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098c\u098f\u0990\u0993-\u09a8\u09aa-\u09b0\u09b2\u09b6-\u09b9\u09bd\u09ce\u09dc\u09dd\u09df-\u09e1\u09f0\u09f1\u09fc\u0a05-\u0a0a\u0a0f\u0a10\u0a13-\u0a28\u0a2a-\u0a30\u0a32\u0a33\u0a35\u0a36\u0a38\u0a39\u0a59-\u0a5c\u0a5e\u0a72-\u0a74\u0a85-\u0a8d\u0a8f-\u0a91\u0a93-\u0aa8\u0aaa-\u0ab0\u0ab2\u0ab3\u0ab5-\u0ab9\u0abd\u0ad0\u0ae0\u0ae1\u0af9\u0b05-\u0b0c\u0b0f\u0b10\u0b13-\u0b28\u0b2a-\u0b30\u0b32\u0b33\u0b35-\u0b39\u0b3d\u0b5c\u0b5d\u0b5f-\u0b61\u0b71\u0b83\u0b85-\u0b8a\u0b8e-\u0b90\u0b92-\u0b95\u0b99\u0b9a\u0b9c\u0b9e\u0b9f\u0ba3\u0ba4\u0ba8-\u0baa\u0bae-\u0bb9\u0bd0\u0c05-\u0c0c\u0c0e-\u0c10\u0c12-\u0c28\u0c2a-\u0c39\u0c3d\u0c58-\u0c5a\u0c5c\u0c5d\u0c60\u0c61\u0c80\u0c85-\u0c8c\u0c8e-\u0c90\u0c92-\u0ca8\u0caa-\u0cb3\u0cb5-\u0cb9\u0cbd\u0cdc-\u0cde\u0ce0\u0ce1\u0cf1\u0cf2\u0d04-\u0d0c\u0d0e-\u0d10\u0d12-\u0d3a\u0d3d\u0d4e\u0d54-\u0d56\u0d5f-\u0d61\u0d7a-\u0d7f\u0d85-\u0d96\u0d9a-\u0db1\u0db3-\u0dbb\u0dbd\u0dc0-\u0dc6\u0e01-\u0e30\u0e32\u0e33\u0e40-\u0e46\u0e81\u0e82\u0e84\u0e86-\u0e8a\u0e8c-\u0ea3\u0ea5\u0ea7-\u0eb0\u0eb2\u0eb3\u0ebd\u0ec0-\u0ec4\u0ec6\u0edc-\u0edf\u0f00\u0f40-\u0f47\u0f49-\u0f6c\u0f88-\u0f8c\u1000-\u102a\u103f\u1050-\u1055\u105a-\u105d\u1061\u1065\u1066\u106e-\u1070\u1075-\u1081\u108e\u10a0-\u10c5\u10c7\u10cd\u10d0-\u10fa\u10fc-\u1248\u124a-\u124d\u1250-\u1256\u1258\u125a-\u125d\u1260-\u1288\u128a-\u128d\u1290-\u12b0\u12b2-\u12b5\u12b8-\u12be\u12c0\u12c2-\u12c5\u12c8-\u12d6\u12d8-\u1310\u1312-\u1315\u1318-\u135a\u1380-\u138f\u13a0-\u13f5\u13f8-\u13fd\u1401-\u166c\u166f-\u167f\u1681-\u169a\u16a0-\u16ea\u16ee-\u16f8\u1700-\u1711\u171f-\u1731\u1740-\u1751\u1760-\u176c\u176e-\u1770\u1780-\u17b3\u17d7\u17dc\u1820-\u1878\u1880-\u18a8\u18aa\u18b0-\u18f5\u1900-\u191e\u1950-\u196d\u1970-\u1974\u1980-\u19ab\u19b0-\u19c9\u1a00-\u1a16\u1a20-\u1a54\u1aa7\u1b05-\u1b33\u1b45-\u1b4c\u1b83-\u1ba0\u1bae\u1baf\u1bba-\u1be5\u1c00-\u1c23\u1c4d-\u1c4f\u1c5a-\u1c7d\u1c80-\u1c8a\u1c90-\u1cba\u1cbd-\u1cbf\u1ce9-\u1cec\u1cee-\u1cf3\u1cf5\u1cf6\u1cfa\u1d00-\u1dbf\u1e00-\u1f15\u1f18-\u1f1d\u1f20-\u1f45\u1f48-\u1f4d\u1f50-\u1f57\u1f59\u1f5b\u1f5d\u1f5f-\u1f7d\u1f80-\u1fb4\u1fb6-\u1fbc\u1fbe\u1fc2-\u1fc4\u1fc6-\u1fcc\u1fd0-\u1fd3\u1fd6-\u1fdb\u1fe0-\u1fec\u1ff2-\u1ff4\u1ff6-\u1ffc\u2071\u207f\u2090-\u209c\u2102\u2107\u210a-\u2113\u2115\u2118-\u211d\u2124\u2126\u2128\u212a-\u2139\u213c-\u213f\u2145-\u2149\u214e\u2160-\u2188\u2c00-\u2ce4\u2ceb-\u2cee\u2cf2\u2cf3\u2d00-\u2d25\u2d27\u2d2d\u2d30-\u2d67\u2d6f\u2d80-\u2d96\u2da0-\u2da6\u2da8-\u2dae\u2db0-\u2db6\u2db8-\u2dbe\u2dc0-\u2dc6\u2dc8-\u2dce\u2dd0-\u2dd6\u2dd8-\u2dde\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303c\u3041-\u3096\u309b-\u309f\u30a1-\u30fa\u30fc-\u30ff\u3105-\u312f\u3131-\u318e\u31a0-\u31bf\u31f0-\u31ff\u3400-\u4dbf\u4e00-\ua48c\ua4d0-\ua4fd\ua500-\ua60c\ua610-\ua61f\ua62a\ua62b\ua640-\ua66e\ua67f-\ua69d\ua6a0-\ua6ef\ua717-\ua71f\ua722-\ua788\ua78b-\ua7dc\ua7f1-\ua801\ua803-\ua805\ua807-\ua80a\ua80c-\ua822\ua840-\ua873\ua882-\ua8b3\ua8f2-\ua8f7\ua8fb\ua8fd\ua8fe\ua90a-\ua925\ua930-\ua946\ua960-\ua97c\ua984-\ua9b2\ua9cf\ua9e0-\ua9e4\ua9e6-\ua9ef\ua9fa-\ua9fe\uaa00-\uaa28\uaa40-\uaa42\uaa44-\uaa4b\uaa60-\uaa76\uaa7a\uaa7e-\uaaaf\uaab1\uaab5\uaab6\uaab9-\uaabd\uaac0\uaac2\uaadb-\uaadd\uaae0-\uaaea\uaaf2-\uaaf4\uab01-\uab06\uab09-\uab0e\uab11-\uab16\uab20-\uab26\uab28-\uab2e\uab30-\uab5a\uab5c-\uab69\uab70-\uabe2\uac00-\ud7a3\ud7b0-\ud7c6\ud7cb-\ud7fb\uf900-\ufa6d\ufa70-\ufad9\ufb00-\ufb06\ufb13-\ufb17\ufb1d\ufb1f-\ufb28\ufb2a-\ufb36\ufb38-\ufb3c\ufb3e\ufb40\ufb41\ufb43\ufb44\ufb46-\ufbb1\ufbd3-\ufd3d\ufd50-\ufd8f\ufd92-\ufdc7\ufdf0-\ufdfb\ufe70-\ufe74\ufe76-\ufefc\uff21-\uff3a\uff41-\uff5a\uff66-\uffbe\uffc2-\uffc7\uffca-\uffcf\uffd2-\uffd7\uffda-\uffdc";

  // These are a run-length and offset encoded representation of the
  // >0xffff code points that are a valid part of identifiers. The
  // offset starts at 0x10000, and each pair of numbers represents an
  // offset to the next range, and then a size of the range.

  // Reserved word lists for various dialects of the language

  var reservedWords = {
    3: "abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",
    5: "class enum extends super const export import",
    6: "enum",
    strict: "implements interface let package private protected public static yield",
    strictBind: "eval arguments"
  };

  // And the keywords

  var ecma5AndLessKeywords = "break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this";

  var keywords$1 = {
    5: ecma5AndLessKeywords,
    "5module": ecma5AndLessKeywords + " export import",
    6: ecma5AndLessKeywords + " const class extends export import super"
  };

  var keywordRelationalOperator = /^in(stanceof)?$/;

  // ## Character categories

  var nonASCIIidentifierStart = new RegExp("[" + nonASCIIidentifierStartChars + "]");
  var nonASCIIidentifier = new RegExp("[" + nonASCIIidentifierStartChars + nonASCIIidentifierChars + "]");

  // This has a complexity linear to the value of the code. The
  // assumption is that looking up astral identifier characters is
  // rare.
  function isInAstralSet(code, set) {
    var pos = 0x10000;
    for (var i = 0; i < set.length; i += 2) {
      pos += set[i];
      if (pos > code) { return false }
      pos += set[i + 1];
      if (pos >= code) { return true }
    }
    return false
  }

  // Test whether a given character code starts an identifier.

  function isIdentifierStart(code, astral) {
    if (code < 65) { return code === 36 }
    if (code < 91) { return true }
    if (code < 97) { return code === 95 }
    if (code < 123) { return true }
    if (code <= 0xffff) { return code >= 0xaa && nonASCIIidentifierStart.test(String.fromCharCode(code)) }
    if (astral === false) { return false }
    return isInAstralSet(code, astralIdentifierStartCodes)
  }

  // Test whether a given character is part of an identifier.

  function isIdentifierChar(code, astral) {
    if (code < 48) { return code === 36 }
    if (code < 58) { return true }
    if (code < 65) { return false }
    if (code < 91) { return true }
    if (code < 97) { return code === 95 }
    if (code < 123) { return true }
    if (code <= 0xffff) { return code >= 0xaa && nonASCIIidentifier.test(String.fromCharCode(code)) }
    if (astral === false) { return false }
    return isInAstralSet(code, astralIdentifierStartCodes) || isInAstralSet(code, astralIdentifierCodes)
  }

  // ## Token types

  // The assignment of fine-grained, information-carrying type objects
  // allows the tokenizer to store the information it has about a
  // token in a way that is very cheap for the parser to look up.

  // All token type variables start with an underscore, to make them
  // easy to recognize.

  // The `beforeExpr` property is used to disambiguate between regular
  // expressions and divisions. It is set on all token types that can
  // be followed by an expression (thus, a slash after them would be a
  // regular expression).
  //
  // The `startsExpr` property is used to check if the token ends a
  // `yield` expression. It is set on all token types that either can
  // directly start an expression (like a quotation mark) or can
  // continue an expression (like the body of a string).
  //
  // `isLoop` marks a keyword as starting a loop, which is important
  // to know when parsing a label, in order to allow or disallow
  // continue jumps to that label.

  var TokenType = function TokenType(label, conf) {
    if ( conf === void 0 ) conf = {};

    this.label = label;
    this.keyword = conf.keyword;
    this.beforeExpr = !!conf.beforeExpr;
    this.startsExpr = !!conf.startsExpr;
    this.isLoop = !!conf.isLoop;
    this.isAssign = !!conf.isAssign;
    this.prefix = !!conf.prefix;
    this.postfix = !!conf.postfix;
    this.binop = conf.binop || null;
    this.updateContext = null;
  };

  function binop(name, prec) {
    return new TokenType(name, {beforeExpr: true, binop: prec})
  }
  var beforeExpr = {beforeExpr: true}, startsExpr = {startsExpr: true};

  // Map keyword names to token types.

  var keywords = {};

  // Succinct definitions of keyword token types
  function kw(name, options) {
    if ( options === void 0 ) options = {};

    options.keyword = name;
    return keywords[name] = new TokenType(name, options)
  }

  var types$1 = {
    num: new TokenType("num", startsExpr),
    regexp: new TokenType("regexp", startsExpr),
    string: new TokenType("string", startsExpr),
    name: new TokenType("name", startsExpr),
    privateId: new TokenType("privateId", startsExpr),
    eof: new TokenType("eof"),

    // Punctuation token types.
    bracketL: new TokenType("[", {beforeExpr: true, startsExpr: true}),
    bracketR: new TokenType("]"),
    braceL: new TokenType("{", {beforeExpr: true, startsExpr: true}),
    braceR: new TokenType("}"),
    parenL: new TokenType("(", {beforeExpr: true, startsExpr: true}),
    parenR: new TokenType(")"),
    comma: new TokenType(",", beforeExpr),
    semi: new TokenType(";", beforeExpr),
    colon: new TokenType(":", beforeExpr),
    dot: new TokenType("."),
    question: new TokenType("?", beforeExpr),
    questionDot: new TokenType("?."),
    arrow: new TokenType("=>", beforeExpr),
    template: new TokenType("template"),
    invalidTemplate: new TokenType("invalidTemplate"),
    ellipsis: new TokenType("...", beforeExpr),
    backQuote: new TokenType("`", startsExpr),
    dollarBraceL: new TokenType("${", {beforeExpr: true, startsExpr: true}),

    // Operators. These carry several kinds of properties to help the
    // parser use them properly (the presence of these properties is
    // what categorizes them as operators).
    //
    // `binop`, when present, specifies that this operator is a binary
    // operator, and will refer to its precedence.
    //
    // `prefix` and `postfix` mark the operator as a prefix or postfix
    // unary operator.
    //
    // `isAssign` marks all of `=`, `+=`, `-=` etcetera, which act as
    // binary operators with a very low precedence, that should result
    // in AssignmentExpression nodes.

    eq: new TokenType("=", {beforeExpr: true, isAssign: true}),
    assign: new TokenType("_=", {beforeExpr: true, isAssign: true}),
    incDec: new TokenType("++/--", {prefix: true, postfix: true, startsExpr: true}),
    prefix: new TokenType("!/~", {beforeExpr: true, prefix: true, startsExpr: true}),
    logicalOR: binop("||", 1),
    logicalAND: binop("&&", 2),
    bitwiseOR: binop("|", 3),
    bitwiseXOR: binop("^", 4),
    bitwiseAND: binop("&", 5),
    equality: binop("==/!=/===/!==", 6),
    relational: binop("</>/<=/>=", 7),
    bitShift: binop("<</>>/>>>", 8),
    plusMin: new TokenType("+/-", {beforeExpr: true, binop: 9, prefix: true, startsExpr: true}),
    modulo: binop("%", 10),
    star: binop("*", 10),
    slash: binop("/", 10),
    starstar: new TokenType("**", {beforeExpr: true}),
    coalesce: binop("??", 1),

    // Keyword token types.
    _break: kw("break"),
    _case: kw("case", beforeExpr),
    _catch: kw("catch"),
    _continue: kw("continue"),
    _debugger: kw("debugger"),
    _default: kw("default", beforeExpr),
    _do: kw("do", {isLoop: true, beforeExpr: true}),
    _else: kw("else", beforeExpr),
    _finally: kw("finally"),
    _for: kw("for", {isLoop: true}),
    _function: kw("function", startsExpr),
    _if: kw("if"),
    _return: kw("return", beforeExpr),
    _switch: kw("switch"),
    _throw: kw("throw", beforeExpr),
    _try: kw("try"),
    _var: kw("var"),
    _const: kw("const"),
    _while: kw("while", {isLoop: true}),
    _with: kw("with"),
    _new: kw("new", {beforeExpr: true, startsExpr: true}),
    _this: kw("this", startsExpr),
    _super: kw("super", startsExpr),
    _class: kw("class", startsExpr),
    _extends: kw("extends", beforeExpr),
    _export: kw("export"),
    _import: kw("import", startsExpr),
    _null: kw("null", startsExpr),
    _true: kw("true", startsExpr),
    _false: kw("false", startsExpr),
    _in: kw("in", {beforeExpr: true, binop: 7}),
    _instanceof: kw("instanceof", {beforeExpr: true, binop: 7}),
    _typeof: kw("typeof", {beforeExpr: true, prefix: true, startsExpr: true}),
    _void: kw("void", {beforeExpr: true, prefix: true, startsExpr: true}),
    _delete: kw("delete", {beforeExpr: true, prefix: true, startsExpr: true})
  };

  // Matches a whole line break (where CRLF is considered a single
  // line break). Used to count lines.

  var lineBreak = /\r\n?|\n|\u2028|\u2029/;
  var lineBreakG = new RegExp(lineBreak.source, "g");

  function isNewLine(code) {
    return code === 10 || code === 13 || code === 0x2028 || code === 0x2029
  }

  function nextLineBreak(code, from, end) {
    if ( end === void 0 ) end = code.length;

    for (var i = from; i < end; i++) {
      var next = code.charCodeAt(i);
      if (isNewLine(next))
        { return i < end - 1 && next === 13 && code.charCodeAt(i + 1) === 10 ? i + 2 : i + 1 }
    }
    return -1
  }

  var nonASCIIwhitespace = /[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/;

  var skipWhiteSpace = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g;

  var ref = Object.prototype;
  var hasOwnProperty = ref.hasOwnProperty;
  var toString = ref.toString;

  var hasOwn = Object.hasOwn || (function (obj, propName) { return (
    hasOwnProperty.call(obj, propName)
  ); });

  var isArray = Array.isArray || (function (obj) { return (
    toString.call(obj) === "[object Array]"
  ); });

  var regexpCache = Object.create(null);

  function wordsRegexp(words) {
    return regexpCache[words] || (regexpCache[words] = new RegExp("^(?:" + words.replace(/ /g, "|") + ")$"))
  }

  function codePointToString(code) {
    // UTF-16 Decoding
    if (code <= 0xFFFF) { return String.fromCharCode(code) }
    code -= 0x10000;
    return String.fromCharCode((code >> 10) + 0xD800, (code & 1023) + 0xDC00)
  }

  var loneSurrogate = /(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/;

  // These are used when `options.locations` is on, for the
  // `startLoc` and `endLoc` properties.

  var Position = function Position(line, col) {
    this.line = line;
    this.column = col;
  };

  Position.prototype.offset = function offset (n) {
    return new Position(this.line, this.column + n)
  };

  var SourceLocation = function SourceLocation(p, start, end) {
    this.start = start;
    this.end = end;
    if (p.sourceFile !== null) { this.source = p.sourceFile; }
  };

  // The `getLineInfo` function is mostly useful when the
  // `locations` option is off (for performance reasons) and you
  // want to find the line/column position for a given character
  // offset. `input` should be the code string that the offset refers
  // into.

  function getLineInfo(input, offset) {
    for (var line = 1, cur = 0;;) {
      var nextBreak = nextLineBreak(input, cur, offset);
      if (nextBreak < 0) { return new Position(line, offset - cur) }
      ++line;
      cur = nextBreak;
    }
  }

  // A second argument must be given to configure the parser process.
  // These options are recognized (only `ecmaVersion` is required):

  var defaultOptions = {
    // `ecmaVersion` indicates the ECMAScript version to parse. Must be
    // either 3, 5, 6 (or 2015), 7 (2016), 8 (2017), 9 (2018), 10
    // (2019), 11 (2020), 12 (2021), 13 (2022), 14 (2023), or `"latest"`
    // (the latest version the library supports). This influences
    // support for strict mode, the set of reserved words, and support
    // for new syntax features.
    ecmaVersion: null,
    // `sourceType` indicates the mode the code should be parsed in.
    // Can be either `"script"`, `"module"` or `"commonjs"`. This influences global
    // strict mode and parsing of `import` and `export` declarations.
    sourceType: "script",
    // When set to true, enable strict parsing mode even if `sourceType`
    // is `"script"`.
    strict: false,
    // `onInsertedSemicolon` can be a callback that will be called when
    // a semicolon is automatically inserted. It will be passed the
    // position of the inserted semicolon as an offset, and if
    // `locations` is enabled, it is given the location as a `{line,
    // column}` object as second argument.
    onInsertedSemicolon: null,
    // `onTrailingComma` is similar to `onInsertedSemicolon`, but for
    // trailing commas.
    onTrailingComma: null,
    // By default, reserved words are only enforced if ecmaVersion >= 5.
    // Set `allowReserved` to a boolean value to explicitly turn this on
    // an off. When this option has the value "never", reserved words
    // and keywords can also not be used as property names.
    allowReserved: null,
    // When enabled, a return at the top level is not considered an
    // error.
    allowReturnOutsideFunction: false,
    // When enabled, import/export statements are not constrained to
    // appearing at the top of the program, and an import.meta expression
    // in a script isn't considered an error.
    allowImportExportEverywhere: false,
    // By default, await identifiers are allowed to appear at the top-level scope only if ecmaVersion >= 2022.
    // When enabled, await identifiers are allowed to appear at the top-level scope,
    // but they are still not allowed in non-async functions.
    allowAwaitOutsideFunction: null,
    // When enabled, super identifiers are not constrained to
    // appearing in methods and do not raise an error when they appear elsewhere.
    allowSuperOutsideMethod: null,
    // When enabled, hashbang directive in the beginning of file is
    // allowed and treated as a line comment. Enabled by default when
    // `ecmaVersion` >= 2023.
    allowHashBang: false,
    // By default, the parser will verify that private properties are
    // only used in places where they are valid and have been declared.
    // Set this to false to turn such checks off.
    checkPrivateFields: true,
    // When `locations` is on, `loc` properties holding objects with
    // `start` and `end` properties in `{line, column}` form (with
    // line being 1-based and column 0-based) will be attached to the
    // nodes.
    locations: false,
    // Pass an optional `{line, column}` object to use for the start of
    // the parse. This is mostly useful when using `parseExpressionAt`
    // with `locations: true`, to prevent the parser from having to
    // determine the line position at the start position.
    startLocation: null,
    // A function can be passed as `onToken` option, which will
    // cause Acorn to call that function with object in the same
    // format as tokens returned from `tokenizer().getToken()`. Note
    // that you are not allowed to call the parser from the
    // callback—that will corrupt its internal state.
    onToken: null,
    // A function can be passed as `onComment` option, which will
    // cause Acorn to call that function with `(block, text, start,
    // end)` parameters whenever a comment is skipped. `block` is a
    // boolean indicating whether this is a block (`/* */`) comment,
    // `text` is the content of the comment, and `start` and `end` are
    // character offsets that denote the start and end of the comment.
    // When the `locations` option is on, two more parameters are
    // passed, the full `{line, column}` locations of the start and
    // end of the comments. Note that you are not allowed to call the
    // parser from the callback—that will corrupt its internal state.
    // When this option has an array as value, objects representing the
    // comments are pushed to it.
    onComment: null,
    // Nodes have their start and end characters offsets recorded in
    // `start` and `end` properties (directly on the node, rather than
    // the `loc` object, which holds line/column data. To also add a
    // [semi-standardized][range] `range` property holding a `[start,
    // end]` array with the same numbers, set the `ranges` option to
    // `true`.
    //
    // [range]: https://bugzilla.mozilla.org/show_bug.cgi?id=745678
    ranges: false,
    // It is possible to parse multiple files into a single AST by
    // passing the tree produced by parsing the first file as
    // `program` option in subsequent parses. This will add the
    // toplevel forms of the parsed file to the `Program` (top) node
    // of an existing parse tree.
    program: null,
    // When `locations` is on, you can pass this to record the source
    // file in every node's `loc` object.
    sourceFile: null,
    // This value, if given, is stored in every node, whether
    // `locations` is on or off.
    directSourceFile: null,
    // When enabled, parenthesized expressions are represented by
    // (non-standard) ParenthesizedExpression nodes
    preserveParens: false
  };

  // Interpret and default an options object

  var warnedAboutEcmaVersion = false;

  function getOptions(opts) {
    var options = {};

    for (var opt in defaultOptions)
      { options[opt] = opts && hasOwn(opts, opt) ? opts[opt] : defaultOptions[opt]; }

    if (options.ecmaVersion === "latest") {
      options.ecmaVersion = 1e8;
    } else if (options.ecmaVersion == null) {
      if (!warnedAboutEcmaVersion && typeof console === "object" && console.warn) {
        warnedAboutEcmaVersion = true;
        console.warn("Since Acorn 8.0.0, options.ecmaVersion is required.\nDefaulting to 2020, but this will stop working in the future.");
      }
      options.ecmaVersion = 11;
    } else if (options.ecmaVersion >= 2015) {
      options.ecmaVersion -= 2009;
    }

    if (options.allowReserved == null)
      { options.allowReserved = options.ecmaVersion < 5; }

    if (!opts || opts.allowHashBang == null)
      { options.allowHashBang = options.ecmaVersion >= 14; }

    if (isArray(options.onToken)) {
      var tokens = options.onToken;
      options.onToken = function (token) { return tokens.push(token); };
    }
    if (isArray(options.onComment))
      { options.onComment = pushComment(options, options.onComment); }

    if (options.sourceType === "commonjs" && options.allowAwaitOutsideFunction)
      { throw new Error("Cannot use allowAwaitOutsideFunction with sourceType: commonjs") }

    return options
  }

  function pushComment(options, array) {
    return function(block, text, start, end, startLoc, endLoc) {
      var comment = {
        type: block ? "Block" : "Line",
        value: text,
        start: start,
        end: end
      };
      if (options.locations)
        { comment.loc = new SourceLocation(this, startLoc, endLoc); }
      if (options.ranges)
        { comment.range = [start, end]; }
      array.push(comment);
    }
  }

  // Each scope gets a bitset that may contain these flags
  var
      SCOPE_TOP = 1,
      SCOPE_FUNCTION = 2,
      SCOPE_ASYNC = 4,
      SCOPE_GENERATOR = 8,
      SCOPE_ARROW = 16,
      SCOPE_SIMPLE_CATCH = 32,
      SCOPE_SUPER = 64,
      SCOPE_DIRECT_SUPER = 128,
      SCOPE_CLASS_STATIC_BLOCK = 256,
      SCOPE_CLASS_FIELD_INIT = 512,
      SCOPE_SWITCH = 1024,
      SCOPE_VAR = SCOPE_TOP | SCOPE_FUNCTION | SCOPE_CLASS_STATIC_BLOCK;

  function functionFlags(async, generator) {
    return SCOPE_FUNCTION | (async ? SCOPE_ASYNC : 0) | (generator ? SCOPE_GENERATOR : 0)
  }

  // Used in checkLVal* and declareName to determine the type of a binding
  var
      BIND_NONE = 0, // Not a binding
      BIND_VAR = 1, // Var-style binding
      BIND_LEXICAL = 2, // Let- or const-style binding
      BIND_FUNCTION = 3, // Function declaration
      BIND_SIMPLE_CATCH = 4, // Simple (identifier pattern) catch binding
      BIND_OUTSIDE = 5; // Special case for function names as bound inside the function

  var Parser = function Parser(options, input, startPos) {
    this.options = options = getOptions(options);
    this.sourceFile = options.sourceFile;
    this.keywords = wordsRegexp(keywords$1[options.ecmaVersion >= 6 ? 6 : options.sourceType === "module" ? "5module" : 5]);
    var reserved = "";
    if (options.allowReserved !== true) {
      reserved = reservedWords[options.ecmaVersion >= 6 ? 6 : options.ecmaVersion === 5 ? 5 : 3];
      if (options.sourceType === "module") { reserved += " await"; }
    }
    this.reservedWords = wordsRegexp(reserved);
    var reservedStrict = (reserved ? reserved + " " : "") + reservedWords.strict;
    this.reservedWordsStrict = wordsRegexp(reservedStrict);
    this.reservedWordsStrictBind = wordsRegexp(reservedStrict + " " + reservedWords.strictBind);
    this.input = String(input);

    // Used to signal to callers of `readWord1` whether the word
    // contained any escape sequences. This is needed because words with
    // escape sequences must not be interpreted as keywords.
    this.containsEsc = false;

    // Set up token state

    // The current position of the tokenizer in the input.
    this.pos = startPos || 0;
    this.curLine = 1;
    if (options.startLocation) {
      this.lineStart = this.pos - options.startLocation.column;
      this.curLine = options.startLocation.line;
    } else if (startPos) {
      this.lineStart = this.input.lastIndexOf("\n", startPos - 1) + 1;
      if (this.options.locations)
        { this.curLine = this.input.slice(0, this.lineStart).split(lineBreak).length; }
    } else {
      this.lineStart = 0;
    }

    // Properties of the current token:
    // Its type
    this.type = types$1.eof;
    // For tokens that include more information than their type, the value
    this.value = null;
    // Its start and end offset
    this.start = this.end = this.pos;
    // And, if locations are used, the {line, column} object
    // corresponding to those offsets
    this.startLoc = this.endLoc = this.curPosition();

    // Position information for the previous token
    this.lastTokEndLoc = this.lastTokStartLoc = null;
    this.lastTokStart = this.lastTokEnd = this.pos;

    // The context stack is used to superficially track syntactic
    // context to predict whether a regular expression is allowed in a
    // given position.
    this.context = this.initialContext();
    this.exprAllowed = true;

    // Figure out if it's a module code.
    this.inModule = options.sourceType === "module";
    this.strict = this.inModule || options.strict === true || this.strictDirective(this.pos);

    // Used to signify the start of a potential arrow function
    this.potentialArrowAt = -1;
    this.potentialArrowInForAwait = false;

    // Positions to delayed-check that yield/await does not exist in default parameters.
    this.yieldPos = this.awaitPos = this.awaitIdentPos = 0;
    // Labels in scope.
    this.labels = [];
    // Thus-far undefined exports.
    this.undefinedExports = Object.create(null);

    // If enabled, skip leading hashbang line.
    if (this.pos === 0 && options.allowHashBang && this.input.slice(0, 2) === "#!")
      { this.skipLineComment(2); }

    // Scope tracking for duplicate variable names (see scope.js)
    this.scopeStack = [];
    this.enterScope(
      this.options.sourceType === "commonjs"
        // In commonjs, the top-level scope behaves like a function scope
        ? SCOPE_FUNCTION
        : SCOPE_TOP
    );

    // For RegExp validation
    this.regexpState = null;

    // The stack of private names.
    // Each element has two properties: 'declared' and 'used'.
    // When it exited from the outermost class definition, all used private names must be declared.
    this.privateNameStack = [];
  };

  var prototypeAccessors = { inFunction: { configurable: true },inGenerator: { configurable: true },inAsync: { configurable: true },canAwait: { configurable: true },allowReturn: { configurable: true },allowSuper: { configurable: true },allowDirectSuper: { configurable: true },treatFunctionsAsVar: { configurable: true },allowNewDotTarget: { configurable: true },allowUsing: { configurable: true },inClassStaticBlock: { configurable: true } };

  Parser.prototype.parse = function parse () {
      var this$1$1 = this;

    var node = this.options.program || this.startNode();
    this.nextToken();
    return this.catchStackOverflow(function () { return this$1$1.parseTopLevel(node); })
  };

  prototypeAccessors.inFunction.get = function () { return (this.currentVarScope().flags & SCOPE_FUNCTION) > 0 };

  prototypeAccessors.inGenerator.get = function () { return (this.currentVarScope().flags & SCOPE_GENERATOR) > 0 };

  prototypeAccessors.inAsync.get = function () { return (this.currentVarScope().flags & SCOPE_ASYNC) > 0 };

  prototypeAccessors.canAwait.get = function () {
    for (var i = this.scopeStack.length - 1; i >= 0; i--) {
      var ref = this.scopeStack[i];
        var flags = ref.flags;
      if (flags & (SCOPE_CLASS_STATIC_BLOCK | SCOPE_CLASS_FIELD_INIT)) { return false }
      if (flags & SCOPE_FUNCTION) { return (flags & SCOPE_ASYNC) > 0 }
    }
    return (this.inModule && this.options.ecmaVersion >= 13) || this.options.allowAwaitOutsideFunction
  };

  prototypeAccessors.allowReturn.get = function () {
    if (this.inFunction) { return true }
    if (this.options.allowReturnOutsideFunction && this.currentVarScope().flags & SCOPE_TOP) { return true }
    return false
  };

  prototypeAccessors.allowSuper.get = function () {
    var ref = this.currentThisScope();
      var flags = ref.flags;
    return (flags & SCOPE_SUPER) > 0 || this.options.allowSuperOutsideMethod
  };

  prototypeAccessors.allowDirectSuper.get = function () { return (this.currentThisScope().flags & SCOPE_DIRECT_SUPER) > 0 };

  prototypeAccessors.treatFunctionsAsVar.get = function () { return this.treatFunctionsAsVarInScope(this.currentScope()) };

  prototypeAccessors.allowNewDotTarget.get = function () {
    for (var i = this.scopeStack.length - 1; i >= 0; i--) {
      var ref = this.scopeStack[i];
        var flags = ref.flags;
      if (flags & (SCOPE_CLASS_STATIC_BLOCK | SCOPE_CLASS_FIELD_INIT) ||
          ((flags & SCOPE_FUNCTION) && !(flags & SCOPE_ARROW))) { return true }
    }
    return false
  };

  prototypeAccessors.allowUsing.get = function () {
    var ref = this.currentScope();
      var flags = ref.flags;
    if (flags & SCOPE_SWITCH) { return false }
    if (!this.inModule && flags & SCOPE_TOP) { return false }
    return true
  };

  prototypeAccessors.inClassStaticBlock.get = function () {
    return (this.currentVarScope().flags & SCOPE_CLASS_STATIC_BLOCK) > 0
  };

  Parser.extend = function extend () {
      var plugins = [], len = arguments.length;
      while ( len-- ) plugins[ len ] = arguments[ len ];

    var cls = this;
    for (var i = 0; i < plugins.length; i++) { cls = plugins[i](cls); }
    return cls
  };

  Parser.parse = function parse (input, options) {
    return new this(options, input).parse()
  };

  Parser.parseExpressionAt = function parseExpressionAt (input, pos, options) {
    var parser = new this(options, input, pos);
    parser.nextToken();
    return parser.parseExpression()
  };

  Parser.tokenizer = function tokenizer (input, options) {
    return new this(options, input)
  };

  Object.defineProperties( Parser.prototype, prototypeAccessors );

  var pp$9 = Parser.prototype;

  // ## Parser utilities

  var literal = /^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/;
  pp$9.strictDirective = function(start) {
    if (this.options.ecmaVersion < 5) { return false }
    for (;;) {
      // Try to find string literal.
      skipWhiteSpace.lastIndex = start;
      start += skipWhiteSpace.exec(this.input)[0].length;
      var match = literal.exec(this.input.slice(start));
      if (!match) { return false }
      if ((match[1] || match[2]) === "use strict") {
        skipWhiteSpace.lastIndex = start + match[0].length;
        var spaceAfter = skipWhiteSpace.exec(this.input), end = spaceAfter.index + spaceAfter[0].length;
        var next = this.input.charAt(end);
        return next === ";" || next === "}" ||
          (lineBreak.test(spaceAfter[0]) &&
           !(/[(`.[+\-/*%<>=,?^&]/.test(next) || next === "!" && this.input.charAt(end + 1) === "="))
      }
      start += match[0].length;

      // Skip semicolon, if any.
      skipWhiteSpace.lastIndex = start;
      start += skipWhiteSpace.exec(this.input)[0].length;
      if (this.input[start] === ";")
        { start++; }
    }
  };

  // Predicate that tests whether the next token is of the given
  // type, and if yes, consumes it as a side effect.

  pp$9.eat = function(type) {
    if (this.type === type) {
      this.next();
      return true
    } else {
      return false
    }
  };

  // Tests whether parsed token is a contextual keyword.

  pp$9.isContextual = function(name) {
    return this.type === types$1.name && this.value === name && !this.containsEsc
  };

  // Consumes contextual keyword if possible.

  pp$9.eatContextual = function(name) {
    if (!this.isContextual(name)) { return false }
    this.next();
    return true
  };

  pp$9.catchStackOverflow = function(f) {
    try {
      return f()
    } catch (e) {
      if (e instanceof Error && (/\bstack\b.*\b(exceeded|overflow)\b/i.test(e.message) || /\btoo much recursion\b/i.test(e.message)))
        { this.raise(this.start, "Not enough stack space to parse input"); }
      else
        { throw e }
    }
  };

  // Asserts that following token is given contextual keyword.

  pp$9.expectContextual = function(name) {
    if (!this.eatContextual(name)) { this.unexpected(); }
  };

  // Test whether a semicolon can be inserted at the current position.

  pp$9.canInsertSemicolon = function() {
    return this.type === types$1.eof ||
      this.type === types$1.braceR ||
      lineBreak.test(this.input.slice(this.lastTokEnd, this.start))
  };

  pp$9.insertSemicolon = function() {
    if (this.canInsertSemicolon()) {
      if (this.options.onInsertedSemicolon)
        { this.options.onInsertedSemicolon(this.lastTokEnd, this.lastTokEndLoc); }
      return true
    }
  };

  // Consume a semicolon, or, failing that, see if we are allowed to
  // pretend that there is a semicolon at this position.

  pp$9.semicolon = function() {
    if (!this.eat(types$1.semi) && !this.insertSemicolon()) { this.unexpected(); }
  };

  pp$9.afterTrailingComma = function(tokType, notNext) {
    if (this.type === tokType) {
      if (this.options.onTrailingComma)
        { this.options.onTrailingComma(this.lastTokStart, this.lastTokStartLoc); }
      if (!notNext)
        { this.next(); }
      return true
    }
  };

  // Expect a token of a given type. If found, consume it, otherwise,
  // raise an unexpected token error.

  pp$9.expect = function(type) {
    this.eat(type) || this.unexpected();
  };

  // Raise an unexpected token error.

  pp$9.unexpected = function(pos) {
    this.raise(pos != null ? pos : this.start, "Unexpected token");
  };

  var DestructuringErrors = function DestructuringErrors() {
    this.shorthandAssign =
    this.trailingComma =
    this.parenthesizedAssign =
    this.parenthesizedBind =
    this.doubleProto =
      -1;
  };

  pp$9.checkPatternErrors = function(refDestructuringErrors, isAssign) {
    if (!refDestructuringErrors) { return }
    if (refDestructuringErrors.trailingComma > -1)
      { this.raiseRecoverable(refDestructuringErrors.trailingComma, "Comma is not permitted after the rest element"); }
    var parens = isAssign ? refDestructuringErrors.parenthesizedAssign : refDestructuringErrors.parenthesizedBind;
    if (parens > -1) { this.raiseRecoverable(parens, isAssign ? "Assigning to rvalue" : "Parenthesized pattern"); }
  };

  pp$9.checkExpressionErrors = function(refDestructuringErrors, andThrow) {
    if (!refDestructuringErrors) { return false }
    var shorthandAssign = refDestructuringErrors.shorthandAssign;
    var doubleProto = refDestructuringErrors.doubleProto;
    if (!andThrow) { return shorthandAssign >= 0 || doubleProto >= 0 }
    if (shorthandAssign >= 0)
      { this.raise(shorthandAssign, "Shorthand property assignments are valid only in destructuring patterns"); }
    if (doubleProto >= 0)
      { this.raiseRecoverable(doubleProto, "Redefinition of __proto__ property"); }
  };

  pp$9.checkYieldAwaitInDefaultParams = function() {
    if (this.yieldPos && (!this.awaitPos || this.yieldPos < this.awaitPos))
      { this.raise(this.yieldPos, "Yield expression cannot be a default value"); }
    if (this.awaitPos)
      { this.raise(this.awaitPos, "Await expression cannot be a default value"); }
  };

  pp$9.isSimpleAssignTarget = function(expr) {
    if (expr.type === "ParenthesizedExpression")
      { return this.isSimpleAssignTarget(expr.expression) }
    return expr.type === "Identifier" || expr.type === "MemberExpression"
  };

  var pp$8 = Parser.prototype;

  // ### Statement parsing

  // Parse a program. Initializes the parser, reads any number of
  // statements, and wraps them in a Program node.  Optionally takes a
  // `program` argument.  If present, the statements will be appended
  // to its body instead of creating a new node.

  pp$8.parseTopLevel = function(node) {
    var exports$1 = Object.create(null);
    if (!node.body) { node.body = []; }
    while (this.type !== types$1.eof) {
      var stmt = this.parseStatement(null, true, exports$1);
      node.body.push(stmt);
    }
    if (this.inModule)
      { for (var i = 0, list = Object.keys(this.undefinedExports); i < list.length; i += 1)
        {
          var name = list[i];

          this.raiseRecoverable(this.undefinedExports[name].start, ("Export '" + name + "' is not defined"));
        } }
    this.adaptDirectivePrologue(node.body);
    this.next();
    node.sourceType = this.options.sourceType === "commonjs" ? "script" : this.options.sourceType;
    return this.finishNode(node, "Program")
  };

  var loopLabel = {kind: "loop"}, switchLabel = {kind: "switch"};

  pp$8.isLet = function(context) {
    if (this.options.ecmaVersion < 6 || !this.isContextual("let")) { return false }
    skipWhiteSpace.lastIndex = this.pos;
    var skip = skipWhiteSpace.exec(this.input);
    var next = this.pos + skip[0].length, nextCh = this.fullCharCodeAt(next);
    // For ambiguous cases, determine if a LexicalDeclaration (or only a
    // Statement) is allowed here. If context is not empty then only a Statement
    // is allowed. However, `let [` is an explicit negative lookahead for
    // ExpressionStatement, so special-case it first.
    if (nextCh === 91 || nextCh === 92) { return true } // '[', '\'
    if (context) { return false }

    if (nextCh === 123) { return true } // '{'
    if (isIdentifierStart(nextCh)) {
      var start = next;
      do { next += nextCh <= 0xffff ? 1 : 2; }
      while (isIdentifierChar(nextCh = this.fullCharCodeAt(next)))
      if (nextCh === 92) { return true }
      var ident = this.input.slice(start, next);
      if (!keywordRelationalOperator.test(ident)) { return true }
    }
    return false
  };

  // check 'async [no LineTerminator here] function'
  // - 'async /*foo*/ function' is OK.
  // - 'async /*\n*/ function' is invalid.
  pp$8.isAsyncFunction = function() {
    if (this.options.ecmaVersion < 8 || !this.isContextual("async"))
      { return false }

    skipWhiteSpace.lastIndex = this.pos;
    var skip = skipWhiteSpace.exec(this.input);
    var next = this.pos + skip[0].length, after;
    return !lineBreak.test(this.input.slice(this.pos, next)) &&
      this.input.slice(next, next + 8) === "function" &&
      (next + 8 === this.input.length ||
       !(isIdentifierChar(after = this.fullCharCodeAt(next + 8)) || after === 92 /* '\' */))
  };

  pp$8.isUsingKeyword = function(isAwaitUsing, isFor) {
    if (this.options.ecmaVersion < 17 || !this.isContextual(isAwaitUsing ? "await" : "using"))
      { return false }

    skipWhiteSpace.lastIndex = this.pos;
    var skip = skipWhiteSpace.exec(this.input);
    var next = this.pos + skip[0].length;

    if (lineBreak.test(this.input.slice(this.pos, next))) { return false }

    if (isAwaitUsing) {
      var usingEndPos = next + 5 /* using */, after;
      if (this.input.slice(next, usingEndPos) !== "using" ||
        usingEndPos === this.input.length ||
        isIdentifierChar(after = this.fullCharCodeAt(usingEndPos)) ||
        after === 92 /* '\' */
      ) { return false }

      skipWhiteSpace.lastIndex = usingEndPos;
      var skipAfterUsing = skipWhiteSpace.exec(this.input);
      next = usingEndPos + skipAfterUsing[0].length;
      if (skipAfterUsing && lineBreak.test(this.input.slice(usingEndPos, next))) { return false }
    }

    var ch = this.fullCharCodeAt(next);
    if (!isIdentifierStart(ch) && ch !== 92 /* '\' */) { return false }
    var idStart = next;
    do { next += ch <= 0xffff ? 1 : 2; }
    while (isIdentifierChar(ch = this.fullCharCodeAt(next)))
    if (ch === 92) { return true }
    var id = this.input.slice(idStart, next);
    if (keywordRelationalOperator.test(id)) { return false }
    if (isFor && !isAwaitUsing && id === "of") {
      // Look ahead for using declaration with initializer, i.e., `for (using of = ...)`
      skipWhiteSpace.lastIndex = next;
      var skipAfterOf = skipWhiteSpace.exec(this.input);
      next = next + skipAfterOf[0].length;
      if (this.input.charCodeAt(next) !== 61 /* '=' */ ||
        // Check for ==, === and => operators
        (ch = this.input.charCodeAt(next + 1)) === 61 /* '=' */ || ch === 62 /* '>' */) {
        return false
      }
    }
    return true
  };

  pp$8.isAwaitUsing = function(isFor) {
    return this.isUsingKeyword(true, isFor)
  };

  pp$8.isUsing = function(isFor) {
    return this.isUsingKeyword(false, isFor)
  };

  // Parse a single statement.
  //
  // If expecting a statement and finding a slash operator, parse a
  // regular expression literal. This is to handle cases like
  // `if (foo) /blah/.exec(foo)`, where looking at the previous token
  // does not help.

  pp$8.parseStatement = function(context, topLevel, exports$1) {
    var starttype = this.type, node = this.startNode(), kind;

    if (this.isLet(context)) {
      starttype = types$1._var;
      kind = "let";
    }

    // Most types of statements are recognized by the keyword they
    // start with. Many are trivial to parse, some require a bit of
    // complexity.

    switch (starttype) {
    case types$1._break: case types$1._continue: return this.parseBreakContinueStatement(node, starttype.keyword)
    case types$1._debugger: return this.parseDebuggerStatement(node)
    case types$1._do: return this.parseDoStatement(node)
    case types$1._for: return this.parseForStatement(node)
    case types$1._function:
      // Function as sole body of either an if statement or a labeled statement
      // works, but not when it is part of a labeled statement that is the sole
      // body of an if statement.
      if ((context && (this.strict || context !== "if" && context !== "label")) && this.options.ecmaVersion >= 6) { this.unexpected(); }
      return this.parseFunctionStatement(node, false, !context)
    case types$1._class:
      if (context) { this.unexpected(); }
      return this.parseClass(node, true)
    case types$1._if: return this.parseIfStatement(node)
    case types$1._return: return this.parseReturnStatement(node)
    case types$1._switch: return this.parseSwitchStatement(node)
    case types$1._throw: return this.parseThrowStatement(node)
    case types$1._try: return this.parseTryStatement(node)
    case types$1._const: case types$1._var:
      kind = kind || this.value;
      if (context && kind !== "var") { this.unexpected(); }
      return this.parseVarStatement(node, kind)
    case types$1._while: return this.parseWhileStatement(node)
    case types$1._with: return this.parseWithStatement(node)
    case types$1.braceL: return this.parseBlock(true, node)
    case types$1.semi: return this.parseEmptyStatement(node)
    case types$1._export:
    case types$1._import:
      if (this.options.ecmaVersion > 10 && starttype === types$1._import) {
        skipWhiteSpace.lastIndex = this.pos;
        var skip = skipWhiteSpace.exec(this.input);
        var next = this.pos + skip[0].length, nextCh = this.input.charCodeAt(next);
        if (nextCh === 40 || nextCh === 46) // '(' or '.'
          { return this.parseExpressionStatement(node, this.parseExpression()) }
      }

      if (!this.options.allowImportExportEverywhere) {
        if (!topLevel)
          { this.raise(this.start, "'import' and 'export' may only appear at the top level"); }
        if (!this.inModule)
          { this.raise(this.start, "'import' and 'export' may appear only with 'sourceType: module'"); }
      }
      return starttype === types$1._import ? this.parseImport(node) : this.parseExport(node, exports$1)

      // If the statement does not start with a statement keyword or a
      // brace, it's an ExpressionStatement or LabeledStatement. We
      // simply start parsing an expression, and afterwards, if the
      // next token is a colon and the expression was a simple
      // Identifier node, we switch to interpreting it as a label.
    default:
      if (this.isAsyncFunction()) {
        if (context) { this.unexpected(); }
        this.next();
        return this.parseFunctionStatement(node, true, !context)
      }

      var usingKind = this.isAwaitUsing(false) ? "await using" : this.isUsing(false) ? "using" : null;
      if (usingKind) {
        if (!this.allowUsing) {
          this.raise(this.start, "Using declaration cannot appear in the top level when source type is `script` or in the bare case statement");
        }
        if (context) {
          // Cases like `for (;;) using x = ...;`, `if (true) await using x = ...;`, etc. are not allowed.
          this.raise(this.start, "Using declaration is not allowed in single-statement positions");
        }
        if (usingKind === "await using") {
          if (!this.canAwait) {
            this.raise(this.start, "Await using cannot appear outside of async function");
          }
          this.next();
        }
        this.next();
        this.parseVar(node, false, usingKind);
        this.semicolon();
        return this.finishNode(node, "VariableDeclaration")
      }

      var maybeName = this.value, expr = this.parseExpression();
      if (starttype === types$1.name && expr.type === "Identifier" && this.eat(types$1.colon))
        { return this.parseLabeledStatement(node, maybeName, expr, context) }
      else { return this.parseExpressionStatement(node, expr) }
    }
  };

  pp$8.parseBreakContinueStatement = function(node, keyword) {
    var isBreak = keyword === "break";
    this.next();
    if (this.eat(types$1.semi) || this.insertSemicolon()) { node.label = null; }
    else if (this.type !== types$1.name) { this.unexpected(); }
    else {
      node.label = this.parseIdent();
      this.semicolon();
    }

    // Verify that there is an actual destination to break or
    // continue to.
    var i = 0;
    for (; i < this.labels.length; ++i) {
      var lab = this.labels[i];
      if (node.label == null || lab.name === node.label.name) {
        if (lab.kind != null && (isBreak || lab.kind === "loop")) { break }
        if (node.label && isBreak) { break }
      }
    }
    if (i === this.labels.length) { this.raise(node.start, "Unsyntactic " + keyword); }
    return this.finishNode(node, isBreak ? "BreakStatement" : "ContinueStatement")
  };

  pp$8.parseDebuggerStatement = function(node) {
    this.next();
    this.semicolon();
    return this.finishNode(node, "DebuggerStatement")
  };

  pp$8.parseDoStatement = function(node) {
    this.next();
    this.labels.push(loopLabel);
    node.body = this.parseStatement("do");
    this.labels.pop();
    this.expect(types$1._while);
    node.test = this.parseParenExpression();
    if (this.options.ecmaVersion >= 6)
      { this.eat(types$1.semi); }
    else
      { this.semicolon(); }
    return this.finishNode(node, "DoWhileStatement")
  };

  // Disambiguating between a `for` and a `for`/`in` or `for`/`of`
  // loop is non-trivial. Basically, we have to parse the init `var`
  // statement or expression, disallowing the `in` operator (see
  // the second parameter to `parseExpression`), and then check
  // whether the next token is `in` or `of`. When there is no init
  // part (semicolon immediately after the opening parenthesis), it
  // is a regular `for` loop.

  pp$8.parseForStatement = function(node) {
    this.next();
    var awaitAt = (this.options.ecmaVersion >= 9 && this.canAwait && this.eatContextual("await")) ? this.lastTokStart : -1;
    this.labels.push(loopLabel);
    this.enterScope(0);
    this.expect(types$1.parenL);
    if (this.type === types$1.semi) {
      if (awaitAt > -1) { this.unexpected(awaitAt); }
      return this.parseFor(node, null)
    }
    var isLet = this.isLet();
    if (this.type === types$1._var || this.type === types$1._const || isLet) {
      var init$1 = this.startNode(), kind = isLet ? "let" : this.value;
      this.next();
      this.parseVar(init$1, true, kind);
      this.finishNode(init$1, "VariableDeclaration");
      return this.parseForAfterInit(node, init$1, awaitAt)
    }
    var startsWithLet = this.isContextual("let"), isForOf = false;

    var usingKind = this.isUsing(true) ? "using" : this.isAwaitUsing(true) ? "await using" : null;
    if (usingKind) {
      var init$2 = this.startNode();
      this.next();
      if (usingKind === "await using") {
        if (!this.canAwait) {
          this.raise(this.start, "Await using cannot appear outside of async function");
        }
        this.next();
      }
      this.parseVar(init$2, true, usingKind);
      this.finishNode(init$2, "VariableDeclaration");
      return this.parseForAfterInit(node, init$2, awaitAt)
    }
    var containsEsc = this.containsEsc;
    var refDestructuringErrors = new DestructuringErrors;
    var initPos = this.start;
    var init = awaitAt > -1
      ? this.parseExprSubscripts(refDestructuringErrors, "await")
      : this.parseExpression(true, refDestructuringErrors);
    if (this.type === types$1._in || (isForOf = this.options.ecmaVersion >= 6 && this.isContextual("of"))) {
      if (awaitAt > -1) { // implies `ecmaVersion >= 9` (see declaration of awaitAt)
        if (this.type === types$1._in) { this.unexpected(awaitAt); }
        node.await = true;
      } else if (isForOf && this.options.ecmaVersion >= 8) {
        if (init.start === initPos && !containsEsc && init.type === "Identifier" && init.name === "async") { this.unexpected(); }
        else if (this.options.ecmaVersion >= 9) { node.await = false; }
      }
      if (startsWithLet && isForOf) { this.raise(init.start, "The left-hand side of a for-of loop may not start with 'let'."); }
      this.toAssignable(init, false, refDestructuringErrors);
      this.checkLValPattern(init);
      return this.parseForIn(node, init)
    } else {
      this.checkExpressionErrors(refDestructuringErrors, true);
    }
    if (awaitAt > -1) { this.unexpected(awaitAt); }
    return this.parseFor(node, init)
  };

  // Helper method to parse for loop after variable initialization
  pp$8.parseForAfterInit = function(node, init, awaitAt) {
    if ((this.type === types$1._in || (this.options.ecmaVersion >= 6 && this.isContextual("of"))) && init.declarations.length === 1) {
      if (this.type === types$1._in) {
        if ((init.kind === "using" || init.kind === "await using") && !init.declarations[0].init) {
          this.raise(this.start, "Using declaration is not allowed in for-in loops");
        }
        if (this.options.ecmaVersion >= 9 && awaitAt > -1) { this.unexpected(awaitAt); }
      } else if (this.options.ecmaVersion >= 9) { node.await = awaitAt > -1; }
      return this.parseForIn(node, init)
    }
    if (awaitAt > -1) { this.unexpected(awaitAt); }
    return this.parseFor(node, init)
  };

  pp$8.parseFunctionStatement = function(node, isAsync, declarationPosition) {
    this.next();
    return this.parseFunction(node, FUNC_STATEMENT | (declarationPosition ? 0 : FUNC_HANGING_STATEMENT), false, isAsync)
  };

  pp$8.parseIfStatement = function(node) {
    this.next();
    node.test = this.parseParenExpression();
    // allow function declarations in branches, but only in non-strict mode
    node.consequent = this.parseStatement("if");
    node.alternate = this.eat(types$1._else) ? this.parseStatement("if") : null;
    return this.finishNode(node, "IfStatement")
  };

  pp$8.parseReturnStatement = function(node) {
    if (!this.allowReturn)
      { this.raise(this.start, "'return' outside of function"); }
    this.next();

    // In `return` (and `break`/`continue`), the keywords with
    // optional arguments, we eagerly look for a semicolon or the
    // possibility to insert one.

    if (this.eat(types$1.semi) || this.insertSemicolon()) { node.argument = null; }
    else { node.argument = this.parseExpression(); this.semicolon(); }
    return this.finishNode(node, "ReturnStatement")
  };

  pp$8.parseSwitchStatement = function(node) {
    this.next();
    node.discriminant = this.parseParenExpression();
    node.cases = [];
    this.expect(types$1.braceL);
    this.labels.push(switchLabel);
    this.enterScope(SCOPE_SWITCH);

    // Statements under must be grouped (by label) in SwitchCase
    // nodes. `cur` is used to keep the node that we are currently
    // adding statements to.

    var cur;
    for (var sawDefault = false; this.type !== types$1.braceR;) {
      if (this.type === types$1._case || this.type === types$1._default) {
        var isCase = this.type === types$1._case;
        if (cur) { this.finishNode(cur, "SwitchCase"); }
        node.cases.push(cur = this.startNode());
        cur.consequent = [];
        this.next();
        if (isCase) {
          cur.test = this.parseExpression();
        } else {
          if (sawDefault) { this.raiseRecoverable(this.lastTokStart, "Multiple default clauses"); }
          sawDefault = true;
          cur.test = null;
        }
        this.expect(types$1.colon);
      } else {
        if (!cur) { this.unexpected(); }
        cur.consequent.push(this.parseStatement(null));
      }
    }
    this.exitScope();
    if (cur) { this.finishNode(cur, "SwitchCase"); }
    this.next(); // Closing brace
    this.labels.pop();
    return this.finishNode(node, "SwitchStatement")
  };

  pp$8.parseThrowStatement = function(node) {
    this.next();
    if (lineBreak.test(this.input.slice(this.lastTokEnd, this.start)))
      { this.raise(this.lastTokEnd, "Illegal newline after throw"); }
    node.argument = this.parseExpression();
    this.semicolon();
    return this.finishNode(node, "ThrowStatement")
  };

  // Reused empty array added for node fields that are always empty.

  var empty$1 = [];

  pp$8.parseCatchClauseParam = function() {
    var param = this.parseBindingAtom();
    var simple = param.type === "Identifier";
    this.enterScope(simple ? SCOPE_SIMPLE_CATCH : 0);
    this.checkLValPattern(param, simple ? BIND_SIMPLE_CATCH : BIND_LEXICAL);
    this.expect(types$1.parenR);

    return param
  };

  pp$8.parseTryStatement = function(node) {
    this.next();
    node.block = this.parseBlock();
    node.handler = null;
    if (this.type === types$1._catch) {
      var clause = this.startNode();
      this.next();
      if (this.eat(types$1.parenL)) {
        clause.param = this.parseCatchClauseParam();
      } else {
        if (this.options.ecmaVersion < 10) { this.unexpected(); }
        clause.param = null;
        this.enterScope(0);
      }
      clause.body = this.parseBlock(false);
      this.exitScope();
      node.handler = this.finishNode(clause, "CatchClause");
    }
    node.finalizer = this.eat(types$1._finally) ? this.parseBlock() : null;
    if (!node.handler && !node.finalizer)
      { this.raise(node.start, "Missing catch or finally clause"); }
    return this.finishNode(node, "TryStatement")
  };

  pp$8.parseVarStatement = function(node, kind, allowMissingInitializer) {
    this.next();
    this.parseVar(node, false, kind, allowMissingInitializer);
    this.semicolon();
    return this.finishNode(node, "VariableDeclaration")
  };

  pp$8.parseWhileStatement = function(node) {
    this.next();
    node.test = this.parseParenExpression();
    this.labels.push(loopLabel);
    node.body = this.parseStatement("while");
    this.labels.pop();
    return this.finishNode(node, "WhileStatement")
  };

  pp$8.parseWithStatement = function(node) {
    if (this.strict) { this.raise(this.start, "'with' in strict mode"); }
    this.next();
    node.object = this.parseParenExpression();
    node.body = this.parseStatement("with");
    return this.finishNode(node, "WithStatement")
  };

  pp$8.parseEmptyStatement = function(node) {
    this.next();
    return this.finishNode(node, "EmptyStatement")
  };

  pp$8.parseLabeledStatement = function(node, maybeName, expr, context) {
    for (var i$1 = 0, list = this.labels; i$1 < list.length; i$1 += 1)
      {
      var label = list[i$1];

      if (label.name === maybeName)
        { this.raise(expr.start, "Label '" + maybeName + "' is already declared");
    } }
    var kind = this.type.isLoop ? "loop" : this.type === types$1._switch ? "switch" : null;
    for (var i = this.labels.length - 1; i >= 0; i--) {
      var label$1 = this.labels[i];
      if (label$1.statementStart === node.start) {
        // Update information about previous labels on this node
        label$1.statementStart = this.start;
        label$1.kind = kind;
      } else { break }
    }
    this.labels.push({name: maybeName, kind: kind, statementStart: this.start});
    node.body = this.parseStatement(context ? context.indexOf("label") === -1 ? context + "label" : context : "label");
    this.labels.pop();
    node.label = expr;
    return this.finishNode(node, "LabeledStatement")
  };

  pp$8.parseExpressionStatement = function(node, expr) {
    node.expression = expr;
    this.semicolon();
    return this.finishNode(node, "ExpressionStatement")
  };

  // Parse a semicolon-enclosed block of statements, handling `"use
  // strict"` declarations when `allowStrict` is true (used for
  // function bodies).

  pp$8.parseBlock = function(createNewLexicalScope, node, exitStrict) {
    if ( createNewLexicalScope === void 0 ) createNewLexicalScope = true;
    if ( node === void 0 ) node = this.startNode();

    node.body = [];
    this.expect(types$1.braceL);
    if (createNewLexicalScope) { this.enterScope(0); }
    while (this.type !== types$1.braceR) {
      var stmt = this.parseStatement(null);
      node.body.push(stmt);
    }
    if (exitStrict) { this.strict = false; }
    this.next();
    if (createNewLexicalScope) { this.exitScope(); }
    return this.finishNode(node, "BlockStatement")
  };

  // Parse a regular `for` loop. The disambiguation code in
  // `parseStatement` will already have parsed the init statement or
  // expression.

  pp$8.parseFor = function(node, init) {
    node.init = init;
    this.expect(types$1.semi);
    node.test = this.type === types$1.semi ? null : this.parseExpression();
    this.expect(types$1.semi);
    node.update = this.type === types$1.parenR ? null : this.parseExpression();
    this.expect(types$1.parenR);
    node.body = this.parseStatement("for");
    this.exitScope();
    this.labels.pop();
    return this.finishNode(node, "ForStatement")
  };

  // Parse a `for`/`in` and `for`/`of` loop, which are almost
  // same from parser's perspective.

  pp$8.parseForIn = function(node, init) {
    var isForIn = this.type === types$1._in;
    this.next();

    if (
      init.type === "VariableDeclaration" &&
      init.declarations[0].init != null &&
      (
        !isForIn ||
        this.options.ecmaVersion < 8 ||
        this.strict ||
        init.kind !== "var" ||
        init.declarations[0].id.type !== "Identifier"
      )
    ) {
      this.raise(
        init.start,
        ((isForIn ? "for-in" : "for-of") + " loop variable declaration may not have an initializer")
      );
    }
    node.left = init;
    node.right = isForIn ? this.parseExpression() : this.parseMaybeAssign();
    this.expect(types$1.parenR);
    node.body = this.parseStatement("for");
    this.exitScope();
    this.labels.pop();
    return this.finishNode(node, isForIn ? "ForInStatement" : "ForOfStatement")
  };

  // Parse a list of variable declarations.

  pp$8.parseVar = function(node, isFor, kind, allowMissingInitializer) {
    node.declarations = [];
    node.kind = kind;
    for (;;) {
      var decl = this.startNode();
      this.parseVarId(decl, kind);
      if (this.eat(types$1.eq)) {
        decl.init = this.parseMaybeAssign(isFor);
      } else if (!allowMissingInitializer && kind === "const" && !(this.type === types$1._in || (this.options.ecmaVersion >= 6 && this.isContextual("of")))) {
        this.unexpected();
      } else if (!allowMissingInitializer && (kind === "using" || kind === "await using") && this.options.ecmaVersion >= 17 && this.type !== types$1._in && !this.isContextual("of")) {
        this.raise(this.lastTokEnd, ("Missing initializer in " + kind + " declaration"));
      } else if (!allowMissingInitializer && decl.id.type !== "Identifier" && !(isFor && (this.type === types$1._in || this.isContextual("of")))) {
        this.raise(this.lastTokEnd, "Complex binding patterns require an initialization value");
      } else {
        decl.init = null;
      }
      node.declarations.push(this.finishNode(decl, "VariableDeclarator"));
      if (!this.eat(types$1.comma)) { break }
    }
    return node
  };

  pp$8.parseVarId = function(decl, kind) {
    decl.id = kind === "using" || kind === "await using"
      ? this.parseIdent()
      : this.parseBindingAtom();

    this.checkLValPattern(decl.id, kind === "var" ? BIND_VAR : BIND_LEXICAL, false);
  };

  var FUNC_STATEMENT = 1, FUNC_HANGING_STATEMENT = 2, FUNC_NULLABLE_ID = 4;

  // Parse a function declaration or literal (depending on the
  // `statement & FUNC_STATEMENT`).

  // Remove `allowExpressionBody` for 7.0.0, as it is only called with false
  pp$8.parseFunction = function(node, statement, allowExpressionBody, isAsync, forInit) {
    this.initFunction(node);
    if (this.options.ecmaVersion >= 9 || this.options.ecmaVersion >= 6 && !isAsync) {
      if (this.type === types$1.star && (statement & FUNC_HANGING_STATEMENT))
        { this.unexpected(); }
      node.generator = this.eat(types$1.star);
    }
    if (this.options.ecmaVersion >= 8)
      { node.async = !!isAsync; }

    if (statement & FUNC_STATEMENT) {
      node.id = (statement & FUNC_NULLABLE_ID) && this.type !== types$1.name ? null : this.parseIdent();
      if (node.id && !(statement & FUNC_HANGING_STATEMENT))
        // If it is a regular function declaration in sloppy mode, then it is
        // subject to Annex B semantics (BIND_FUNCTION). Otherwise, the binding
        // mode depends on properties of the current scope (see
        // treatFunctionsAsVar).
        { this.checkLValSimple(node.id, (this.strict || node.generator || node.async) ? this.treatFunctionsAsVar ? BIND_VAR : BIND_LEXICAL : BIND_FUNCTION); }
    }

    var oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
    this.yieldPos = 0;
    this.awaitPos = 0;
    this.awaitIdentPos = 0;
    this.enterScope(functionFlags(node.async, node.generator));

    if (!(statement & FUNC_STATEMENT))
      { node.id = this.type === types$1.name ? this.parseIdent() : null; }

    this.parseFunctionParams(node);
    this.parseFunctionBody(node, allowExpressionBody, false, forInit);

    this.yieldPos = oldYieldPos;
    this.awaitPos = oldAwaitPos;
    this.awaitIdentPos = oldAwaitIdentPos;
    return this.finishNode(node, (statement & FUNC_STATEMENT) ? "FunctionDeclaration" : "FunctionExpression")
  };

  pp$8.parseFunctionParams = function(node) {
    this.expect(types$1.parenL);
    node.params = this.parseBindingList(types$1.parenR, false, this.options.ecmaVersion >= 8);
    this.checkYieldAwaitInDefaultParams();
  };

  // Parse a class declaration or literal (depending on the
  // `isStatement` parameter).

  pp$8.parseClass = function(node, isStatement) {
    this.next();

    // ecma-262 14.6 Class Definitions
    // A class definition is always strict mode code.
    var oldStrict = this.strict;
    this.strict = true;

    this.parseClassId(node, isStatement);
    this.parseClassSuper(node);
    var privateNameMap = this.enterClassBody();
    var classBody = this.startNode();
    var hadConstructor = false;
    classBody.body = [];
    this.expect(types$1.braceL);
    while (this.type !== types$1.braceR) {
      var element = this.parseClassElement(node.superClass !== null);
      if (element) {
        classBody.body.push(element);
        if (element.type === "MethodDefinition" && element.kind === "constructor") {
          if (hadConstructor) { this.raiseRecoverable(element.start, "Duplicate constructor in the same class"); }
          hadConstructor = true;
        } else if (element.key && element.key.type === "PrivateIdentifier" && isPrivateNameConflicted(privateNameMap, element)) {
          this.raiseRecoverable(element.key.start, ("Identifier '#" + (element.key.name) + "' has already been declared"));
        }
      }
    }
    this.strict = oldStrict;
    this.next();
    node.body = this.finishNode(classBody, "ClassBody");
    this.exitClassBody();
    return this.finishNode(node, isStatement ? "ClassDeclaration" : "ClassExpression")
  };

  pp$8.parseClassElement = function(constructorAllowsSuper) {
    if (this.eat(types$1.semi)) { return null }

    var ecmaVersion = this.options.ecmaVersion;
    var node = this.startNode();
    var keyName = "";
    var isGenerator = false;
    var isAsync = false;
    var kind = "method";
    var isStatic = false;

    if (this.eatContextual("static")) {
      // Parse static init block
      if (ecmaVersion >= 13 && this.eat(types$1.braceL)) {
        this.parseClassStaticBlock(node);
        return node
      }
      if (this.isClassElementNameStart() || this.type === types$1.star) {
        isStatic = true;
      } else {
        keyName = "static";
      }
    }
    node.static = isStatic;
    if (!keyName && ecmaVersion >= 8 && this.eatContextual("async")) {
      if ((this.isClassElementNameStart() || this.type === types$1.star) && !this.canInsertSemicolon()) {
        isAsync = true;
      } else {
        keyName = "async";
      }
    }
    if (!keyName && (ecmaVersion >= 9 || !isAsync) && this.eat(types$1.star)) {
      isGenerator = true;
    }
    if (!keyName && !isAsync && !isGenerator) {
      var lastValue = this.value;
      if (this.eatContextual("get") || this.eatContextual("set")) {
        if (this.isClassElementNameStart()) {
          kind = lastValue;
        } else {
          keyName = lastValue;
        }
      }
    }

    // Parse element name
    if (keyName) {
      // 'async', 'get', 'set', or 'static' were not a keyword contextually.
      // The last token is any of those. Make it the element name.
      node.computed = false;
      node.key = this.startNodeAt(this.lastTokStart, this.lastTokStartLoc);
      node.key.name = keyName;
      this.finishNode(node.key, "Identifier");
    } else {
      this.parseClassElementName(node);
    }

    // Parse element value
    if (ecmaVersion < 13 || this.type === types$1.parenL || kind !== "method" || isGenerator || isAsync) {
      var isConstructor = !node.static && checkKeyName(node, "constructor");
      var allowsDirectSuper = isConstructor && constructorAllowsSuper;
      // Couldn't move this check into the 'parseClassMethod' method for backward compatibility.
      if (isConstructor && kind !== "method") { this.raise(node.key.start, "Constructor can't have get/set modifier"); }
      node.kind = isConstructor ? "constructor" : kind;
      this.parseClassMethod(node, isGenerator, isAsync, allowsDirectSuper);
    } else {
      this.parseClassField(node);
    }

    return node
  };

  pp$8.isClassElementNameStart = function() {
    return (
      this.type === types$1.name ||
      this.type === types$1.privateId ||
      this.type === types$1.num ||
      this.type === types$1.string ||
      this.type === types$1.bracketL ||
      this.type.keyword
    )
  };

  pp$8.parseClassElementName = function(element) {
    if (this.type === types$1.privateId) {
      if (this.value === "constructor") {
        this.raise(this.start, "Classes can't have an element named '#constructor'");
      }
      element.computed = false;
      element.key = this.parsePrivateIdent();
    } else {
      this.parsePropertyName(element);
    }
  };

  pp$8.parseClassMethod = function(method, isGenerator, isAsync, allowsDirectSuper) {
    // Check key and flags
    var key = method.key;
    if (method.kind === "constructor") {
      if (isGenerator) { this.raise(key.start, "Constructor can't be a generator"); }
      if (isAsync) { this.raise(key.start, "Constructor can't be an async method"); }
    } else if (method.static && checkKeyName(method, "prototype")) {
      this.raise(key.start, "Classes may not have a static property named prototype");
    }

    // Parse value
    var value = method.value = this.parseMethod(isGenerator, isAsync, allowsDirectSuper);

    // Check value
    if (method.kind === "get" && value.params.length !== 0)
      { this.raiseRecoverable(value.start, "getter should have no params"); }
    if (method.kind === "set" && value.params.length !== 1)
      { this.raiseRecoverable(value.start, "setter should have exactly one param"); }
    if (method.kind === "set" && value.params[0].type === "RestElement")
      { this.raiseRecoverable(value.params[0].start, "Setter cannot use rest params"); }

    return this.finishNode(method, "MethodDefinition")
  };

  pp$8.parseClassField = function(field) {
    if (checkKeyName(field, "constructor")) {
      this.raise(field.key.start, "Classes can't have a field named 'constructor'");
    } else if (field.static && checkKeyName(field, "prototype")) {
      this.raise(field.key.start, "Classes can't have a static field named 'prototype'");
    }

    if (this.eat(types$1.eq)) {
      // To raise SyntaxError if 'arguments' exists in the initializer.
      this.enterScope(SCOPE_CLASS_FIELD_INIT | SCOPE_SUPER);
      field.value = this.parseMaybeAssign();
      this.exitScope();
    } else {
      field.value = null;
    }
    this.semicolon();

    return this.finishNode(field, "PropertyDefinition")
  };

  pp$8.parseClassStaticBlock = function(node) {
    node.body = [];

    var oldLabels = this.labels;
    this.labels = [];
    this.enterScope(SCOPE_CLASS_STATIC_BLOCK | SCOPE_SUPER);
    while (this.type !== types$1.braceR) {
      var stmt = this.parseStatement(null);
      node.body.push(stmt);
    }
    this.next();
    this.exitScope();
    this.labels = oldLabels;

    return this.finishNode(node, "StaticBlock")
  };

  pp$8.parseClassId = function(node, isStatement) {
    if (this.type === types$1.name) {
      node.id = this.parseIdent();
      if (isStatement)
        { this.checkLValSimple(node.id, BIND_LEXICAL, false); }
    } else {
      if (isStatement === true)
        { this.unexpected(); }
      node.id = null;
    }
  };

  pp$8.parseClassSuper = function(node) {
    node.superClass = this.eat(types$1._extends) ? this.parseExprSubscripts(null, false) : null;
  };

  pp$8.enterClassBody = function() {
    var element = {declared: Object.create(null), used: []};
    this.privateNameStack.push(element);
    return element.declared
  };

  pp$8.exitClassBody = function() {
    var ref = this.privateNameStack.pop();
    var declared = ref.declared;
    var used = ref.used;
    if (!this.options.checkPrivateFields) { return }
    var len = this.privateNameStack.length;
    var parent = len === 0 ? null : this.privateNameStack[len - 1];
    for (var i = 0; i < used.length; ++i) {
      var id = used[i];
      if (!hasOwn(declared, id.name)) {
        if (parent) {
          parent.used.push(id);
        } else {
          this.raiseRecoverable(id.start, ("Private field '#" + (id.name) + "' must be declared in an enclosing class"));
        }
      }
    }
  };

  function isPrivateNameConflicted(privateNameMap, element) {
    var name = element.key.name;
    var curr = privateNameMap[name];

    var next = "true";
    if (element.type === "MethodDefinition" && (element.kind === "get" || element.kind === "set")) {
      next = (element.static ? "s" : "i") + element.kind;
    }

    // `class { get #a(){}; static set #a(_){} }` is also conflict.
    if (
      curr === "iget" && next === "iset" ||
      curr === "iset" && next === "iget" ||
      curr === "sget" && next === "sset" ||
      curr === "sset" && next === "sget"
    ) {
      privateNameMap[name] = "true";
      return false
    } else if (!curr) {
      privateNameMap[name] = next;
      return false
    } else {
      return true
    }
  }

  function checkKeyName(node, name) {
    var computed = node.computed;
    var key = node.key;
    return !computed && (
      key.type === "Identifier" && key.name === name ||
      key.type === "Literal" && key.value === name
    )
  }

  // Parses module export declaration.

  pp$8.parseExportAllDeclaration = function(node, exports$1) {
    if (this.options.ecmaVersion >= 11) {
      if (this.eatContextual("as")) {
        node.exported = this.parseModuleExportName();
        this.checkExport(exports$1, node.exported, this.lastTokStart);
      } else {
        node.exported = null;
      }
    }
    this.expectContextual("from");
    if (this.type !== types$1.string) { this.unexpected(); }
    node.source = this.parseExprAtom();
    if (this.options.ecmaVersion >= 16)
      { node.attributes = this.parseWithClause(); }
    this.semicolon();
    return this.finishNode(node, "ExportAllDeclaration")
  };

  pp$8.parseExport = function(node, exports$1) {
    this.next();
    // export * from '...'
    if (this.eat(types$1.star)) {
      return this.parseExportAllDeclaration(node, exports$1)
    }
    if (this.eat(types$1._default)) { // export default ...
      this.checkExport(exports$1, "default", this.lastTokStart);
      node.declaration = this.parseExportDefaultDeclaration();
      return this.finishNode(node, "ExportDefaultDeclaration")
    }
    // export var|const|let|function|class ...
    if (this.shouldParseExportStatement()) {
      node.declaration = this.parseExportDeclaration(node);
      if (node.declaration.type === "VariableDeclaration")
        { this.checkVariableExport(exports$1, node.declaration.declarations); }
      else
        { this.checkExport(exports$1, node.declaration.id, node.declaration.id.start); }
      node.specifiers = [];
      node.source = null;
      if (this.options.ecmaVersion >= 16)
        { node.attributes = []; }
    } else { // export { x, y as z } [from '...']
      node.declaration = null;
      node.specifiers = this.parseExportSpecifiers(exports$1);
      if (this.eatContextual("from")) {
        if (this.type !== types$1.string) { this.unexpected(); }
        node.source = this.parseExprAtom();
        if (this.options.ecmaVersion >= 16)
          { node.attributes = this.parseWithClause(); }
      } else {
        for (var i = 0, list = node.specifiers; i < list.length; i += 1) {
          // check for keywords used as local names
          var spec = list[i];

          this.checkUnreserved(spec.local);
          // check if export is defined
          this.checkLocalExport(spec.local);

          if (spec.local.type === "Literal") {
            this.raise(spec.local.start, "A string literal cannot be used as an exported binding without `from`.");
          }
        }

        node.source = null;
        if (this.options.ecmaVersion >= 16)
          { node.attributes = []; }
      }
      this.semicolon();
    }
    return this.finishNode(node, "ExportNamedDeclaration")
  };

  pp$8.parseExportDeclaration = function(node) {
    return this.parseStatement(null)
  };

  pp$8.parseExportDefaultDeclaration = function() {
    var isAsync;
    if (this.type === types$1._function || (isAsync = this.isAsyncFunction())) {
      var fNode = this.startNode();
      this.next();
      if (isAsync) { this.next(); }
      return this.parseFunction(fNode, FUNC_STATEMENT | FUNC_NULLABLE_ID, false, isAsync)
    } else if (this.type === types$1._class) {
      var cNode = this.startNode();
      return this.parseClass(cNode, "nullableID")
    } else {
      var declaration = this.parseMaybeAssign();
      this.semicolon();
      return declaration
    }
  };

  pp$8.checkExport = function(exports$1, name, pos) {
    if (!exports$1) { return }
    if (typeof name !== "string")
      { name = name.type === "Identifier" ? name.name : name.value; }
    if (hasOwn(exports$1, name))
      { this.raiseRecoverable(pos, "Duplicate export '" + name + "'"); }
    exports$1[name] = true;
  };

  pp$8.checkPatternExport = function(exports$1, pat) {
    var type = pat.type;
    if (type === "Identifier")
      { this.checkExport(exports$1, pat, pat.start); }
    else if (type === "ObjectPattern")
      { for (var i = 0, list = pat.properties; i < list.length; i += 1)
        {
          var prop = list[i];

          this.checkPatternExport(exports$1, prop);
        } }
    else if (type === "ArrayPattern")
      { for (var i$1 = 0, list$1 = pat.elements; i$1 < list$1.length; i$1 += 1) {
        var elt = list$1[i$1];

          if (elt) { this.checkPatternExport(exports$1, elt); }
      } }
    else if (type === "Property")
      { this.checkPatternExport(exports$1, pat.value); }
    else if (type === "AssignmentPattern")
      { this.checkPatternExport(exports$1, pat.left); }
    else if (type === "RestElement")
      { this.checkPatternExport(exports$1, pat.argument); }
  };

  pp$8.checkVariableExport = function(exports$1, decls) {
    if (!exports$1) { return }
    for (var i = 0, list = decls; i < list.length; i += 1)
      {
      var decl = list[i];

      this.checkPatternExport(exports$1, decl.id);
    }
  };

  pp$8.shouldParseExportStatement = function() {
    return this.type.keyword === "var" ||
      this.type.keyword === "const" ||
      this.type.keyword === "class" ||
      this.type.keyword === "function" ||
      this.isLet() ||
      this.isAsyncFunction()
  };

  // Parses a comma-separated list of module exports.

  pp$8.parseExportSpecifier = function(exports$1) {
    var node = this.startNode();
    node.local = this.parseModuleExportName();

    node.exported = this.eatContextual("as") ? this.parseModuleExportName() : node.local;
    this.checkExport(
      exports$1,
      node.exported,
      node.exported.start
    );

    return this.finishNode(node, "ExportSpecifier")
  };

  pp$8.parseExportSpecifiers = function(exports$1) {
    var nodes = [], first = true;
    // export { x, y as z } [from '...']
    this.expect(types$1.braceL);
    while (!this.eat(types$1.braceR)) {
      if (!first) {
        this.expect(types$1.comma);
        if (this.afterTrailingComma(types$1.braceR)) { break }
      } else { first = false; }

      nodes.push(this.parseExportSpecifier(exports$1));
    }
    return nodes
  };

  // Parses import declaration.

  pp$8.parseImport = function(node) {
    this.next();

    // import '...'
    if (this.type === types$1.string) {
      node.specifiers = empty$1;
      node.source = this.parseExprAtom();
    } else {
      node.specifiers = this.parseImportSpecifiers();
      this.expectContextual("from");
      node.source = this.type === types$1.string ? this.parseExprAtom() : this.unexpected();
    }
    if (this.options.ecmaVersion >= 16)
      { node.attributes = this.parseWithClause(); }
    this.semicolon();
    return this.finishNode(node, "ImportDeclaration")
  };

  // Parses a comma-separated list of module imports.

  pp$8.parseImportSpecifier = function() {
    var node = this.startNode();
    node.imported = this.parseModuleExportName();

    if (this.eatContextual("as")) {
      node.local = this.parseIdent();
    } else {
      this.checkUnreserved(node.imported);
      node.local = node.imported;
    }
    this.checkLValSimple(node.local, BIND_LEXICAL);

    return this.finishNode(node, "ImportSpecifier")
  };

  pp$8.parseImportDefaultSpecifier = function() {
    // import defaultObj, { x, y as z } from '...'
    var node = this.startNode();
    node.local = this.parseIdent();
    this.checkLValSimple(node.local, BIND_LEXICAL);
    return this.finishNode(node, "ImportDefaultSpecifier")
  };

  pp$8.parseImportNamespaceSpecifier = function() {
    var node = this.startNode();
    this.next();
    this.expectContextual("as");
    node.local = this.parseIdent();
    this.checkLValSimple(node.local, BIND_LEXICAL);
    return this.finishNode(node, "ImportNamespaceSpecifier")
  };

  pp$8.parseImportSpecifiers = function() {
    var nodes = [], first = true;
    if (this.type === types$1.name) {
      nodes.push(this.parseImportDefaultSpecifier());
      if (!this.eat(types$1.comma)) { return nodes }
    }
    if (this.type === types$1.star) {
      nodes.push(this.parseImportNamespaceSpecifier());
      return nodes
    }
    this.expect(types$1.braceL);
    while (!this.eat(types$1.braceR)) {
      if (!first) {
        this.expect(types$1.comma);
        if (this.afterTrailingComma(types$1.braceR)) { break }
      } else { first = false; }

      nodes.push(this.parseImportSpecifier());
    }
    return nodes
  };

  pp$8.parseWithClause = function() {
    var nodes = [];
    if (!this.eat(types$1._with)) {
      return nodes
    }
    this.expect(types$1.braceL);
    var attributeKeys = {};
    var first = true;
    while (!this.eat(types$1.braceR)) {
      if (!first) {
        this.expect(types$1.comma);
        if (this.afterTrailingComma(types$1.braceR)) { break }
      } else { first = false; }

      var attr = this.parseImportAttribute();
      var keyName = attr.key.type === "Identifier" ? attr.key.name : attr.key.value;
      if (hasOwn(attributeKeys, keyName))
        { this.raiseRecoverable(attr.key.start, "Duplicate attribute key '" + keyName + "'"); }
      attributeKeys[keyName] = true;
      nodes.push(attr);
    }
    return nodes
  };

  pp$8.parseImportAttribute = function() {
    var node = this.startNode();
    node.key = this.type === types$1.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never");
    this.expect(types$1.colon);
    if (this.type !== types$1.string) {
      this.unexpected();
    }
    node.value = this.parseExprAtom();
    return this.finishNode(node, "ImportAttribute")
  };

  pp$8.parseModuleExportName = function() {
    if (this.options.ecmaVersion >= 13 && this.type === types$1.string) {
      var stringLiteral = this.parseLiteral(this.value);
      if (loneSurrogate.test(stringLiteral.value)) {
        this.raise(stringLiteral.start, "An export name cannot include a lone surrogate.");
      }
      return stringLiteral
    }
    return this.parseIdent(true)
  };

  // Set `ExpressionStatement#directive` property for directive prologues.
  pp$8.adaptDirectivePrologue = function(statements) {
    for (var i = 0; i < statements.length && this.isDirectiveCandidate(statements[i]); ++i) {
      statements[i].directive = statements[i].expression.raw.slice(1, -1);
    }
  };
  pp$8.isDirectiveCandidate = function(statement) {
    return (
      this.options.ecmaVersion >= 5 &&
      statement.type === "ExpressionStatement" &&
      statement.expression.type === "Literal" &&
      typeof statement.expression.value === "string" &&
      // Reject parenthesized strings.
      (this.input[statement.start] === "\"" || this.input[statement.start] === "'")
    )
  };

  var pp$7 = Parser.prototype;

  // Convert existing expression atom to assignable pattern
  // if possible.

  pp$7.toAssignable = function(node, isBinding, refDestructuringErrors) {
    if (this.options.ecmaVersion >= 6 && node) {
      switch (node.type) {
      case "Identifier":
        if (this.inAsync && node.name === "await")
          { this.raise(node.start, "Cannot use 'await' as identifier inside an async function"); }
        break

      case "ObjectPattern":
      case "ArrayPattern":
      case "AssignmentPattern":
      case "RestElement":
        break

      case "ObjectExpression":
        node.type = "ObjectPattern";
        if (refDestructuringErrors) { this.checkPatternErrors(refDestructuringErrors, true); }
        for (var i = 0, list = node.properties; i < list.length; i += 1) {
          var prop = list[i];

        this.toAssignable(prop, isBinding);
          // Early error:
          //   AssignmentRestProperty[Yield, Await] :
          //     `...` DestructuringAssignmentTarget[Yield, Await]
          //
          //   It is a Syntax Error if |DestructuringAssignmentTarget| is an |ArrayLiteral| or an |ObjectLiteral|.
          if (
            prop.type === "RestElement" &&
            (prop.argument.type === "ArrayPattern" || prop.argument.type === "ObjectPattern")
          ) {
            this.raise(prop.argument.start, "Unexpected token");
          }
        }
        break

      case "Property":
        // AssignmentProperty has type === "Property"
        if (node.kind !== "init") { this.raise(node.key.start, "Object pattern can't contain getter or setter"); }
        this.toAssignable(node.value, isBinding);
        break

      case "ArrayExpression":
        node.type = "ArrayPattern";
        if (refDestructuringErrors) { this.checkPatternErrors(refDestructuringErrors, true); }
        this.toAssignableList(node.elements, isBinding);
        break

      case "SpreadElement":
        node.type = "RestElement";
        this.toAssignable(node.argument, isBinding);
        if (node.argument.type === "AssignmentPattern")
          { this.raise(node.argument.start, "Rest elements cannot have a default value"); }
        break

      case "AssignmentExpression":
        if (node.operator !== "=") { this.raise(node.left.end, "Only '=' operator can be used for specifying default value."); }
        node.type = "AssignmentPattern";
        delete node.operator;
        this.toAssignable(node.left, isBinding);
        break

      case "ParenthesizedExpression":
        this.toAssignable(node.expression, isBinding, refDestructuringErrors);
        break

      case "ChainExpression":
        this.raiseRecoverable(node.start, "Optional chaining cannot appear in left-hand side");
        break

      case "MemberExpression":
        if (!isBinding) { break }

      default:
        this.raise(node.start, "Assigning to rvalue");
      }
    } else if (refDestructuringErrors) { this.checkPatternErrors(refDestructuringErrors, true); }
    return node
  };

  // Convert list of expression atoms to binding list.

  pp$7.toAssignableList = function(exprList, isBinding) {
    var end = exprList.length;
    for (var i = 0; i < end; i++) {
      var elt = exprList[i];
      if (elt) { this.toAssignable(elt, isBinding); }
    }
    if (end) {
      var last = exprList[end - 1];
      if (this.options.ecmaVersion === 6 && isBinding && last && last.type === "RestElement" && last.argument.type !== "Identifier")
        { this.unexpected(last.argument.start); }
    }
    return exprList
  };

  // Parses spread element.

  pp$7.parseSpread = function(refDestructuringErrors) {
    var node = this.startNode();
    this.next();
    node.argument = this.parseMaybeAssign(false, refDestructuringErrors);
    return this.finishNode(node, "SpreadElement")
  };

  pp$7.parseRestBinding = function() {
    var node = this.startNode();
    this.next();

    // RestElement inside of a function parameter must be an identifier
    if (this.options.ecmaVersion === 6 && this.type !== types$1.name)
      { this.unexpected(); }

    node.argument = this.parseBindingAtom();

    return this.finishNode(node, "RestElement")
  };

  // Parses lvalue (assignable) atom.

  pp$7.parseBindingAtom = function() {
    if (this.options.ecmaVersion >= 6) {
      switch (this.type) {
      case types$1.bracketL:
        var node = this.startNode();
        this.next();
        node.elements = this.parseBindingList(types$1.bracketR, true, true);
        return this.finishNode(node, "ArrayPattern")

      case types$1.braceL:
        return this.parseObj(true)
      }
    }
    return this.parseIdent()
  };

  pp$7.parseBindingList = function(close, allowEmpty, allowTrailingComma, allowModifiers) {
    var elts = [], first = true;
    while (!this.eat(close)) {
      if (first) { first = false; }
      else { this.expect(types$1.comma); }
      if (allowEmpty && this.type === types$1.comma) {
        elts.push(null);
      } else if (allowTrailingComma && this.afterTrailingComma(close)) {
        break
      } else if (this.type === types$1.ellipsis) {
        var rest = this.parseRestBinding();
        this.parseBindingListItem(rest);
        elts.push(rest);
        if (this.type === types$1.comma) { this.raiseRecoverable(this.start, "Comma is not permitted after the rest element"); }
        this.expect(close);
        break
      } else {
        elts.push(this.parseAssignableListItem(allowModifiers));
      }
    }
    return elts
  };

  pp$7.parseAssignableListItem = function(allowModifiers) {
    var elem = this.parseMaybeDefault(this.start, this.startLoc);
    this.parseBindingListItem(elem);
    return elem
  };

  pp$7.parseBindingListItem = function(param) {
    return param
  };

  // Parses assignment pattern around given atom if possible.

  pp$7.parseMaybeDefault = function(startPos, startLoc, left) {
    left = left || this.parseBindingAtom();
    if (this.options.ecmaVersion < 6 || !this.eat(types$1.eq)) { return left }
    var node = this.startNodeAt(startPos, startLoc);
    node.left = left;
    node.right = this.parseMaybeAssign();
    return this.finishNode(node, "AssignmentPattern")
  };

  // The following three functions all verify that a node is an lvalue —
  // something that can be bound, or assigned to. In order to do so, they perform
  // a variety of checks:
  //
  // - Check that none of the bound/assigned-to identifiers are reserved words.
  // - Record name declarations for bindings in the appropriate scope.
  // - Check duplicate argument names, if checkClashes is set.
  //
  // If a complex binding pattern is encountered (e.g., object and array
  // destructuring), the entire pattern is recursively checked.
  //
  // There are three versions of checkLVal*() appropriate for different
  // circumstances:
  //
  // - checkLValSimple() shall be used if the syntactic construct supports
  //   nothing other than identifiers and member expressions. Parenthesized
  //   expressions are also correctly handled. This is generally appropriate for
  //   constructs for which the spec says
  //
  //   > It is a Syntax Error if AssignmentTargetType of [the production] is not
  //   > simple.
  //
  //   It is also appropriate for checking if an identifier is valid and not
  //   defined elsewhere, like import declarations or function/class identifiers.
  //
  //   Examples where this is used include:
  //     a += …;
  //     import a from '…';
  //   where a is the node to be checked.
  //
  // - checkLValPattern() shall be used if the syntactic construct supports
  //   anything checkLValSimple() supports, as well as object and array
  //   destructuring patterns. This is generally appropriate for constructs for
  //   which the spec says
  //
  //   > It is a Syntax Error if [the production] is neither an ObjectLiteral nor
  //   > an ArrayLiteral and AssignmentTargetType of [the production] is not
  //   > simple.
  //
  //   Examples where this is used include:
  //     (a = …);
  //     const a = …;
  //     try { … } catch (a) { … }
  //   where a is the node to be checked.
  //
  // - checkLValInnerPattern() shall be used if the syntactic construct supports
  //   anything checkLValPattern() supports, as well as default assignment
  //   patterns, rest elements, and other constructs that may appear within an
  //   object or array destructuring pattern.
  //
  //   As a special case, function parameters also use checkLValInnerPattern(),
  //   as they also support defaults and rest constructs.
  //
  // These functions deliberately support both assignment and binding constructs,
  // as the logic for both is exceedingly similar. If the node is the target of
  // an assignment, then bindingType should be set to BIND_NONE. Otherwise, it
  // should be set to the appropriate BIND_* constant, like BIND_VAR or
  // BIND_LEXICAL.
  //
  // If the function is called with a non-BIND_NONE bindingType, then
  // additionally a checkClashes object may be specified to allow checking for
  // duplicate argument names. checkClashes is ignored if the provided construct
  // is an assignment (i.e., bindingType is BIND_NONE).

  pp$7.checkLValSimple = function(expr, bindingType, checkClashes) {
    if ( bindingType === void 0 ) bindingType = BIND_NONE;

    var isBind = bindingType !== BIND_NONE;

    switch (expr.type) {
    case "Identifier":
      if (this.strict && this.reservedWordsStrictBind.test(expr.name))
        { this.raiseRecoverable(expr.start, (isBind ? "Binding " : "Assigning to ") + expr.name + " in strict mode"); }
      if (isBind) {
        if (bindingType === BIND_LEXICAL && expr.name === "let")
          { this.raiseRecoverable(expr.start, "let is disallowed as a lexically bound name"); }
        if (checkClashes) {
          if (hasOwn(checkClashes, expr.name))
            { this.raiseRecoverable(expr.start, "Argument name clash"); }
          checkClashes[expr.name] = true;
        }
        if (bindingType !== BIND_OUTSIDE) { this.declareName(expr.name, bindingType, expr.start); }
      }
      break

    case "ChainExpression":
      this.raiseRecoverable(expr.start, "Optional chaining cannot appear in left-hand side");
      break

    case "MemberExpression":
      if (isBind) { this.raiseRecoverable(expr.start, "Binding member expression"); }
      break

    case "ParenthesizedExpression":
      if (isBind) { this.raiseRecoverable(expr.start, "Binding parenthesized expression"); }
      return this.checkLValSimple(expr.expression, bindingType, checkClashes)

    default:
      this.raise(expr.start, (isBind ? "Binding" : "Assigning to") + " rvalue");
    }
  };

  pp$7.checkLValPattern = function(expr, bindingType, checkClashes) {
    if ( bindingType === void 0 ) bindingType = BIND_NONE;

    switch (expr.type) {
    case "ObjectPattern":
      for (var i = 0, list = expr.properties; i < list.length; i += 1) {
        var prop = list[i];

      this.checkLValInnerPattern(prop, bindingType, checkClashes);
      }
      break

    case "ArrayPattern":
      for (var i$1 = 0, list$1 = expr.elements; i$1 < list$1.length; i$1 += 1) {
        var elem = list$1[i$1];

      if (elem) { this.checkLValInnerPattern(elem, bindingType, checkClashes); }
      }
      break

    default:
      this.checkLValSimple(expr, bindingType, checkClashes);
    }
  };

  pp$7.checkLValInnerPattern = function(expr, bindingType, checkClashes) {
    if ( bindingType === void 0 ) bindingType = BIND_NONE;

    switch (expr.type) {
    case "Property":
      // AssignmentProperty has type === "Property"
      this.checkLValInnerPattern(expr.value, bindingType, checkClashes);
      break

    case "AssignmentPattern":
      this.checkLValPattern(expr.left, bindingType, checkClashes);
      break

    case "RestElement":
      this.checkLValPattern(expr.argument, bindingType, checkClashes);
      break

    default:
      this.checkLValPattern(expr, bindingType, checkClashes);
    }
  };

  // The algorithm used to determine whether a regexp can appear at a
  // given point in the program is loosely based on sweet.js' approach.
  // See https://github.com/mozilla/sweet.js/wiki/design


  var TokContext = function TokContext(token, isExpr, preserveSpace, override, generator) {
    this.token = token;
    this.isExpr = !!isExpr;
    this.preserveSpace = !!preserveSpace;
    this.override = override;
    this.generator = !!generator;
  };

  var types = {
    b_stat: new TokContext("{", false),
    b_expr: new TokContext("{", true),
    b_tmpl: new TokContext("${", false),
    p_stat: new TokContext("(", false),
    p_expr: new TokContext("(", true),
    q_tmpl: new TokContext("`", true, true, function (p) { return p.tryReadTemplateToken(); }),
    f_stat: new TokContext("function", false),
    f_expr: new TokContext("function", true),
    f_expr_gen: new TokContext("function", true, false, null, true),
    f_gen: new TokContext("function", false, false, null, true)
  };

  var pp$6 = Parser.prototype;

  pp$6.initialContext = function() {
    return [types.b_stat]
  };

  pp$6.curContext = function() {
    return this.context[this.context.length - 1]
  };

  pp$6.braceIsBlock = function(prevType) {
    var parent = this.curContext();
    if (parent === types.f_expr || parent === types.f_stat)
      { return true }
    if (prevType === types$1.colon && (parent === types.b_stat || parent === types.b_expr))
      { return !parent.isExpr }

    // The check for `tt.name && exprAllowed` detects whether we are
    // after a `yield` or `of` construct. See the `updateContext` for
    // `tt.name`.
    if (prevType === types$1._return || prevType === types$1.name && this.exprAllowed)
      { return lineBreak.test(this.input.slice(this.lastTokEnd, this.start)) }
    if (prevType === types$1._else || prevType === types$1.semi || prevType === types$1.eof || prevType === types$1.parenR || prevType === types$1.arrow)
      { return true }
    if (prevType === types$1.braceL)
      { return parent === types.b_stat }
    if (prevType === types$1._var || prevType === types$1._const || prevType === types$1.name)
      { return false }
    return !this.exprAllowed
  };

  pp$6.inGeneratorContext = function() {
    for (var i = this.context.length - 1; i >= 1; i--) {
      var context = this.context[i];
      if (context.token === "function")
        { return context.generator }
    }
    return false
  };

  pp$6.updateContext = function(prevType) {
    var update, type = this.type;
    if (type.keyword && prevType === types$1.dot)
      { this.exprAllowed = false; }
    else if (update = type.updateContext)
      { update.call(this, prevType); }
    else
      { this.exprAllowed = type.beforeExpr; }
  };

  // Used to handle edge cases when token context could not be inferred correctly during tokenization phase

  pp$6.overrideContext = function(tokenCtx) {
    if (this.curContext() !== tokenCtx) {
      this.context[this.context.length - 1] = tokenCtx;
    }
  };

  // Token-specific context update code

  types$1.parenR.updateContext = types$1.braceR.updateContext = function() {
    if (this.context.length === 1) {
      this.exprAllowed = true;
      return
    }
    var out = this.context.pop();
    if (out === types.b_stat && this.curContext().token === "function") {
      out = this.context.pop();
    }
    this.exprAllowed = !out.isExpr;
  };

  types$1.braceL.updateContext = function(prevType) {
    this.context.push(this.braceIsBlock(prevType) ? types.b_stat : types.b_expr);
    this.exprAllowed = true;
  };

  types$1.dollarBraceL.updateContext = function() {
    this.context.push(types.b_tmpl);
    this.exprAllowed = true;
  };

  types$1.parenL.updateContext = function(prevType) {
    var statementParens = prevType === types$1._if || prevType === types$1._for || prevType === types$1._with || prevType === types$1._while;
    this.context.push(statementParens ? types.p_stat : types.p_expr);
    this.exprAllowed = true;
  };

  types$1.incDec.updateContext = function() {
    // tokExprAllowed stays unchanged
  };

  types$1._function.updateContext = types$1._class.updateContext = function(prevType) {
    if (prevType.beforeExpr && prevType !== types$1._else &&
        !(prevType === types$1.semi && this.curContext() !== types.p_stat) &&
        !(prevType === types$1._return && lineBreak.test(this.input.slice(this.lastTokEnd, this.start))) &&
        !((prevType === types$1.colon || prevType === types$1.braceL) && this.curContext() === types.b_stat))
      { this.context.push(types.f_expr); }
    else
      { this.context.push(types.f_stat); }
    this.exprAllowed = false;
  };

  types$1.colon.updateContext = function() {
    if (this.curContext().token === "function") { this.context.pop(); }
    this.exprAllowed = true;
  };

  types$1.backQuote.updateContext = function() {
    if (this.curContext() === types.q_tmpl)
      { this.context.pop(); }
    else
      { this.context.push(types.q_tmpl); }
    this.exprAllowed = false;
  };

  types$1.star.updateContext = function(prevType) {
    if (prevType === types$1._function) {
      var index = this.context.length - 1;
      if (this.context[index] === types.f_expr)
        { this.context[index] = types.f_expr_gen; }
      else
        { this.context[index] = types.f_gen; }
    }
    this.exprAllowed = true;
  };

  types$1.name.updateContext = function(prevType) {
    var allowed = false;
    if (this.options.ecmaVersion >= 6 && prevType !== types$1.dot) {
      if (this.value === "of" && !this.exprAllowed ||
          this.value === "yield" && this.inGeneratorContext())
        { allowed = true; }
    }
    this.exprAllowed = allowed;
  };

  // A recursive descent parser operates by defining functions for all
  // syntactic elements, and recursively calling those, each function
  // advancing the input stream and returning an AST node. Precedence
  // of constructs (for example, the fact that `!x[1]` means `!(x[1])`
  // instead of `(!x)[1]` is handled by the fact that the parser
  // function that parses unary prefix operators is called first, and
  // in turn calls the function that parses `[]` subscripts — that
  // way, it'll receive the node for `x[1]` already parsed, and wraps
  // *that* in the unary operator node.
  //
  // Acorn uses an [operator precedence parser][opp] to handle binary
  // operator precedence, because it is much more compact than using
  // the technique outlined above, which uses different, nesting
  // functions to specify precedence, for all of the ten binary
  // precedence levels that JavaScript defines.
  //
  // [opp]: http://en.wikipedia.org/wiki/Operator-precedence_parser


  var pp$5 = Parser.prototype;

  // Check if property name clashes with already added.
  // Object/class getters and setters are not allowed to clash —
  // either with each other or with an init property — and in
  // strict mode, init properties are also not allowed to be repeated.

  pp$5.checkPropClash = function(prop, propHash, refDestructuringErrors) {
    if (this.options.ecmaVersion >= 9 && prop.type === "SpreadElement")
      { return }
    if (this.options.ecmaVersion >= 6 && (prop.computed || prop.method || prop.shorthand))
      { return }
    var key = prop.key;
    var name;
    switch (key.type) {
    case "Identifier": name = key.name; break
    case "Literal": name = String(key.value); break
    default: return
    }
    var kind = prop.kind;
    if (this.options.ecmaVersion >= 6) {
      if (name === "__proto__" && kind === "init") {
        if (propHash.proto) {
          if (refDestructuringErrors) {
            if (refDestructuringErrors.doubleProto < 0) {
              refDestructuringErrors.doubleProto = key.start;
            }
          } else {
            this.raiseRecoverable(key.start, "Redefinition of __proto__ property");
          }
        }
        propHash.proto = true;
      }
      return
    }
    name = "$" + name;
    var other = propHash[name];
    if (other) {
      var redefinition;
      if (kind === "init") {
        redefinition = this.strict && other.init || other.get || other.set;
      } else {
        redefinition = other.init || other[kind];
      }
      if (redefinition)
        { this.raiseRecoverable(key.start, "Redefinition of property"); }
    } else {
      other = propHash[name] = {
        init: false,
        get: false,
        set: false
      };
    }
    other[kind] = true;
  };

  // ### Expression parsing

  // These nest, from the most general expression type at the top to
  // 'atomic', nondivisible expression types at the bottom. Most of
  // the functions will simply let the function(s) below them parse,
  // and, *if* the syntactic construct they handle is present, wrap
  // the AST node that the inner parser gave them in another node.

  // Parse a full expression. The optional arguments are used to
  // forbid the `in` operator (in for loops initalization expressions)
  // and provide reference for storing '=' operator inside shorthand
  // property assignment in contexts where both object expression
  // and object pattern might appear (so it's possible to raise
  // delayed syntax error at correct position).

  pp$5.parseExpression = function(forInit, refDestructuringErrors) {
    var this$1$1 = this;

    return this.catchStackOverflow(function () {
      var startPos = this$1$1.start, startLoc = this$1$1.startLoc;
      var expr = this$1$1.parseMaybeAssign(forInit, refDestructuringErrors);
      if (this$1$1.type === types$1.comma) {
        var node = this$1$1.startNodeAt(startPos, startLoc);
        node.expressions = [expr];
        while (this$1$1.eat(types$1.comma)) { node.expressions.push(this$1$1.parseMaybeAssign(forInit, refDestructuringErrors)); }
        return this$1$1.finishNode(node, "SequenceExpression")
      }
      return expr
    })
  };

  // Parse an assignment expression. This includes applications of
  // operators like `+=`.

  pp$5.parseMaybeAssign = function(forInit, refDestructuringErrors, afterLeftParse) {
    if (this.isContextual("yield")) {
      if (this.inGenerator) { return this.parseYield(forInit) }
      // The tokenizer will assume an expression is allowed after
      // `yield`, but this isn't that kind of yield
      else { this.exprAllowed = false; }
    }

    var ownDestructuringErrors = false, oldParenAssign = -1, oldTrailingComma = -1, oldDoubleProto = -1;
    if (refDestructuringErrors) {
      oldParenAssign = refDestructuringErrors.parenthesizedAssign;
      oldTrailingComma = refDestructuringErrors.trailingComma;
      oldDoubleProto = refDestructuringErrors.doubleProto;
      refDestructuringErrors.parenthesizedAssign = refDestructuringErrors.trailingComma = -1;
    } else {
      refDestructuringErrors = new DestructuringErrors;
      ownDestructuringErrors = true;
    }

    var startPos = this.start, startLoc = this.startLoc;
    if (this.type === types$1.parenL || this.type === types$1.name) {
      this.potentialArrowAt = this.start;
      this.potentialArrowInForAwait = forInit === "await";
    }
    var left = this.parseMaybeConditional(forInit, refDestructuringErrors);
    if (afterLeftParse) { left = afterLeftParse.call(this, left, startPos, startLoc); }
    if (this.type.isAssign) {
      var node = this.startNodeAt(startPos, startLoc);
      node.operator = this.value;
      if (this.type === types$1.eq)
        { left = this.toAssignable(left, false, refDestructuringErrors); }
      if (!ownDestructuringErrors) {
        refDestructuringErrors.parenthesizedAssign = refDestructuringErrors.trailingComma = refDestructuringErrors.doubleProto = -1;
      }
      if (refDestructuringErrors.shorthandAssign >= left.start)
        { refDestructuringErrors.shorthandAssign = -1; } // reset because shorthand default was used correctly
      if (this.type === types$1.eq)
        { this.checkLValPattern(left); }
      else
        { this.checkLValSimple(left); }
      node.left = left;
      this.next();
      node.right = this.parseMaybeAssign(forInit);
      if (oldDoubleProto > -1) { refDestructuringErrors.doubleProto = oldDoubleProto; }
      return this.finishNode(node, "AssignmentExpression")
    } else {
      if (ownDestructuringErrors) { this.checkExpressionErrors(refDestructuringErrors, true); }
    }
    if (oldParenAssign > -1) { refDestructuringErrors.parenthesizedAssign = oldParenAssign; }
    if (oldTrailingComma > -1) { refDestructuringErrors.trailingComma = oldTrailingComma; }
    return left
  };

  // Parse a ternary conditional (`?:`) operator.

  pp$5.parseMaybeConditional = function(forInit, refDestructuringErrors) {
    var startPos = this.start, startLoc = this.startLoc;
    var expr = this.parseExprOps(forInit, refDestructuringErrors);
    if (this.checkExpressionErrors(refDestructuringErrors)) { return expr }
    if (!(expr.type === "ArrowFunctionExpression" && expr.start === startPos) && this.eat(types$1.question)) {
      var node = this.startNodeAt(startPos, startLoc);
      node.test = expr;
      node.consequent = this.parseMaybeAssign();
      this.expect(types$1.colon);
      node.alternate = this.parseMaybeAssign(forInit);
      return this.finishNode(node, "ConditionalExpression")
    }
    return expr
  };

  // Start the precedence parser.

  pp$5.parseExprOps = function(forInit, refDestructuringErrors) {
    var startPos = this.start, startLoc = this.startLoc;
    var expr = this.parseMaybeUnary(refDestructuringErrors, false, false, forInit);
    if (this.checkExpressionErrors(refDestructuringErrors)) { return expr }
    return expr.start === startPos && expr.type === "ArrowFunctionExpression" ? expr : this.parseExprOp(expr, startPos, startLoc, -1, forInit)
  };

  // Parse binary operators with the operator precedence parsing
  // algorithm. `left` is the left-hand side of the operator.
  // `minPrec` provides context that allows the function to stop and
  // defer further parser to one of its callers when it encounters an
  // operator that has a lower precedence than the set it is parsing.

  pp$5.parseExprOp = function(left, leftStartPos, leftStartLoc, minPrec, forInit) {
    var prec = this.type.binop;
    if (prec != null && (!forInit || this.type !== types$1._in)) {
      if (prec > minPrec) {
        var logical = this.type === types$1.logicalOR || this.type === types$1.logicalAND;
        var coalesce = this.type === types$1.coalesce;
        if (coalesce) {
          // Handle the precedence of `tt.coalesce` as equal to the range of logical expressions.
          // In other words, `node.right` shouldn't contain logical expressions in order to check the mixed error.
          prec = types$1.logicalAND.binop;
        }
        var op = this.value;
        this.next();
        var startPos = this.start, startLoc = this.startLoc;
        var right = this.parseExprOp(this.parseMaybeUnary(null, false, false, forInit), startPos, startLoc, prec, forInit);
        var node = this.buildBinary(leftStartPos, leftStartLoc, left, right, op, logical || coalesce);
        if ((logical && this.type === types$1.coalesce) || (coalesce && (this.type === types$1.logicalOR || this.type === types$1.logicalAND))) {
          this.raiseRecoverable(this.start, "Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses");
        }
        return this.parseExprOp(node, leftStartPos, leftStartLoc, minPrec, forInit)
      }
    }
    return left
  };

  pp$5.buildBinary = function(startPos, startLoc, left, right, op, logical) {
    if (right.type === "PrivateIdentifier") { this.raise(right.start, "Private identifier can only be left side of binary expression"); }
    var node = this.startNodeAt(startPos, startLoc);
    node.left = left;
    node.operator = op;
    node.right = right;
    return this.finishNode(node, logical ? "LogicalExpression" : "BinaryExpression")
  };

  // Parse unary operators, both prefix and postfix.

  pp$5.parseMaybeUnary = function(refDestructuringErrors, sawUnary, incDec, forInit) {
    var startPos = this.start, startLoc = this.startLoc, expr;
    if (this.isContextual("await") && this.canAwait) {
      expr = this.parseAwait(forInit);
      sawUnary = true;
    } else if (this.type.prefix) {
      var node = this.startNode(), update = this.type === types$1.incDec;
      node.operator = this.value;
      node.prefix = true;
      this.next();
      node.argument = this.parseMaybeUnary(null, true, update, forInit);
      this.checkExpressionErrors(refDestructuringErrors, true);
      if (update) { this.checkLValSimple(node.argument); }
      else if (this.strict && node.operator === "delete" && isLocalVariableAccess(node.argument))
        { this.raiseRecoverable(node.start, "Deleting local variable in strict mode"); }
      else if (node.operator === "delete" && isPrivateFieldAccess(node.argument))
        { this.raiseRecoverable(node.start, "Private fields can not be deleted"); }
      else { sawUnary = true; }
      expr = this.finishNode(node, update ? "UpdateExpression" : "UnaryExpression");
    } else if (!sawUnary && this.type === types$1.privateId) {
      if ((forInit || this.privateNameStack.length === 0) && this.options.checkPrivateFields) { this.unexpected(); }
      expr = this.parsePrivateIdent();
      // only could be private fields in 'in', such as #x in obj
      if (this.type !== types$1._in) { this.unexpected(); }
    } else {
      expr = this.parseExprSubscripts(refDestructuringErrors, forInit);
      if (this.checkExpressionErrors(refDestructuringErrors)) { return expr }
      while (this.type.postfix && !this.canInsertSemicolon()) {
        var node$1 = this.startNodeAt(startPos, startLoc);
        node$1.operator = this.value;
        node$1.prefix = false;
        node$1.argument = expr;
        this.checkLValSimple(expr);
        this.next();
        expr = this.finishNode(node$1, "UpdateExpression");
      }
    }

    if (!incDec && !(expr.type === "ArrowFunctionExpression" && expr.start === startPos) && this.eat(types$1.starstar)) {
      if (sawUnary)
        { this.unexpected(this.lastTokStart); }
      else
        { return this.buildBinary(startPos, startLoc, expr, this.parseMaybeUnary(null, false, false, forInit), "**", false) }
    } else {
      return expr
    }
  };

  function isLocalVariableAccess(node) {
    return (
      node.type === "Identifier" ||
      node.type === "ParenthesizedExpression" && isLocalVariableAccess(node.expression)
    )
  }

  function isPrivateFieldAccess(node) {
    return (
      node.type === "MemberExpression" && node.property.type === "PrivateIdentifier" ||
      node.type === "ChainExpression" && isPrivateFieldAccess(node.expression) ||
      node.type === "ParenthesizedExpression" && isPrivateFieldAccess(node.expression)
    )
  }

  // Parse call, dot, and `[]`-subscript expressions.

  pp$5.parseExprSubscripts = function(refDestructuringErrors, forInit) {
    var startPos = this.start, startLoc = this.startLoc;
    var expr = this.parseExprAtom(refDestructuringErrors, forInit);
    if (expr.type === "ArrowFunctionExpression" && this.input.slice(this.lastTokStart, this.lastTokEnd) !== ")")
      { return expr }
    var result = this.parseSubscripts(expr, startPos, startLoc, false, forInit);
    if (refDestructuringErrors && result.type === "MemberExpression") {
      if (refDestructuringErrors.parenthesizedAssign >= result.start) { refDestructuringErrors.parenthesizedAssign = -1; }
      if (refDestructuringErrors.parenthesizedBind >= result.start) { refDestructuringErrors.parenthesizedBind = -1; }
      if (refDestructuringErrors.trailingComma >= result.start) { refDestructuringErrors.trailingComma = -1; }
    }
    return result
  };

  pp$5.parseSubscripts = function(base, startPos, startLoc, noCalls, forInit) {
    var maybeAsyncArrow = this.options.ecmaVersion >= 8 && base.type === "Identifier" && base.name === "async" &&
        this.lastTokEnd === base.end && !this.canInsertSemicolon() && base.end - base.start === 5 &&
        this.potentialArrowAt === base.start;
    var optionalChained = false;

    while (true) {
      var element = this.parseSubscript(base, startPos, startLoc, noCalls, maybeAsyncArrow, optionalChained, forInit);

      if (element.optional) { optionalChained = true; }
      if (element === base || element.type === "ArrowFunctionExpression") {
        if (optionalChained) {
          var chainNode = this.startNodeAt(startPos, startLoc);
          chainNode.expression = element;
          element = this.finishNode(chainNode, "ChainExpression");
        }
        return element
      }

      base = element;
    }
  };

  pp$5.shouldParseAsyncArrow = function() {
    return !this.canInsertSemicolon() && this.eat(types$1.arrow)
  };

  pp$5.parseSubscriptAsyncArrow = function(startPos, startLoc, exprList, forInit) {
    return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), exprList, true, forInit)
  };

  pp$5.parseSubscript = function(base, startPos, startLoc, noCalls, maybeAsyncArrow, optionalChained, forInit) {
    var optionalSupported = this.options.ecmaVersion >= 11;
    var optional = optionalSupported && this.eat(types$1.questionDot);
    if (noCalls && optional) { this.raise(this.lastTokStart, "Optional chaining cannot appear in the callee of new expressions"); }

    var computed = this.eat(types$1.bracketL);
    if (computed || (optional && this.type !== types$1.parenL && this.type !== types$1.backQuote) || this.eat(types$1.dot)) {
      var node = this.startNodeAt(startPos, startLoc);
      node.object = base;
      if (computed) {
        node.property = this.parseExpression();
        this.expect(types$1.bracketR);
      } else if (this.type === types$1.privateId && base.type !== "Super") {
        node.property = this.parsePrivateIdent();
      } else {
        node.property = this.parseIdent(this.options.allowReserved !== "never");
      }
      node.computed = !!computed;
      if (optionalSupported) {
        node.optional = optional;
      }
      base = this.finishNode(node, "MemberExpression");
    } else if (!noCalls && this.eat(types$1.parenL)) {
      var refDestructuringErrors = new DestructuringErrors, oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;
      this.yieldPos = 0;
      this.awaitPos = 0;
      this.awaitIdentPos = 0;
      var exprList = this.parseExprList(types$1.parenR, this.options.ecmaVersion >= 8, false, refDestructuringErrors);
      if (maybeAsyncArrow && !optional && this.shouldParseAsyncArrow()) {
        this.checkPatternErrors(refDestructuringErrors, false);
        this.checkYieldAwaitInDefaultParams();
        if (this.awaitIdentPos > 0)
          { this.raise(this.awaitIdentPos, "Cannot use 'await' as identifier inside an async function"); }
        this.yieldPos = oldYieldPos;
        this.awaitPos = oldAwaitPos;
        this.awaitIdentPos = oldAwaitIdentPos;
        return this.parseSubscriptAsyncArrow(startPos, startLoc, exprList, forInit)
      }
      this.checkExpressionErrors(refDestructuringErrors, true);
      this.yieldPos = oldYieldPos || this.yieldPos;
      this.awaitPos = oldAwaitPos || this.awaitPos;
      this.awaitIdentPos = oldAwaitIdentPos || this.awaitIdentPos;
      var node$1 = this.startNodeAt(startPos, startLoc);
      node$1.callee = base;
      node$1.arguments = exprList;
      if (optionalSupported) {
        node$1.optional = optional;
      }
      base = this.finishNode(node$1, "CallExpression");
    } else if (this.type === types$1.backQuote) {
      if (optional || optionalChained) {
        this.raise(this.start, "Optional chaining cannot appear in the tag of tagged template expressions");
      }
      var node$2 = this.startNodeAt(startPos, startLoc);
      node$2.tag = base;
      node$2.quasi = this.parseTemplate({isTagged: true});
      base = this.finishNode(node$2, "TaggedTemplateExpression");
    }
    return base
  };

  // Parse an atomic expression — either a single token that is an
  // expression, an expression started by a keyword like `function` or
  // `new`, or an expression wrapped in punctuation like `()`, `[]`,
  // or `{}`.

  pp$5.parseExprAtom = function(refDestructuringErrors, forInit, forNew) {
    // If a division operator appears in an expression position, the
    // tokenizer got confused, and we force it to read a regexp instead.
    if (this.type === types$1.slash) { this.readRegexp(); }

    var node, canBeArrow = this.potentialArrowAt === this.start;
    switch (this.type) {
    case types$1._super:
      if (!this.allowSuper)
        { this.raise(this.start, "'super' keyword outside a method"); }
      node = this.startNode();
      this.next();
      if (this.type === types$1.parenL && !this.allowDirectSuper)
        { this.raise(node.start, "super() call outside constructor of a subclass"); }
      // The `super` keyword can appear at below:
      // SuperProperty:
      //     super [ Expression ]
      //     super . IdentifierName
      // SuperCall:
      //     super ( Arguments )
      if (this.type !== types$1.dot && this.type !== types$1.bracketL && this.type !== types$1.parenL)
        { this.unexpected(); }
      return this.finishNode(node, "Super")

    case types$1._this:
      node = this.startNode();
      this.next();
      return this.finishNode(node, "ThisExpression")

    case types$1.name:
      var startPos = this.start, startLoc = this.startLoc, containsEsc = this.containsEsc;
      var id = this.parseIdent(false);
      if (this.options.ecmaVersion >= 8 && !containsEsc && id.name === "async" && !this.canInsertSemicolon() && this.eat(types$1._function)) {
        this.overrideContext(types.f_expr);
        return this.parseFunction(this.startNodeAt(startPos, startLoc), 0, false, true, forInit)
      }
      if (canBeArrow && !this.canInsertSemicolon()) {
        if (this.eat(types$1.arrow))
          { return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id], false, forInit) }
        if (this.options.ecmaVersion >= 8 && id.name === "async" && this.type === types$1.name && !containsEsc &&
            (!this.potentialArrowInForAwait || this.value !== "of" || this.containsEsc)) {
          id = this.parseIdent(false);
          if (this.canInsertSemicolon() || !this.eat(types$1.arrow))
            { this.unexpected(); }
          return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), [id], true, forInit)
        }
      }
      return id

    case types$1.regexp:
      var value = this.value;
      node = this.parseLiteral(value.value);
      node.regex = {pattern: value.pattern, flags: value.flags};
      return node

    case types$1.num: case types$1.string:
      return this.parseLiteral(this.value)

    case types$1._null: case types$1._true: case types$1._false:
      node = this.startNode();
      node.value = this.type === types$1._null ? null : this.type === types$1._true;
      node.raw = this.type.keyword;
      this.next();
      return this.finishNode(node, "Literal")

    case types$1.parenL:
      var start = this.start, expr = this.parseParenAndDistinguishExpression(canBeArrow, forInit);
      if (refDestructuringErrors) {
        if (refDestructuringErrors.parenthesizedAssign < 0 && !this.isSimpleAssignTarget(expr))
          { refDestructuringErrors.parenthesizedAssign = start; }
        if (refDestructuringErrors.parenthesizedBind < 0)
          { refDestructuringErrors.parenthesizedBind = start; }
      }
      return expr

    case types$1.bracketL:
      node = this.startNode();
      this.next();
      node.elements = this.parseExprList(types$1.bracketR, true, true, refDestructuringErrors);
      return this.finishNode(node, "ArrayExpression")

    case types$1.braceL:
      this.overrideContext(types.b_expr);
      return this.parseObj(false, refDestructuringErrors)

    case types$1._function:
      node = this.startNode();
      this.next();
      return this.parseFunction(node, 0)

    case types$1._class:
      return this.parseClass(this.startNode(), false)

    case types$1._new:
      return this.parseNew()

    case types$1.backQuote:
      return this.parseTemplate()

    case types$1._import:
      if (this.options.ecmaVersion >= 11) {
        return this.parseExprImport(forNew)
      } else {
        return this.unexpected()
      }

    default:
      return this.parseExprAtomDefault()
    }
  };

  pp$5.parseExprAtomDefault = function() {
    this.unexpected();
  };

  pp$5.parseExprImport = function(forNew) {
    var node = this.startNode();

    // Consume `import` as an identifier for `import.meta`.
    // Because `this.parseIdent(true)` doesn't check escape sequences, it needs the check of `this.containsEsc`.
    if (this.containsEsc) { this.raiseRecoverable(this.start, "Escape sequence in keyword import"); }
    this.next();

    if (this.type === types$1.parenL && !forNew) {
      return this.parseDynamicImport(node)
    } else if (this.type === types$1.dot) {
      var meta = this.startNodeAt(node.start, node.loc && node.loc.start);
      meta.name = "import";
      node.meta = this.finishNode(meta, "Identifier");
      return this.parseImportMeta(node)
    } else {
      this.unexpected();
    }
  };

  pp$5.parseDynamicImport = function(node) {
    this.next(); // skip `(`

    // Parse node.source.
    node.source = this.parseMaybeAssign();

    if (this.options.ecmaVersion >= 16) {
      if (!this.eat(types$1.parenR)) {
        this.expect(types$1.comma);
        if (!this.afterTrailingComma(types$1.parenR)) {
          node.options = this.parseMaybeAssign();
          if (!this.eat(types$1.parenR)) {
            this.expect(types$1.comma);
            if (!this.afterTrailingComma(types$1.parenR)) {
              this.unexpected();
            }
          }
        } else {
          node.options = null;
        }
      } else {
        node.options = null;
      }
    } else {
      // Verify ending.
      if (!this.eat(types$1.parenR)) {
        var errorPos = this.start;
        if (this.eat(types$1.comma) && this.eat(types$1.parenR)) {
          this.raiseRecoverable(errorPos, "Trailing comma is not allowed in import()");
        } else {
          this.unexpected(errorPos);
        }
      }
    }

    return this.finishNode(node, "ImportExpression")
  };

  pp$5.parseImportMeta = function(node) {
    this.next(); // skip `.`

    var containsEsc = this.containsEsc;
    node.property = this.parseIdent(true);

    if (node.property.name !== "meta")
      { this.raiseRecoverable(node.property.start, "The only valid meta property for import is 'import.meta'"); }
    if (containsEsc)
      { this.raiseRecoverable(node.start, "'import.meta' must not contain escaped characters"); }
    if (this.options.sourceType !== "module" && !this.options.allowImportExportEverywhere)
      { this.raiseRecoverable(node.start, "Cannot use 'import.meta' outside a module"); }

    return this.finishNode(node, "MetaProperty")
  };

  pp$5.parseLiteral = function(value) {
    var node = this.startNode();
    node.value = value;
    node.raw = this.input.slice(this.start, this.end);
    if (node.raw.charCodeAt(node.raw.length - 1) === 110)
      { node.bigint = node.value != null ? node.value.toString() : node.raw.slice(0, -1).replace(/_/g, ""); }
    this.next();
    return this.finishNode(node, "Literal")
  };

  pp$5.parseParenExpression = function() {
    this.expect(types$1.parenL);
    var val = this.parseExpression();
    this.expect(types$1.parenR);
    return val
  };

  pp$5.shouldParseArrow = function(exprList) {
    return !this.canInsertSemicolon()
  };

  pp$5.parseParenAndDistinguishExpression = function(canBeArrow, forInit) {
    var startPos = this.start, startLoc = this.startLoc, val, allowTrailingComma = this.options.ecmaVersion >= 8;
    if (this.options.ecmaVersion >= 6) {
      this.next();

      var innerStartPos = this.start, innerStartLoc = this.startLoc;
      var exprList = [], first = true, lastIsComma = false;
      var refDestructuringErrors = new DestructuringErrors, oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, spreadStart;
      this.yieldPos = 0;
      this.awaitPos = 0;
      // Do not save awaitIdentPos to allow checking awaits nested in parameters
      while (this.type !== types$1.parenR) {
        first ? first = false : this.expect(types$1.comma);
        if (allowTrailingComma && this.afterTrailingComma(types$1.parenR, true)) {
          lastIsComma = true;
          break
        } else if (this.type === types$1.ellipsis) {
          spreadStart = this.start;
          exprList.push(this.parseParenItem(this.parseRestBinding()));
          if (this.type === types$1.comma) {
            this.raiseRecoverable(
              this.start,
              "Comma is not permitted after the rest element"
            );
          }
          break
        } else {
          exprList.push(this.parseMaybeAssign(false, refDestructuringErrors, this.parseParenItem));
        }
      }
      var innerEndPos = this.lastTokEnd, innerEndLoc = this.lastTokEndLoc;
      this.expect(types$1.parenR);

      if (canBeArrow && this.shouldParseArrow(exprList) && this.eat(types$1.arrow)) {
        this.checkPatternErrors(refDestructuringErrors, false);
        this.checkYieldAwaitInDefaultParams();
        this.yieldPos = oldYieldPos;
        this.awaitPos = oldAwaitPos;
        return this.parseParenArrowList(startPos, startLoc, exprList, forInit)
      }

      if (!exprList.length || lastIsComma) { this.unexpected(this.lastTokStart); }
      if (spreadStart) { this.unexpected(spreadStart); }
      this.checkExpressionErrors(refDestructuringErrors, true);
      this.yieldPos = oldYieldPos || this.yieldPos;
      this.awaitPos = oldAwaitPos || this.awaitPos;

      if (exprList.length > 1) {
        val = this.startNodeAt(innerStartPos, innerStartLoc);
        val.expressions = exprList;
        this.finishNodeAt(val, "SequenceExpression", innerEndPos, innerEndLoc);
      } else {
        val = exprList[0];
      }
    } else {
      val = this.parseParenExpression();
    }

    if (this.options.preserveParens) {
      var par = this.startNodeAt(startPos, startLoc);
      par.expression = val;
      return this.finishNode(par, "ParenthesizedExpression")
    } else {
      return val
    }
  };

  pp$5.parseParenItem = function(item) {
    return item
  };

  pp$5.parseParenArrowList = function(startPos, startLoc, exprList, forInit) {
    return this.parseArrowExpression(this.startNodeAt(startPos, startLoc), exprList, false, forInit)
  };

  // New's precedence is slightly tricky. It must allow its argument to
  // be a `[]` or dot subscript expression, but not a call — at least,
  // not without wrapping it in parentheses. Thus, it uses the noCalls
  // argument to parseSubscripts to prevent it from consuming the
  // argument list.

  var empty = [];

  pp$5.parseNew = function() {
    if (this.containsEsc) { this.raiseRecoverable(this.start, "Escape sequence in keyword new"); }
    var node = this.startNode();
    this.next();
    if (this.options.ecmaVersion >= 6 && this.type === types$1.dot) {
      var meta = this.startNodeAt(node.start, node.loc && node.loc.start);
      meta.name = "new";
      node.meta = this.finishNode(meta, "Identifier");
      this.next();
      var containsEsc = this.containsEsc;
      node.property = this.parseIdent(true);
      if (node.property.name !== "target")
        { this.raiseRecoverable(node.property.start, "The only valid meta property for new is 'new.target'"); }
      if (containsEsc)
        { this.raiseRecoverable(node.start, "'new.target' must not contain escaped characters"); }
      if (!this.allowNewDotTarget)
        { this.raiseRecoverable(node.start, "'new.target' can only be used in functions and class static block"); }
      return this.finishNode(node, "MetaProperty")
    }
    var startPos = this.start, startLoc = this.startLoc;
    node.callee = this.parseSubscripts(this.parseExprAtom(null, false, true), startPos, startLoc, true, false);
    if (node.callee.type === "Super")
      { this.raiseRecoverable(startPos, "Invalid use of 'super'"); }
    if (this.eat(types$1.parenL)) { node.arguments = this.parseExprList(types$1.parenR, this.options.ecmaVersion >= 8, false); }
    else { node.arguments = empty; }
    return this.finishNode(node, "NewExpression")
  };

  // Parse template expression.

  pp$5.parseTemplateElement = function(ref) {
    var isTagged = ref.isTagged;

    var elem = this.startNode();
    if (this.type === types$1.invalidTemplate) {
      if (!isTagged) {
        this.raiseRecoverable(this.start, "Bad escape sequence in untagged template literal");
      }
      elem.value = {
        raw: this.value.replace(/\r\n?/g, "\n"),
        cooked: null
      };
    } else {
      elem.value = {
        raw: this.input.slice(this.start, this.end).replace(/\r\n?/g, "\n"),
        cooked: this.value
      };
    }
    this.next();
    elem.tail = this.type === types$1.backQuote;
    return this.finishNode(elem, "TemplateElement")
  };

  pp$5.parseTemplate = function(ref) {
    if ( ref === void 0 ) ref = {};
    var isTagged = ref.isTagged; if ( isTagged === void 0 ) isTagged = false;

    var node = this.startNode();
    this.next();
    node.expressions = [];
    var curElt = this.parseTemplateElement({isTagged: isTagged});
    node.quasis = [curElt];
    while (!curElt.tail) {
      if (this.type === types$1.eof) { this.raise(this.pos, "Unterminated template literal"); }
      this.expect(types$1.dollarBraceL);
      node.expressions.push(this.parseExpression());
      this.expect(types$1.braceR);
      node.quasis.push(curElt = this.parseTemplateElement({isTagged: isTagged}));
    }
    this.next();
    return this.finishNode(node, "TemplateLiteral")
  };

  pp$5.isAsyncProp = function(prop) {
    return !prop.computed && prop.key.type === "Identifier" && prop.key.name === "async" &&
      (this.type === types$1.name || this.type === types$1.num || this.type === types$1.string || this.type === types$1.bracketL || this.type.keyword || (this.options.ecmaVersion >= 9 && this.type === types$1.star)) &&
      !lineBreak.test(this.input.slice(this.lastTokEnd, this.start))
  };

  // Parse an object literal or binding pattern.

  pp$5.parseObj = function(isPattern, refDestructuringErrors) {
    var node = this.startNode(), first = true, propHash = {};
    node.properties = [];
    this.next();
    while (!this.eat(types$1.braceR)) {
      if (!first) {
        this.expect(types$1.comma);
        if (this.options.ecmaVersion >= 5 && this.afterTrailingComma(types$1.braceR)) { break }
      } else { first = false; }

      var prop = this.parseProperty(isPattern, refDestructuringErrors);
      if (!isPattern) { this.checkPropClash(prop, propHash, refDestructuringErrors); }
      node.properties.push(prop);
    }
    return this.finishNode(node, isPattern ? "ObjectPattern" : "ObjectExpression")
  };

  pp$5.parseProperty = function(isPattern, refDestructuringErrors) {
    var prop = this.startNode(), isGenerator, isAsync, startPos, startLoc;
    if (this.options.ecmaVersion >= 9 && this.eat(types$1.ellipsis)) {
      if (isPattern) {
        prop.argument = this.parseIdent(false);
        if (this.type === types$1.comma) {
          this.raiseRecoverable(this.start, "Comma is not permitted after the rest element");
        }
        return this.finishNode(prop, "RestElement")
      }
      // Parse argument.
      prop.argument = this.parseMaybeAssign(false, refDestructuringErrors);
      // To disallow trailing comma via `this.toAssignable()`.
      if (this.type === types$1.comma && refDestructuringErrors && refDestructuringErrors.trailingComma < 0) {
        refDestructuringErrors.trailingComma = this.start;
      }
      // Finish
      return this.finishNode(prop, "SpreadElement")
    }
    if (this.options.ecmaVersion >= 6) {
      prop.method = false;
      prop.shorthand = false;
      if (isPattern || refDestructuringErrors) {
        startPos = this.start;
        startLoc = this.startLoc;
      }
      if (!isPattern)
        { isGenerator = this.eat(types$1.star); }
    }
    var containsEsc = this.containsEsc;
    this.parsePropertyName(prop);
    if (!isPattern && !containsEsc && this.options.ecmaVersion >= 8 && !isGenerator && this.isAsyncProp(prop)) {
      isAsync = true;
      isGenerator = this.options.ecmaVersion >= 9 && this.eat(types$1.star);
      this.parsePropertyName(prop);
    } else {
      isAsync = false;
    }
    this.parsePropertyValue(prop, isPattern, isGenerator, isAsync, startPos, startLoc, refDestructuringErrors, containsEsc);
    return this.finishNode(prop, "Property")
  };

  pp$5.parseGetterSetter = function(prop) {
    var kind = prop.key.name;
    this.parsePropertyName(prop);
    prop.value = this.parseMethod(false);
    prop.kind = kind;
    var paramCount = prop.kind === "get" ? 0 : 1;
    if (prop.value.params.length !== paramCount) {
      var start = prop.value.start;
      if (prop.kind === "get")
        { this.raiseRecoverable(start, "getter should have no params"); }
      else
        { this.raiseRecoverable(start, "setter should have exactly one param"); }
    } else {
      if (prop.kind === "set" && prop.value.params[0].type === "RestElement")
        { this.raiseRecoverable(prop.value.params[0].start, "Setter cannot use rest params"); }
    }
  };

  pp$5.parsePropertyValue = function(prop, isPattern, isGenerator, isAsync, startPos, startLoc, refDestructuringErrors, containsEsc) {
    if ((isGenerator || isAsync) && this.type === types$1.colon)
      { this.unexpected(); }

    if (this.eat(types$1.colon)) {
      prop.value = isPattern ? this.parseMaybeDefault(this.start, this.startLoc) : this.parseMaybeAssign(false, refDestructuringErrors);
      prop.kind = "init";
    } else if (this.options.ecmaVersion >= 6 && this.type === types$1.parenL) {
      if (isPattern) { this.unexpected(); }
      prop.method = true;
      prop.value = this.parseMethod(isGenerator, isAsync);
      prop.kind = "init";
    } else if (!isPattern && !containsEsc &&
               this.options.ecmaVersion >= 5 && !prop.computed && prop.key.type === "Identifier" &&
               (prop.key.name === "get" || prop.key.name === "set") &&
               (this.type !== types$1.comma && this.type !== types$1.braceR && this.type !== types$1.eq)) {
      if (isGenerator || isAsync) { this.unexpected(); }
      this.parseGetterSetter(prop);
    } else if (this.options.ecmaVersion >= 6 && !prop.computed && prop.key.type === "Identifier") {
      if (isGenerator || isAsync) { this.unexpected(); }
      this.checkUnreserved(prop.key);
      if (prop.key.name === "await" && !this.awaitIdentPos)
        { this.awaitIdentPos = startPos; }
      if (isPattern) {
        prop.value = this.parseMaybeDefault(startPos, startLoc, this.copyNode(prop.key));
      } else if (this.type === types$1.eq && refDestructuringErrors) {
        if (refDestructuringErrors.shorthandAssign < 0)
          { refDestructuringErrors.shorthandAssign = this.start; }
        prop.value = this.parseMaybeDefault(startPos, startLoc, this.copyNode(prop.key));
      } else {
        prop.value = this.copyNode(prop.key);
      }
      prop.kind = "init";
      prop.shorthand = true;
    } else { this.unexpected(); }
  };

  pp$5.parsePropertyName = function(prop) {
    if (this.options.ecmaVersion >= 6) {
      if (this.eat(types$1.bracketL)) {
        prop.computed = true;
        prop.key = this.parseMaybeAssign();
        this.expect(types$1.bracketR);
        return prop.key
      } else {
        prop.computed = false;
      }
    }
    return prop.key = this.type === types$1.num || this.type === types$1.string ? this.parseExprAtom() : this.parseIdent(this.options.allowReserved !== "never")
  };

  // Initialize empty function node.

  pp$5.initFunction = function(node) {
    node.id = null;
    if (this.options.ecmaVersion >= 6) { node.generator = node.expression = false; }
    if (this.options.ecmaVersion >= 8) { node.async = false; }
  };

  // Parse object or class method.

  pp$5.parseMethod = function(isGenerator, isAsync, allowDirectSuper) {
    var node = this.startNode(), oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;

    this.initFunction(node);
    if (this.options.ecmaVersion >= 6)
      { node.generator = isGenerator; }
    if (this.options.ecmaVersion >= 8)
      { node.async = !!isAsync; }

    this.yieldPos = 0;
    this.awaitPos = 0;
    this.awaitIdentPos = 0;
    this.enterScope(functionFlags(isAsync, node.generator) | SCOPE_SUPER | (allowDirectSuper ? SCOPE_DIRECT_SUPER : 0));

    this.expect(types$1.parenL);
    node.params = this.parseBindingList(types$1.parenR, false, this.options.ecmaVersion >= 8);
    this.checkYieldAwaitInDefaultParams();
    this.parseFunctionBody(node, false, true, false);

    this.yieldPos = oldYieldPos;
    this.awaitPos = oldAwaitPos;
    this.awaitIdentPos = oldAwaitIdentPos;
    return this.finishNode(node, "FunctionExpression")
  };

  // Parse arrow function expression with given parameters.

  pp$5.parseArrowExpression = function(node, params, isAsync, forInit) {
    var oldYieldPos = this.yieldPos, oldAwaitPos = this.awaitPos, oldAwaitIdentPos = this.awaitIdentPos;

    this.enterScope(functionFlags(isAsync, false) | SCOPE_ARROW);
    this.initFunction(node);
    if (this.options.ecmaVersion >= 8) { node.async = !!isAsync; }

    this.yieldPos = 0;
    this.awaitPos = 0;
    this.awaitIdentPos = 0;

    node.params = this.toAssignableList(params, true);
    this.parseFunctionBody(node, true, false, forInit);

    this.yieldPos = oldYieldPos;
    this.awaitPos = oldAwaitPos;
    this.awaitIdentPos = oldAwaitIdentPos;
    return this.finishNode(node, "ArrowFunctionExpression")
  };

  // Parse function body and check parameters.

  pp$5.parseFunctionBody = function(node, isArrowFunction, isMethod, forInit) {
    var isExpression = isArrowFunction && this.type !== types$1.braceL;
    var oldStrict = this.strict, useStrict = false;

    if (isExpression) {
      node.body = this.parseMaybeAssign(forInit);
      node.expression = true;
      this.checkParams(node, false);
    } else {
      var nonSimple = this.options.ecmaVersion >= 7 && !this.isSimpleParamList(node.params);
      if (!oldStrict || nonSimple) {
        useStrict = this.strictDirective(this.end);
        // If this is a strict mode function, verify that argument names
        // are not repeated, and it does not try to bind the words `eval`
        // or `arguments`.
        if (useStrict && nonSimple)
          { this.raiseRecoverable(node.start, "Illegal 'use strict' directive in function with non-simple parameter list"); }
      }
      // Start a new scope with regard to labels and the `inFunction`
      // flag (restore them to their old value afterwards).
      var oldLabels = this.labels;
      this.labels = [];
      if (useStrict) { this.strict = true; }

      // Add the params to varDeclaredNames to ensure that an error is thrown
      // if a let/const declaration in the function clashes with one of the params.
      this.checkParams(node, !oldStrict && !useStrict && !isArrowFunction && !isMethod && this.isSimpleParamList(node.params));
      // Ensure the function name isn't a forbidden identifier in strict mode, e.g. 'eval'
      if (this.strict && node.id) { this.checkLValSimple(node.id, BIND_OUTSIDE); }
      node.body = this.parseBlock(false, undefined, useStrict && !oldStrict);
      node.expression = false;
      this.adaptDirectivePrologue(node.body.body);
      this.labels = oldLabels;
    }
    this.exitScope();
  };

  pp$5.isSimpleParamList = function(params) {
    for (var i = 0, list = params; i < list.length; i += 1)
      {
      var param = list[i];

      if (param.type !== "Identifier") { return false
    } }
    return true
  };

  // Checks function params for various disallowed patterns such as using "eval"
  // or "arguments" and duplicate parameters.

  pp$5.checkParams = function(node, allowDuplicates) {
    var nameHash = Object.create(null);
    for (var i = 0, list = node.params; i < list.length; i += 1)
      {
      var param = list[i];

      this.checkLValInnerPattern(param, BIND_VAR, allowDuplicates ? null : nameHash);
    }
  };

  // Parses a comma-separated list of expressions, and returns them as
  // an array. `close` is the token type that ends the list, and
  // `allowEmpty` can be turned on to allow subsequent commas with
  // nothing in between them to be parsed as `null` (which is needed
  // for array literals).

  pp$5.parseExprList = function(close, allowTrailingComma, allowEmpty, refDestructuringErrors) {
    var elts = [], first = true;
    while (!this.eat(close)) {
      if (!first) {
        this.expect(types$1.comma);
        if (allowTrailingComma && this.afterTrailingComma(close)) { break }
      } else { first = false; }

      var elt = (void 0);
      if (allowEmpty && this.type === types$1.comma)
        { elt = null; }
      else if (this.type === types$1.ellipsis) {
        elt = this.parseSpread(refDestructuringErrors);
        if (refDestructuringErrors && this.type === types$1.comma && refDestructuringErrors.trailingComma < 0)
          { refDestructuringErrors.trailingComma = this.start; }
      } else {
        elt = this.parseMaybeAssign(false, refDestructuringErrors);
      }
      elts.push(elt);
    }
    return elts
  };

  pp$5.checkUnreserved = function(ref) {
    var start = ref.start;
    var end = ref.end;
    var name = ref.name;

    if (this.inGenerator && name === "yield")
      { this.raiseRecoverable(start, "Cannot use 'yield' as identifier inside a generator"); }
    if (this.inAsync && name === "await")
      { this.raiseRecoverable(start, "Cannot use 'await' as identifier inside an async function"); }
    if (!(this.currentThisScope().flags & SCOPE_VAR) && name === "arguments")
      { this.raiseRecoverable(start, "Cannot use 'arguments' in class field initializer"); }
    if (this.inClassStaticBlock && (name === "arguments" || name === "await"))
      { this.raise(start, ("Cannot use " + name + " in class static initialization block")); }
    if (this.keywords.test(name))
      { this.raise(start, ("Unexpected keyword '" + name + "'")); }
    if (this.options.ecmaVersion < 6 &&
      this.input.slice(start, end).indexOf("\\") !== -1) { return }
    var re = this.strict ? this.reservedWordsStrict : this.reservedWords;
    if (re.test(name)) {
      if (!this.inAsync && name === "await")
        { this.raiseRecoverable(start, "Cannot use keyword 'await' outside an async function"); }
      this.raiseRecoverable(start, ("The keyword '" + name + "' is reserved"));
    }
  };

  // Parse the next token as an identifier. If `liberal` is true (used
  // when parsing properties), it will also convert keywords into
  // identifiers.

  pp$5.parseIdent = function(liberal) {
    var node = this.parseIdentNode();
    this.next(!!liberal);
    this.finishNode(node, "Identifier");
    if (!liberal) {
      this.checkUnreserved(node);
      if (node.name === "await" && !this.awaitIdentPos)
        { this.awaitIdentPos = node.start; }
    }
    return node
  };

  pp$5.parseIdentNode = function() {
    var node = this.startNode();
    if (this.type === types$1.name) {
      node.name = this.value;
    } else if (this.type.keyword) {
      node.name = this.type.keyword;

      // To fix https://github.com/acornjs/acorn/issues/575
      // `class` and `function` keywords push new context into this.context.
      // But there is no chance to pop the context if the keyword is consumed as an identifier such as a property name.
      // If the previous token is a dot, this does not apply because the context-managing code already ignored the keyword
      if ((node.name === "class" || node.name === "function") &&
        (this.lastTokEnd !== this.lastTokStart + 1 || this.input.charCodeAt(this.lastTokStart) !== 46)) {
        this.context.pop();
      }
      this.type = types$1.name;
    } else {
      this.unexpected();
    }
    return node
  };

  pp$5.parsePrivateIdent = function() {
    var node = this.startNode();
    if (this.type === types$1.privateId) {
      node.name = this.value;
    } else {
      this.unexpected();
    }
    this.next();
    this.finishNode(node, "PrivateIdentifier");

    // For validating existence
    if (this.options.checkPrivateFields) {
      if (this.privateNameStack.length === 0) {
        this.raise(node.start, ("Private field '#" + (node.name) + "' must be declared in an enclosing class"));
      } else {
        this.privateNameStack[this.privateNameStack.length - 1].used.push(node);
      }
    }

    return node
  };

  // Parses yield expression inside generator.

  pp$5.parseYield = function(forInit) {
    if (!this.yieldPos) { this.yieldPos = this.start; }

    var node = this.startNode();
    this.next();
    if (this.type === types$1.semi || this.canInsertSemicolon() || (this.type !== types$1.star && !this.type.startsExpr)) {
      node.delegate = false;
      node.argument = null;
    } else {
      node.delegate = this.eat(types$1.star);
      node.argument = this.parseMaybeAssign(forInit);
    }
    return this.finishNode(node, "YieldExpression")
  };

  pp$5.parseAwait = function(forInit) {
    if (!this.awaitPos) { this.awaitPos = this.start; }

    var node = this.startNode();
    this.next();
    node.argument = this.parseMaybeUnary(null, true, false, forInit);
    return this.finishNode(node, "AwaitExpression")
  };

  var pp$4 = Parser.prototype;

  // This function is used to raise exceptions on parse errors. It
  // takes an offset integer (into the current `input`) to indicate
  // the location of the error, attaches the position to the end
  // of the error message, and then raises a `SyntaxError` with that
  // message.

  pp$4.raise = function(pos, message) {
    var loc = getLineInfo(this.input, pos);
    message += " (" + loc.line + ":" + loc.column + ")";
    if (this.sourceFile) {
      message += " in " + this.sourceFile;
    }
    var err = new SyntaxError(message);
    err.pos = pos; err.loc = loc; err.raisedAt = this.pos;
    throw err
  };

  pp$4.raiseRecoverable = pp$4.raise;

  pp$4.curPosition = function() {
    if (this.options.locations) {
      return new Position(this.curLine, this.pos - this.lineStart)
    }
  };

  var pp$3 = Parser.prototype;

  var Scope = function Scope(flags) {
    this.flags = flags;
    // A list of var-declared names in the current lexical scope
    this.var = [];
    // A list of lexically-declared names in the current lexical scope
    this.lexical = [];
    // A list of lexically-declared FunctionDeclaration names in the current lexical scope
    this.functions = [];
  };

  // The functions in this module keep track of declared variables in the current scope in order to detect duplicate variable names.

  pp$3.enterScope = function(flags) {
    this.scopeStack.push(new Scope(flags));
  };

  pp$3.exitScope = function() {
    this.scopeStack.pop();
  };

  // The spec says:
  // > At the top level of a function, or script, function declarations are
  // > treated like var declarations rather than like lexical declarations.
  pp$3.treatFunctionsAsVarInScope = function(scope) {
    return (scope.flags & SCOPE_FUNCTION) || !this.inModule && (scope.flags & SCOPE_TOP)
  };

  pp$3.declareName = function(name, bindingType, pos) {
    var redeclared = false;
    if (bindingType === BIND_LEXICAL) {
      var scope = this.currentScope();
      redeclared = scope.lexical.indexOf(name) > -1 || scope.functions.indexOf(name) > -1 || scope.var.indexOf(name) > -1;
      scope.lexical.push(name);
      if (this.inModule && (scope.flags & SCOPE_TOP))
        { delete this.undefinedExports[name]; }
    } else if (bindingType === BIND_SIMPLE_CATCH) {
      var scope$1 = this.currentScope();
      scope$1.lexical.push(name);
    } else if (bindingType === BIND_FUNCTION) {
      var scope$2 = this.currentScope();
      if (this.treatFunctionsAsVar)
        { redeclared = scope$2.lexical.indexOf(name) > -1; }
      else
        { redeclared = scope$2.lexical.indexOf(name) > -1 || scope$2.var.indexOf(name) > -1; }
      scope$2.functions.push(name);
    } else {
      for (var i = this.scopeStack.length - 1; i >= 0; --i) {
        var scope$3 = this.scopeStack[i];
        if (scope$3.lexical.indexOf(name) > -1 && !((scope$3.flags & SCOPE_SIMPLE_CATCH) && scope$3.lexical[0] === name) ||
            !this.treatFunctionsAsVarInScope(scope$3) && scope$3.functions.indexOf(name) > -1) {
          redeclared = true;
          break
        }
        scope$3.var.push(name);
        if (this.inModule && (scope$3.flags & SCOPE_TOP))
          { delete this.undefinedExports[name]; }
        if (scope$3.flags & SCOPE_VAR) { break }
      }
    }
    if (redeclared) { this.raiseRecoverable(pos, ("Identifier '" + name + "' has already been declared")); }
  };

  pp$3.checkLocalExport = function(id) {
    // scope.functions must be empty as Module code is always strict.
    if (this.scopeStack[0].lexical.indexOf(id.name) === -1 &&
        this.scopeStack[0].var.indexOf(id.name) === -1) {
      this.undefinedExports[id.name] = id;
    }
  };

  pp$3.currentScope = function() {
    return this.scopeStack[this.scopeStack.length - 1]
  };

  pp$3.currentVarScope = function() {
    for (var i = this.scopeStack.length - 1;; i--) {
      var scope = this.scopeStack[i];
      if (scope.flags & (SCOPE_VAR | SCOPE_CLASS_FIELD_INIT | SCOPE_CLASS_STATIC_BLOCK)) { return scope }
    }
  };

  // Could be useful for `this`, `new.target`, `super()`, `super.property`, and `super[property]`.
  pp$3.currentThisScope = function() {
    for (var i = this.scopeStack.length - 1;; i--) {
      var scope = this.scopeStack[i];
      if (scope.flags & (SCOPE_VAR | SCOPE_CLASS_FIELD_INIT | SCOPE_CLASS_STATIC_BLOCK) &&
          !(scope.flags & SCOPE_ARROW)) { return scope }
    }
  };

  var Node = function Node(parser, pos, loc) {
    this.type = "";
    this.start = pos;
    this.end = 0;
    if (parser.options.locations)
      { this.loc = new SourceLocation(parser, loc); }
    if (parser.options.directSourceFile)
      { this.sourceFile = parser.options.directSourceFile; }
    if (parser.options.ranges)
      { this.range = [pos, 0]; }
  };

  // Start an AST node, attaching a start offset.

  var pp$2 = Parser.prototype;

  pp$2.startNode = function() {
    return new Node(this, this.start, this.startLoc)
  };

  pp$2.startNodeAt = function(pos, loc) {
    return new Node(this, pos, loc)
  };

  // Finish an AST node, adding `type` and `end` properties.

  function finishNodeAt(node, type, pos, loc) {
    node.type = type;
    node.end = pos;
    if (this.options.locations)
      { node.loc.end = loc; }
    if (this.options.ranges)
      { node.range[1] = pos; }
    return node
  }

  pp$2.finishNode = function(node, type) {
    return finishNodeAt.call(this, node, type, this.lastTokEnd, this.lastTokEndLoc)
  };

  // Finish node at given position

  pp$2.finishNodeAt = function(node, type, pos, loc) {
    return finishNodeAt.call(this, node, type, pos, loc)
  };

  pp$2.copyNode = function(node) {
    var newNode = new Node(this, node.start, this.startLoc);
    for (var prop in node) { newNode[prop] = node[prop]; }
    return newNode
  };

  // This file was generated by "bin/generate-unicode-script-values.js". Do not modify manually!
  var scriptValuesAddedInUnicode = "Berf Beria_Erfe Gara Garay Gukh Gurung_Khema Hrkt Katakana_Or_Hiragana Kawi Kirat_Rai Krai Nag_Mundari Nagm Ol_Onal Onao Sidetic Sidt Sunu Sunuwar Tai_Yo Tayo Todhri Todr Tolong_Siki Tols Tulu_Tigalari Tutg Unknown Zzzz";

  // This file contains Unicode properties extracted from the ECMAScript specification.
  // The lists are extracted like so:
  // $$('#table-binary-unicode-properties > figure > table > tbody > tr > td:nth-child(1) code').map(el => el.innerText)

  // #table-binary-unicode-properties
  var ecma9BinaryProperties = "ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS";
  var ecma10BinaryProperties = ecma9BinaryProperties + " Extended_Pictographic";
  var ecma11BinaryProperties = ecma10BinaryProperties;
  var ecma12BinaryProperties = ecma11BinaryProperties + " EBase EComp EMod EPres ExtPict";
  var ecma13BinaryProperties = ecma12BinaryProperties;
  var ecma14BinaryProperties = ecma13BinaryProperties;

  var unicodeBinaryProperties = {
    9: ecma9BinaryProperties,
    10: ecma10BinaryProperties,
    11: ecma11BinaryProperties,
    12: ecma12BinaryProperties,
    13: ecma13BinaryProperties,
    14: ecma14BinaryProperties
  };

  // #table-binary-unicode-properties-of-strings
  var ecma14BinaryPropertiesOfStrings = "Basic_Emoji Emoji_Keycap_Sequence RGI_Emoji_Modifier_Sequence RGI_Emoji_Flag_Sequence RGI_Emoji_Tag_Sequence RGI_Emoji_ZWJ_Sequence RGI_Emoji";

  var unicodeBinaryPropertiesOfStrings = {
    9: "",
    10: "",
    11: "",
    12: "",
    13: "",
    14: ecma14BinaryPropertiesOfStrings
  };

  // #table-unicode-general-category-values
  var unicodeGeneralCategoryValues = "Cased_Letter LC Close_Punctuation Pe Connector_Punctuation Pc Control Cc cntrl Currency_Symbol Sc Dash_Punctuation Pd Decimal_Number Nd digit Enclosing_Mark Me Final_Punctuation Pf Format Cf Initial_Punctuation Pi Letter L Letter_Number Nl Line_Separator Zl Lowercase_Letter Ll Mark M Combining_Mark Math_Symbol Sm Modifier_Letter Lm Modifier_Symbol Sk Nonspacing_Mark Mn Number N Open_Punctuation Ps Other C Other_Letter Lo Other_Number No Other_Punctuation Po Other_Symbol So Paragraph_Separator Zp Private_Use Co Punctuation P punct Separator Z Space_Separator Zs Spacing_Mark Mc Surrogate Cs Symbol S Titlecase_Letter Lt Unassigned Cn Uppercase_Letter Lu";

  // #table-unicode-script-values
  var ecma9ScriptValues = "Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb";
  var ecma10ScriptValues = ecma9ScriptValues + " Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd";
  var ecma11ScriptValues = ecma10ScriptValues + " Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho";
  var ecma12ScriptValues = ecma11ScriptValues + " Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi";
  var ecma13ScriptValues = ecma12ScriptValues + " Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith";
  var ecma14ScriptValues = ecma13ScriptValues + " " + scriptValuesAddedInUnicode;

  var unicodeScriptValues = {
    9: ecma9ScriptValues,
    10: ecma10ScriptValues,
    11: ecma11ScriptValues,
    12: ecma12ScriptValues,
    13: ecma13ScriptValues,
    14: ecma14ScriptValues
  };

  var data = {};
  function buildUnicodeData(ecmaVersion) {
    var d = data[ecmaVersion] = {
      binary: wordsRegexp(unicodeBinaryProperties[ecmaVersion] + " " + unicodeGeneralCategoryValues),
      binaryOfStrings: wordsRegexp(unicodeBinaryPropertiesOfStrings[ecmaVersion]),
      nonBinary: {
        General_Category: wordsRegexp(unicodeGeneralCategoryValues),
        Script: wordsRegexp(unicodeScriptValues[ecmaVersion])
      }
    };
    d.nonBinary.Script_Extensions = d.nonBinary.Script;

    d.nonBinary.gc = d.nonBinary.General_Category;
    d.nonBinary.sc = d.nonBinary.Script;
    d.nonBinary.scx = d.nonBinary.Script_Extensions;
  }

  for (var i = 0, list = [9, 10, 11, 12, 13, 14]; i < list.length; i += 1) {
    var ecmaVersion = list[i];

    buildUnicodeData(ecmaVersion);
  }

  var pp$1 = Parser.prototype;

  // Track disjunction structure to determine whether a duplicate
  // capture group name is allowed because it is in a separate branch.
  var BranchID = function BranchID(parent, base) {
    // Parent disjunction branch
    this.parent = parent;
    // Identifies this set of sibling branches
    this.base = base || this;
  };

  BranchID.prototype.separatedFrom = function separatedFrom (alt) {
    // A branch is separate from another branch if they or any of
    // their parents are siblings in a given disjunction
    for (var self = this; self; self = self.parent) {
      for (var other = alt; other; other = other.parent) {
        if (self.base === other.base && self !== other) { return true }
      }
    }
    return false
  };

  BranchID.prototype.sibling = function sibling () {
    return new BranchID(this.parent, this.base)
  };

  var RegExpValidationState = function RegExpValidationState(parser) {
    this.parser = parser;
    this.validFlags = "gim" + (parser.options.ecmaVersion >= 6 ? "uy" : "") + (parser.options.ecmaVersion >= 9 ? "s" : "") + (parser.options.ecmaVersion >= 13 ? "d" : "") + (parser.options.ecmaVersion >= 15 ? "v" : "");
    this.unicodeProperties = data[parser.options.ecmaVersion >= 14 ? 14 : parser.options.ecmaVersion];
    this.source = "";
    this.flags = "";
    this.start = 0;
    this.switchU = false;
    this.switchV = false;
    this.switchN = false;
    this.pos = 0;
    this.lastIntValue = 0;
    this.lastStringValue = "";
    this.lastAssertionIsQuantifiable = false;
    this.numCapturingParens = 0;
    this.maxBackReference = 0;
    this.groupNames = Object.create(null);
    this.backReferenceNames = [];
    this.branchID = null;
  };

  RegExpValidationState.prototype.reset = function reset (start, pattern, flags) {
    var unicodeSets = flags.indexOf("v") !== -1;
    var unicode = flags.indexOf("u") !== -1;
    this.start = start | 0;
    this.source = pattern + "";
    this.flags = flags;
    if (unicodeSets && this.parser.options.ecmaVersion >= 15) {
      this.switchU = true;
      this.switchV = true;
      this.switchN = true;
    } else {
      this.switchU = unicode && this.parser.options.ecmaVersion >= 6;
      this.switchV = false;
      this.switchN = unicode && this.parser.options.ecmaVersion >= 9;
    }
  };

  RegExpValidationState.prototype.raise = function raise (message) {
    this.parser.raiseRecoverable(this.start, ("Invalid regular expression: /" + (this.source) + "/: " + message));
  };

  // If u flag is given, this returns the code point at the index (it combines a surrogate pair).
  // Otherwise, this returns the code unit of the index (can be a part of a surrogate pair).
  RegExpValidationState.prototype.at = function at (i, forceU) {
      if ( forceU === void 0 ) forceU = false;

    var s = this.source;
    var l = s.length;
    if (i >= l) {
      return -1
    }
    var c = s.charCodeAt(i);
    if (!(forceU || this.switchU) || c <= 0xD7FF || c >= 0xE000 || i + 1 >= l) {
      return c
    }
    var next = s.charCodeAt(i + 1);
    return next >= 0xDC00 && next <= 0xDFFF ? (c << 10) + next - 0x35FDC00 : c
  };

  RegExpValidationState.prototype.nextIndex = function nextIndex (i, forceU) {
      if ( forceU === void 0 ) forceU = false;

    var s = this.source;
    var l = s.length;
    if (i >= l) {
      return l
    }
    var c = s.charCodeAt(i), next;
    if (!(forceU || this.switchU) || c <= 0xD7FF || c >= 0xE000 || i + 1 >= l ||
        (next = s.charCodeAt(i + 1)) < 0xDC00 || next > 0xDFFF) {
      return i + 1
    }
    return i + 2
  };

  RegExpValidationState.prototype.current = function current (forceU) {
      if ( forceU === void 0 ) forceU = false;

    return this.at(this.pos, forceU)
  };

  RegExpValidationState.prototype.lookahead = function lookahead (forceU) {
      if ( forceU === void 0 ) forceU = false;

    return this.at(this.nextIndex(this.pos, forceU), forceU)
  };

  RegExpValidationState.prototype.advance = function advance (forceU) {
      if ( forceU === void 0 ) forceU = false;

    this.pos = this.nextIndex(this.pos, forceU);
  };

  RegExpValidationState.prototype.eat = function eat (ch, forceU) {
      if ( forceU === void 0 ) forceU = false;

    if (this.current(forceU) === ch) {
      this.advance(forceU);
      return true
    }
    return false
  };

  RegExpValidationState.prototype.eatChars = function eatChars (chs, forceU) {
      if ( forceU === void 0 ) forceU = false;

    var pos = this.pos;
    for (var i = 0, list = chs; i < list.length; i += 1) {
      var ch = list[i];

        var current = this.at(pos, forceU);
      if (current === -1 || current !== ch) {
        return false
      }
      pos = this.nextIndex(pos, forceU);
    }
    this.pos = pos;
    return true
  };

  /**
   * Validate the flags part of a given RegExpLiteral.
   *
   * @param {RegExpValidationState} state The state to validate RegExp.
   * @returns {void}
   */
  pp$1.validateRegExpFlags = function(state) {
    var validFlags = state.validFlags;
    var flags = state.flags;

    var u = false;
    var v = false;

    for (var i = 0; i < flags.length; i++) {
      var flag = flags.charAt(i);
      if (validFlags.indexOf(flag) === -1) {
        this.raise(state.start, "Invalid regular expression flag");
      }
      if (flags.indexOf(flag, i + 1) > -1) {
        this.raise(state.start, "Duplicate regular expression flag");
      }
      if (flag === "u") { u = true; }
      if (flag === "v") { v = true; }
    }
    if (this.options.ecmaVersion >= 15 && u && v) {
      this.raise(state.start, "Invalid regular expression flag");
    }
  };

  function hasProp(obj) {
    for (var _ in obj) { return true }
    return false
  }

  /**
   * Validate the pattern part of a given RegExpLiteral.
   *
   * @param {RegExpValidationState} state The state to validate RegExp.
   * @returns {void}
   */
  pp$1.validateRegExpPattern = function(state) {
    this.regexp_pattern(state);

    // The goal symbol for the parse is |Pattern[~U, ~N]|. If the result of
    // parsing contains a |GroupName|, reparse with the goal symbol
    // |Pattern[~U, +N]| and use this result instead. Throw a *SyntaxError*
    // exception if _P_ did not conform to the grammar, if any elements of _P_
    // were not matched by the parse, or if any Early Error conditions exist.
    if (!state.switchN && this.options.ecmaVersion >= 9 && hasProp(state.groupNames)) {
      state.switchN = true;
      this.regexp_pattern(state);
    }
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-Pattern
  pp$1.regexp_pattern = function(state) {
    state.pos = 0;
    state.lastIntValue = 0;
    state.lastStringValue = "";
    state.lastAssertionIsQuantifiable = false;
    state.numCapturingParens = 0;
    state.maxBackReference = 0;
    state.groupNames = Object.create(null);
    state.backReferenceNames.length = 0;
    state.branchID = null;

    this.regexp_disjunction(state);

    if (state.pos !== state.source.length) {
      // Make the same messages as V8.
      if (state.eat(0x29 /* ) */)) {
        state.raise("Unmatched ')'");
      }
      if (state.eat(0x5D /* ] */) || state.eat(0x7D /* } */)) {
        state.raise("Lone quantifier brackets");
      }
    }
    if (state.maxBackReference > state.numCapturingParens) {
      state.raise("Invalid escape");
    }
    for (var i = 0, list = state.backReferenceNames; i < list.length; i += 1) {
      var name = list[i];

      if (!state.groupNames[name]) {
        state.raise("Invalid named capture referenced");
      }
    }
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-Disjunction
  pp$1.regexp_disjunction = function(state) {
    var trackDisjunction = this.options.ecmaVersion >= 16;
    if (trackDisjunction) { state.branchID = new BranchID(state.branchID, null); }
    this.regexp_alternative(state);
    while (state.eat(0x7C /* | */)) {
      if (trackDisjunction) { state.branchID = state.branchID.sibling(); }
      this.regexp_alternative(state);
    }
    if (trackDisjunction) { state.branchID = state.branchID.parent; }

    // Make the same message as V8.
    if (this.regexp_eatQuantifier(state, true)) {
      state.raise("Nothing to repeat");
    }
    if (state.eat(0x7B /* { */)) {
      state.raise("Lone quantifier brackets");
    }
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-Alternative
  pp$1.regexp_alternative = function(state) {
    while (state.pos < state.source.length && this.regexp_eatTerm(state)) {}
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-Term
  pp$1.regexp_eatTerm = function(state) {
    if (this.regexp_eatAssertion(state)) {
      // Handle `QuantifiableAssertion Quantifier` alternative.
      // `state.lastAssertionIsQuantifiable` is true if the last eaten Assertion
      // is a QuantifiableAssertion.
      if (state.lastAssertionIsQuantifiable && this.regexp_eatQuantifier(state)) {
        // Make the same message as V8.
        if (state.switchU) {
          state.raise("Invalid quantifier");
        }
      }
      return true
    }

    if (state.switchU ? this.regexp_eatAtom(state) : this.regexp_eatExtendedAtom(state)) {
      this.regexp_eatQuantifier(state);
      return true
    }

    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-Assertion
  pp$1.regexp_eatAssertion = function(state) {
    var start = state.pos;
    state.lastAssertionIsQuantifiable = false;

    // ^, $
    if (state.eat(0x5E /* ^ */) || state.eat(0x24 /* $ */)) {
      return true
    }

    // \b \B
    if (state.eat(0x5C /* \ */)) {
      if (state.eat(0x42 /* B */) || state.eat(0x62 /* b */)) {
        return true
      }
      state.pos = start;
    }

    // Lookahead / Lookbehind
    if (state.eat(0x28 /* ( */) && state.eat(0x3F /* ? */)) {
      var lookbehind = false;
      if (this.options.ecmaVersion >= 9) {
        lookbehind = state.eat(0x3C /* < */);
      }
      if (state.eat(0x3D /* = */) || state.eat(0x21 /* ! */)) {
        this.regexp_disjunction(state);
        if (!state.eat(0x29 /* ) */)) {
          state.raise("Unterminated group");
        }
        state.lastAssertionIsQuantifiable = !lookbehind;
        return true
      }
    }

    state.pos = start;
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-Quantifier
  pp$1.regexp_eatQuantifier = function(state, noError) {
    if ( noError === void 0 ) noError = false;

    if (this.regexp_eatQuantifierPrefix(state, noError)) {
      state.eat(0x3F /* ? */);
      return true
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-QuantifierPrefix
  pp$1.regexp_eatQuantifierPrefix = function(state, noError) {
    return (
      state.eat(0x2A /* * */) ||
      state.eat(0x2B /* + */) ||
      state.eat(0x3F /* ? */) ||
      this.regexp_eatBracedQuantifier(state, noError)
    )
  };
  pp$1.regexp_eatBracedQuantifier = function(state, noError) {
    var start = state.pos;
    if (state.eat(0x7B /* { */)) {
      var min = 0, max = -1;
      if (this.regexp_eatDecimalDigits(state)) {
        min = state.lastIntValue;
        if (state.eat(0x2C /* , */) && this.regexp_eatDecimalDigits(state)) {
          max = state.lastIntValue;
        }
        if (state.eat(0x7D /* } */)) {
          // SyntaxError in https://www.ecma-international.org/ecma-262/8.0/#sec-term
          if (max !== -1 && max < min && !noError) {
            state.raise("numbers out of order in {} quantifier");
          }
          return true
        }
      }
      if (state.switchU && !noError) {
        state.raise("Incomplete quantifier");
      }
      state.pos = start;
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-Atom
  pp$1.regexp_eatAtom = function(state) {
    return (
      this.regexp_eatPatternCharacters(state) ||
      state.eat(0x2E /* . */) ||
      this.regexp_eatReverseSolidusAtomEscape(state) ||
      this.regexp_eatCharacterClass(state) ||
      this.regexp_eatUncapturingGroup(state) ||
      this.regexp_eatCapturingGroup(state)
    )
  };
  pp$1.regexp_eatReverseSolidusAtomEscape = function(state) {
    var start = state.pos;
    if (state.eat(0x5C /* \ */)) {
      if (this.regexp_eatAtomEscape(state)) {
        return true
      }
      state.pos = start;
    }
    return false
  };
  pp$1.regexp_eatUncapturingGroup = function(state) {
    var start = state.pos;
    if (state.eat(0x28 /* ( */)) {
      if (state.eat(0x3F /* ? */)) {
        if (this.options.ecmaVersion >= 16) {
          var addModifiers = this.regexp_eatModifiers(state);
          var hasHyphen = state.eat(0x2D /* - */);
          if (addModifiers || hasHyphen) {
            for (var i = 0; i < addModifiers.length; i++) {
              var modifier = addModifiers.charAt(i);
              if (addModifiers.indexOf(modifier, i + 1) > -1) {
                state.raise("Duplicate regular expression modifiers");
              }
            }
            if (hasHyphen) {
              var removeModifiers = this.regexp_eatModifiers(state);
              if (!addModifiers && !removeModifiers && state.current() === 0x3A /* : */) {
                state.raise("Invalid regular expression modifiers");
              }
              for (var i$1 = 0; i$1 < removeModifiers.length; i$1++) {
                var modifier$1 = removeModifiers.charAt(i$1);
                if (
                  removeModifiers.indexOf(modifier$1, i$1 + 1) > -1 ||
                  addModifiers.indexOf(modifier$1) > -1
                ) {
                  state.raise("Duplicate regular expression modifiers");
                }
              }
            }
          }
        }
        if (state.eat(0x3A /* : */)) {
          this.regexp_disjunction(state);
          if (state.eat(0x29 /* ) */)) {
            return true
          }
          state.raise("Unterminated group");
        }
      }
      state.pos = start;
    }
    return false
  };
  pp$1.regexp_eatCapturingGroup = function(state) {
    if (state.eat(0x28 /* ( */)) {
      if (this.options.ecmaVersion >= 9) {
        this.regexp_groupSpecifier(state);
      } else if (state.current() === 0x3F /* ? */) {
        state.raise("Invalid group");
      }
      this.regexp_disjunction(state);
      if (state.eat(0x29 /* ) */)) {
        state.numCapturingParens += 1;
        return true
      }
      state.raise("Unterminated group");
    }
    return false
  };
  // RegularExpressionModifiers ::
  //   [empty]
  //   RegularExpressionModifiers RegularExpressionModifier
  pp$1.regexp_eatModifiers = function(state) {
    var modifiers = "";
    var ch = 0;
    while ((ch = state.current()) !== -1 && isRegularExpressionModifier(ch)) {
      modifiers += codePointToString(ch);
      state.advance();
    }
    return modifiers
  };
  // RegularExpressionModifier :: one of
  //   `i` `m` `s`
  function isRegularExpressionModifier(ch) {
    return ch === 0x69 /* i */ || ch === 0x6d /* m */ || ch === 0x73 /* s */
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-ExtendedAtom
  pp$1.regexp_eatExtendedAtom = function(state) {
    return (
      state.eat(0x2E /* . */) ||
      this.regexp_eatReverseSolidusAtomEscape(state) ||
      this.regexp_eatCharacterClass(state) ||
      this.regexp_eatUncapturingGroup(state) ||
      this.regexp_eatCapturingGroup(state) ||
      this.regexp_eatInvalidBracedQuantifier(state) ||
      this.regexp_eatExtendedPatternCharacter(state)
    )
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-InvalidBracedQuantifier
  pp$1.regexp_eatInvalidBracedQuantifier = function(state) {
    if (this.regexp_eatBracedQuantifier(state, true)) {
      state.raise("Nothing to repeat");
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-SyntaxCharacter
  pp$1.regexp_eatSyntaxCharacter = function(state) {
    var ch = state.current();
    if (isSyntaxCharacter(ch)) {
      state.lastIntValue = ch;
      state.advance();
      return true
    }
    return false
  };
  function isSyntaxCharacter(ch) {
    return (
      ch === 0x24 /* $ */ ||
      ch >= 0x28 /* ( */ && ch <= 0x2B /* + */ ||
      ch === 0x2E /* . */ ||
      ch === 0x3F /* ? */ ||
      ch >= 0x5B /* [ */ && ch <= 0x5E /* ^ */ ||
      ch >= 0x7B /* { */ && ch <= 0x7D /* } */
    )
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-PatternCharacter
  // But eat eager.
  pp$1.regexp_eatPatternCharacters = function(state) {
    var start = state.pos;
    var ch = 0;
    while ((ch = state.current()) !== -1 && !isSyntaxCharacter(ch)) {
      state.advance();
    }
    return state.pos !== start
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-ExtendedPatternCharacter
  pp$1.regexp_eatExtendedPatternCharacter = function(state) {
    var ch = state.current();
    if (
      ch !== -1 &&
      ch !== 0x24 /* $ */ &&
      !(ch >= 0x28 /* ( */ && ch <= 0x2B /* + */) &&
      ch !== 0x2E /* . */ &&
      ch !== 0x3F /* ? */ &&
      ch !== 0x5B /* [ */ &&
      ch !== 0x5E /* ^ */ &&
      ch !== 0x7C /* | */
    ) {
      state.advance();
      return true
    }
    return false
  };

  // GroupSpecifier ::
  //   [empty]
  //   `?` GroupName
  pp$1.regexp_groupSpecifier = function(state) {
    if (state.eat(0x3F /* ? */)) {
      if (!this.regexp_eatGroupName(state)) { state.raise("Invalid group"); }
      var trackDisjunction = this.options.ecmaVersion >= 16;
      var known = state.groupNames[state.lastStringValue];
      if (known) {
        if (trackDisjunction) {
          for (var i = 0, list = known; i < list.length; i += 1) {
            var altID = list[i];

            if (!altID.separatedFrom(state.branchID))
              { state.raise("Duplicate capture group name"); }
          }
        } else {
          state.raise("Duplicate capture group name");
        }
      }
      if (trackDisjunction) {
        (known || (state.groupNames[state.lastStringValue] = [])).push(state.branchID);
      } else {
        state.groupNames[state.lastStringValue] = true;
      }
    }
  };

  // GroupName ::
  //   `<` RegExpIdentifierName `>`
  // Note: this updates `state.lastStringValue` property with the eaten name.
  pp$1.regexp_eatGroupName = function(state) {
    state.lastStringValue = "";
    if (state.eat(0x3C /* < */)) {
      if (this.regexp_eatRegExpIdentifierName(state) && state.eat(0x3E /* > */)) {
        return true
      }
      state.raise("Invalid capture group name");
    }
    return false
  };

  // RegExpIdentifierName ::
  //   RegExpIdentifierStart
  //   RegExpIdentifierName RegExpIdentifierPart
  // Note: this updates `state.lastStringValue` property with the eaten name.
  pp$1.regexp_eatRegExpIdentifierName = function(state) {
    state.lastStringValue = "";
    if (this.regexp_eatRegExpIdentifierStart(state)) {
      state.lastStringValue += codePointToString(state.lastIntValue);
      while (this.regexp_eatRegExpIdentifierPart(state)) {
        state.lastStringValue += codePointToString(state.lastIntValue);
      }
      return true
    }
    return false
  };

  // RegExpIdentifierStart ::
  //   UnicodeIDStart
  //   `$`
  //   `_`
  //   `\` RegExpUnicodeEscapeSequence[+U]
  pp$1.regexp_eatRegExpIdentifierStart = function(state) {
    var start = state.pos;
    var forceU = this.options.ecmaVersion >= 11;
    var ch = state.current(forceU);
    state.advance(forceU);

    if (ch === 0x5C /* \ */ && this.regexp_eatRegExpUnicodeEscapeSequence(state, forceU)) {
      ch = state.lastIntValue;
    }
    if (isRegExpIdentifierStart(ch)) {
      state.lastIntValue = ch;
      return true
    }

    state.pos = start;
    return false
  };
  function isRegExpIdentifierStart(ch) {
    return isIdentifierStart(ch, true) || ch === 0x24 /* $ */ || ch === 0x5F /* _ */
  }

  // RegExpIdentifierPart ::
  //   UnicodeIDContinue
  //   `$`
  //   `_`
  //   `\` RegExpUnicodeEscapeSequence[+U]
  //   <ZWNJ>
  //   <ZWJ>
  pp$1.regexp_eatRegExpIdentifierPart = function(state) {
    var start = state.pos;
    var forceU = this.options.ecmaVersion >= 11;
    var ch = state.current(forceU);
    state.advance(forceU);

    if (ch === 0x5C /* \ */ && this.regexp_eatRegExpUnicodeEscapeSequence(state, forceU)) {
      ch = state.lastIntValue;
    }
    if (isRegExpIdentifierPart(ch)) {
      state.lastIntValue = ch;
      return true
    }

    state.pos = start;
    return false
  };
  function isRegExpIdentifierPart(ch) {
    return isIdentifierChar(ch, true) || ch === 0x24 /* $ */ || ch === 0x5F /* _ */ || ch === 0x200C /* <ZWNJ> */ || ch === 0x200D /* <ZWJ> */
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-AtomEscape
  pp$1.regexp_eatAtomEscape = function(state) {
    if (
      this.regexp_eatBackReference(state) ||
      this.regexp_eatCharacterClassEscape(state) ||
      this.regexp_eatCharacterEscape(state) ||
      (state.switchN && this.regexp_eatKGroupName(state))
    ) {
      return true
    }
    if (state.switchU) {
      // Make the same message as V8.
      if (state.current() === 0x63 /* c */) {
        state.raise("Invalid unicode escape");
      }
      state.raise("Invalid escape");
    }
    return false
  };
  pp$1.regexp_eatBackReference = function(state) {
    var start = state.pos;
    if (this.regexp_eatDecimalEscape(state)) {
      var n = state.lastIntValue;
      if (state.switchU) {
        // For SyntaxError in https://www.ecma-international.org/ecma-262/8.0/#sec-atomescape
        if (n > state.maxBackReference) {
          state.maxBackReference = n;
        }
        return true
      }
      if (n <= state.numCapturingParens) {
        return true
      }
      state.pos = start;
    }
    return false
  };
  pp$1.regexp_eatKGroupName = function(state) {
    if (state.eat(0x6B /* k */)) {
      if (this.regexp_eatGroupName(state)) {
        state.backReferenceNames.push(state.lastStringValue);
        return true
      }
      state.raise("Invalid named reference");
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-CharacterEscape
  pp$1.regexp_eatCharacterEscape = function(state) {
    return (
      this.regexp_eatControlEscape(state) ||
      this.regexp_eatCControlLetter(state) ||
      this.regexp_eatZero(state) ||
      this.regexp_eatHexEscapeSequence(state) ||
      this.regexp_eatRegExpUnicodeEscapeSequence(state, false) ||
      (!state.switchU && this.regexp_eatLegacyOctalEscapeSequence(state)) ||
      this.regexp_eatIdentityEscape(state)
    )
  };
  pp$1.regexp_eatCControlLetter = function(state) {
    var start = state.pos;
    if (state.eat(0x63 /* c */)) {
      if (this.regexp_eatControlLetter(state)) {
        return true
      }
      state.pos = start;
    }
    return false
  };
  pp$1.regexp_eatZero = function(state) {
    if (state.current() === 0x30 /* 0 */ && !isDecimalDigit(state.lookahead())) {
      state.lastIntValue = 0;
      state.advance();
      return true
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-ControlEscape
  pp$1.regexp_eatControlEscape = function(state) {
    var ch = state.current();
    if (ch === 0x74 /* t */) {
      state.lastIntValue = 0x09; /* \t */
      state.advance();
      return true
    }
    if (ch === 0x6E /* n */) {
      state.lastIntValue = 0x0A; /* \n */
      state.advance();
      return true
    }
    if (ch === 0x76 /* v */) {
      state.lastIntValue = 0x0B; /* \v */
      state.advance();
      return true
    }
    if (ch === 0x66 /* f */) {
      state.lastIntValue = 0x0C; /* \f */
      state.advance();
      return true
    }
    if (ch === 0x72 /* r */) {
      state.lastIntValue = 0x0D; /* \r */
      state.advance();
      return true
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-ControlLetter
  pp$1.regexp_eatControlLetter = function(state) {
    var ch = state.current();
    if (isControlLetter(ch)) {
      state.lastIntValue = ch % 0x20;
      state.advance();
      return true
    }
    return false
  };
  function isControlLetter(ch) {
    return (
      (ch >= 0x41 /* A */ && ch <= 0x5A /* Z */) ||
      (ch >= 0x61 /* a */ && ch <= 0x7A /* z */)
    )
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-RegExpUnicodeEscapeSequence
  pp$1.regexp_eatRegExpUnicodeEscapeSequence = function(state, forceU) {
    if ( forceU === void 0 ) forceU = false;

    var start = state.pos;
    var switchU = forceU || state.switchU;

    if (state.eat(0x75 /* u */)) {
      if (this.regexp_eatFixedHexDigits(state, 4)) {
        var lead = state.lastIntValue;
        if (switchU && lead >= 0xD800 && lead <= 0xDBFF) {
          var leadSurrogateEnd = state.pos;
          if (state.eat(0x5C /* \ */) && state.eat(0x75 /* u */) && this.regexp_eatFixedHexDigits(state, 4)) {
            var trail = state.lastIntValue;
            if (trail >= 0xDC00 && trail <= 0xDFFF) {
              state.lastIntValue = (lead - 0xD800) * 0x400 + (trail - 0xDC00) + 0x10000;
              return true
            }
          }
          state.pos = leadSurrogateEnd;
          state.lastIntValue = lead;
        }
        return true
      }
      if (
        switchU &&
        state.eat(0x7B /* { */) &&
        this.regexp_eatHexDigits(state) &&
        state.eat(0x7D /* } */) &&
        isValidUnicode(state.lastIntValue)
      ) {
        return true
      }
      if (switchU) {
        state.raise("Invalid unicode escape");
      }
      state.pos = start;
    }

    return false
  };
  function isValidUnicode(ch) {
    return ch >= 0 && ch <= 0x10FFFF
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-IdentityEscape
  pp$1.regexp_eatIdentityEscape = function(state) {
    if (state.switchU) {
      if (this.regexp_eatSyntaxCharacter(state)) {
        return true
      }
      if (state.eat(0x2F /* / */)) {
        state.lastIntValue = 0x2F; /* / */
        return true
      }
      return false
    }

    var ch = state.current();
    if (ch !== 0x63 /* c */ && (!state.switchN || ch !== 0x6B /* k */)) {
      state.lastIntValue = ch;
      state.advance();
      return true
    }

    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-DecimalEscape
  pp$1.regexp_eatDecimalEscape = function(state) {
    state.lastIntValue = 0;
    var ch = state.current();
    if (ch >= 0x31 /* 1 */ && ch <= 0x39 /* 9 */) {
      do {
        state.lastIntValue = 10 * state.lastIntValue + (ch - 0x30 /* 0 */);
        state.advance();
      } while ((ch = state.current()) >= 0x30 /* 0 */ && ch <= 0x39 /* 9 */)
      return true
    }
    return false
  };

  // Return values used by character set parsing methods, needed to
  // forbid negation of sets that can match strings.
  var CharSetNone = 0; // Nothing parsed
  var CharSetOk = 1; // Construct parsed, cannot contain strings
  var CharSetString = 2; // Construct parsed, can contain strings

  // https://www.ecma-international.org/ecma-262/8.0/#prod-CharacterClassEscape
  pp$1.regexp_eatCharacterClassEscape = function(state) {
    var ch = state.current();

    if (isCharacterClassEscape(ch)) {
      state.lastIntValue = -1;
      state.advance();
      return CharSetOk
    }

    var negate = false;
    if (
      state.switchU &&
      this.options.ecmaVersion >= 9 &&
      ((negate = ch === 0x50 /* P */) || ch === 0x70 /* p */)
    ) {
      state.lastIntValue = -1;
      state.advance();
      var result;
      if (
        state.eat(0x7B /* { */) &&
        (result = this.regexp_eatUnicodePropertyValueExpression(state)) &&
        state.eat(0x7D /* } */)
      ) {
        if (negate && result === CharSetString) { state.raise("Invalid property name"); }
        return result
      }
      state.raise("Invalid property name");
    }

    return CharSetNone
  };

  function isCharacterClassEscape(ch) {
    return (
      ch === 0x64 /* d */ ||
      ch === 0x44 /* D */ ||
      ch === 0x73 /* s */ ||
      ch === 0x53 /* S */ ||
      ch === 0x77 /* w */ ||
      ch === 0x57 /* W */
    )
  }

  // UnicodePropertyValueExpression ::
  //   UnicodePropertyName `=` UnicodePropertyValue
  //   LoneUnicodePropertyNameOrValue
  pp$1.regexp_eatUnicodePropertyValueExpression = function(state) {
    var start = state.pos;

    // UnicodePropertyName `=` UnicodePropertyValue
    if (this.regexp_eatUnicodePropertyName(state) && state.eat(0x3D /* = */)) {
      var name = state.lastStringValue;
      if (this.regexp_eatUnicodePropertyValue(state)) {
        var value = state.lastStringValue;
        this.regexp_validateUnicodePropertyNameAndValue(state, name, value);
        return CharSetOk
      }
    }
    state.pos = start;

    // LoneUnicodePropertyNameOrValue
    if (this.regexp_eatLoneUnicodePropertyNameOrValue(state)) {
      var nameOrValue = state.lastStringValue;
      return this.regexp_validateUnicodePropertyNameOrValue(state, nameOrValue)
    }
    return CharSetNone
  };

  pp$1.regexp_validateUnicodePropertyNameAndValue = function(state, name, value) {
    if (!hasOwn(state.unicodeProperties.nonBinary, name))
      { state.raise("Invalid property name"); }
    if (!state.unicodeProperties.nonBinary[name].test(value))
      { state.raise("Invalid property value"); }
  };

  pp$1.regexp_validateUnicodePropertyNameOrValue = function(state, nameOrValue) {
    if (state.unicodeProperties.binary.test(nameOrValue)) { return CharSetOk }
    if (state.switchV && state.unicodeProperties.binaryOfStrings.test(nameOrValue)) { return CharSetString }
    state.raise("Invalid property name");
  };

  // UnicodePropertyName ::
  //   UnicodePropertyNameCharacters
  pp$1.regexp_eatUnicodePropertyName = function(state) {
    var ch = 0;
    state.lastStringValue = "";
    while (isUnicodePropertyNameCharacter(ch = state.current())) {
      state.lastStringValue += codePointToString(ch);
      state.advance();
    }
    return state.lastStringValue !== ""
  };

  function isUnicodePropertyNameCharacter(ch) {
    return isControlLetter(ch) || ch === 0x5F /* _ */
  }

  // UnicodePropertyValue ::
  //   UnicodePropertyValueCharacters
  pp$1.regexp_eatUnicodePropertyValue = function(state) {
    var ch = 0;
    state.lastStringValue = "";
    while (isUnicodePropertyValueCharacter(ch = state.current())) {
      state.lastStringValue += codePointToString(ch);
      state.advance();
    }
    return state.lastStringValue !== ""
  };
  function isUnicodePropertyValueCharacter(ch) {
    return isUnicodePropertyNameCharacter(ch) || isDecimalDigit(ch)
  }

  // LoneUnicodePropertyNameOrValue ::
  //   UnicodePropertyValueCharacters
  pp$1.regexp_eatLoneUnicodePropertyNameOrValue = function(state) {
    return this.regexp_eatUnicodePropertyValue(state)
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-CharacterClass
  pp$1.regexp_eatCharacterClass = function(state) {
    if (state.eat(0x5B /* [ */)) {
      var negate = state.eat(0x5E /* ^ */);
      var result = this.regexp_classContents(state);
      if (!state.eat(0x5D /* ] */))
        { state.raise("Unterminated character class"); }
      if (negate && result === CharSetString)
        { state.raise("Negated character class may contain strings"); }
      return true
    }
    return false
  };

  // https://tc39.es/ecma262/#prod-ClassContents
  // https://www.ecma-international.org/ecma-262/8.0/#prod-ClassRanges
  pp$1.regexp_classContents = function(state) {
    if (state.current() === 0x5D /* ] */) { return CharSetOk }
    if (state.switchV) { return this.regexp_classSetExpression(state) }
    this.regexp_nonEmptyClassRanges(state);
    return CharSetOk
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-NonemptyClassRanges
  // https://www.ecma-international.org/ecma-262/8.0/#prod-NonemptyClassRangesNoDash
  pp$1.regexp_nonEmptyClassRanges = function(state) {
    while (this.regexp_eatClassAtom(state)) {
      var left = state.lastIntValue;
      if (state.eat(0x2D /* - */) && this.regexp_eatClassAtom(state)) {
        var right = state.lastIntValue;
        if (state.switchU && (left === -1 || right === -1)) {
          state.raise("Invalid character class");
        }
        if (left !== -1 && right !== -1 && left > right) {
          state.raise("Range out of order in character class");
        }
      }
    }
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-ClassAtom
  // https://www.ecma-international.org/ecma-262/8.0/#prod-ClassAtomNoDash
  pp$1.regexp_eatClassAtom = function(state) {
    var start = state.pos;

    if (state.eat(0x5C /* \ */)) {
      if (this.regexp_eatClassEscape(state)) {
        return true
      }
      if (state.switchU) {
        // Make the same message as V8.
        var ch$1 = state.current();
        if (ch$1 === 0x63 /* c */ || isOctalDigit(ch$1)) {
          state.raise("Invalid class escape");
        }
        state.raise("Invalid escape");
      }
      state.pos = start;
    }

    var ch = state.current();
    if (ch !== 0x5D /* ] */) {
      state.lastIntValue = ch;
      state.advance();
      return true
    }

    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-ClassEscape
  pp$1.regexp_eatClassEscape = function(state) {
    var start = state.pos;

    if (state.eat(0x62 /* b */)) {
      state.lastIntValue = 0x08; /* <BS> */
      return true
    }

    if (state.switchU && state.eat(0x2D /* - */)) {
      state.lastIntValue = 0x2D; /* - */
      return true
    }

    if (!state.switchU && state.eat(0x63 /* c */)) {
      if (this.regexp_eatClassControlLetter(state)) {
        return true
      }
      state.pos = start;
    }

    return (
      this.regexp_eatCharacterClassEscape(state) ||
      this.regexp_eatCharacterEscape(state)
    )
  };

  // https://tc39.es/ecma262/#prod-ClassSetExpression
  // https://tc39.es/ecma262/#prod-ClassUnion
  // https://tc39.es/ecma262/#prod-ClassIntersection
  // https://tc39.es/ecma262/#prod-ClassSubtraction
  pp$1.regexp_classSetExpression = function(state) {
    var result = CharSetOk, subResult;
    if (this.regexp_eatClassSetRange(state)) ; else if (subResult = this.regexp_eatClassSetOperand(state)) {
      if (subResult === CharSetString) { result = CharSetString; }
      // https://tc39.es/ecma262/#prod-ClassIntersection
      var start = state.pos;
      while (state.eatChars([0x26, 0x26] /* && */)) {
        if (
          state.current() !== 0x26 /* & */ &&
          (subResult = this.regexp_eatClassSetOperand(state))
        ) {
          if (subResult !== CharSetString) { result = CharSetOk; }
          continue
        }
        state.raise("Invalid character in character class");
      }
      if (start !== state.pos) { return result }
      // https://tc39.es/ecma262/#prod-ClassSubtraction
      while (state.eatChars([0x2D, 0x2D] /* -- */)) {
        if (this.regexp_eatClassSetOperand(state)) { continue }
        state.raise("Invalid character in character class");
      }
      if (start !== state.pos) { return result }
    } else {
      state.raise("Invalid character in character class");
    }
    // https://tc39.es/ecma262/#prod-ClassUnion
    for (;;) {
      if (this.regexp_eatClassSetRange(state)) { continue }
      subResult = this.regexp_eatClassSetOperand(state);
      if (!subResult) { return result }
      if (subResult === CharSetString) { result = CharSetString; }
    }
  };

  // https://tc39.es/ecma262/#prod-ClassSetRange
  pp$1.regexp_eatClassSetRange = function(state) {
    var start = state.pos;
    if (this.regexp_eatClassSetCharacter(state)) {
      var left = state.lastIntValue;
      if (state.eat(0x2D /* - */) && this.regexp_eatClassSetCharacter(state)) {
        var right = state.lastIntValue;
        if (left !== -1 && right !== -1 && left > right) {
          state.raise("Range out of order in character class");
        }
        return true
      }
      state.pos = start;
    }
    return false
  };

  // https://tc39.es/ecma262/#prod-ClassSetOperand
  pp$1.regexp_eatClassSetOperand = function(state) {
    if (this.regexp_eatClassSetCharacter(state)) { return CharSetOk }
    return this.regexp_eatClassStringDisjunction(state) || this.regexp_eatNestedClass(state)
  };

  // https://tc39.es/ecma262/#prod-NestedClass
  pp$1.regexp_eatNestedClass = function(state) {
    var start = state.pos;
    if (state.eat(0x5B /* [ */)) {
      var negate = state.eat(0x5E /* ^ */);
      var result = this.regexp_classContents(state);
      if (state.eat(0x5D /* ] */)) {
        if (negate && result === CharSetString) {
          state.raise("Negated character class may contain strings");
        }
        return result
      }
      state.pos = start;
    }
    if (state.eat(0x5C /* \ */)) {
      var result$1 = this.regexp_eatCharacterClassEscape(state);
      if (result$1) {
        return result$1
      }
      state.pos = start;
    }
    return null
  };

  // https://tc39.es/ecma262/#prod-ClassStringDisjunction
  pp$1.regexp_eatClassStringDisjunction = function(state) {
    var start = state.pos;
    if (state.eatChars([0x5C, 0x71] /* \q */)) {
      if (state.eat(0x7B /* { */)) {
        var result = this.regexp_classStringDisjunctionContents(state);
        if (state.eat(0x7D /* } */)) {
          return result
        }
      } else {
        // Make the same message as V8.
        state.raise("Invalid escape");
      }
      state.pos = start;
    }
    return null
  };

  // https://tc39.es/ecma262/#prod-ClassStringDisjunctionContents
  pp$1.regexp_classStringDisjunctionContents = function(state) {
    var result = this.regexp_classString(state);
    while (state.eat(0x7C /* | */)) {
      if (this.regexp_classString(state) === CharSetString) { result = CharSetString; }
    }
    return result
  };

  // https://tc39.es/ecma262/#prod-ClassString
  // https://tc39.es/ecma262/#prod-NonEmptyClassString
  pp$1.regexp_classString = function(state) {
    var count = 0;
    while (this.regexp_eatClassSetCharacter(state)) { count++; }
    return count === 1 ? CharSetOk : CharSetString
  };

  // https://tc39.es/ecma262/#prod-ClassSetCharacter
  pp$1.regexp_eatClassSetCharacter = function(state) {
    var start = state.pos;
    if (state.eat(0x5C /* \ */)) {
      if (
        this.regexp_eatCharacterEscape(state) ||
        this.regexp_eatClassSetReservedPunctuator(state)
      ) {
        return true
      }
      if (state.eat(0x62 /* b */)) {
        state.lastIntValue = 0x08; /* <BS> */
        return true
      }
      state.pos = start;
      return false
    }
    var ch = state.current();
    if (ch < 0 || ch === state.lookahead() && isClassSetReservedDoublePunctuatorCharacter(ch)) { return false }
    if (isClassSetSyntaxCharacter(ch)) { return false }
    state.advance();
    state.lastIntValue = ch;
    return true
  };

  // https://tc39.es/ecma262/#prod-ClassSetReservedDoublePunctuator
  function isClassSetReservedDoublePunctuatorCharacter(ch) {
    return (
      ch === 0x21 /* ! */ ||
      ch >= 0x23 /* # */ && ch <= 0x26 /* & */ ||
      ch >= 0x2A /* * */ && ch <= 0x2C /* , */ ||
      ch === 0x2E /* . */ ||
      ch >= 0x3A /* : */ && ch <= 0x40 /* @ */ ||
      ch === 0x5E /* ^ */ ||
      ch === 0x60 /* ` */ ||
      ch === 0x7E /* ~ */
    )
  }

  // https://tc39.es/ecma262/#prod-ClassSetSyntaxCharacter
  function isClassSetSyntaxCharacter(ch) {
    return (
      ch === 0x28 /* ( */ ||
      ch === 0x29 /* ) */ ||
      ch === 0x2D /* - */ ||
      ch === 0x2F /* / */ ||
      ch >= 0x5B /* [ */ && ch <= 0x5D /* ] */ ||
      ch >= 0x7B /* { */ && ch <= 0x7D /* } */
    )
  }

  // https://tc39.es/ecma262/#prod-ClassSetReservedPunctuator
  pp$1.regexp_eatClassSetReservedPunctuator = function(state) {
    var ch = state.current();
    if (isClassSetReservedPunctuator(ch)) {
      state.lastIntValue = ch;
      state.advance();
      return true
    }
    return false
  };

  // https://tc39.es/ecma262/#prod-ClassSetReservedPunctuator
  function isClassSetReservedPunctuator(ch) {
    return (
      ch === 0x21 /* ! */ ||
      ch === 0x23 /* # */ ||
      ch === 0x25 /* % */ ||
      ch === 0x26 /* & */ ||
      ch === 0x2C /* , */ ||
      ch === 0x2D /* - */ ||
      ch >= 0x3A /* : */ && ch <= 0x3E /* > */ ||
      ch === 0x40 /* @ */ ||
      ch === 0x60 /* ` */ ||
      ch === 0x7E /* ~ */
    )
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-ClassControlLetter
  pp$1.regexp_eatClassControlLetter = function(state) {
    var ch = state.current();
    if (isDecimalDigit(ch) || ch === 0x5F /* _ */) {
      state.lastIntValue = ch % 0x20;
      state.advance();
      return true
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-HexEscapeSequence
  pp$1.regexp_eatHexEscapeSequence = function(state) {
    var start = state.pos;
    if (state.eat(0x78 /* x */)) {
      if (this.regexp_eatFixedHexDigits(state, 2)) {
        return true
      }
      if (state.switchU) {
        state.raise("Invalid escape");
      }
      state.pos = start;
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-DecimalDigits
  pp$1.regexp_eatDecimalDigits = function(state) {
    var start = state.pos;
    var ch = 0;
    state.lastIntValue = 0;
    while (isDecimalDigit(ch = state.current())) {
      state.lastIntValue = 10 * state.lastIntValue + (ch - 0x30 /* 0 */);
      state.advance();
    }
    return state.pos !== start
  };
  function isDecimalDigit(ch) {
    return ch >= 0x30 /* 0 */ && ch <= 0x39 /* 9 */
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-HexDigits
  pp$1.regexp_eatHexDigits = function(state) {
    var start = state.pos;
    var ch = 0;
    state.lastIntValue = 0;
    while (isHexDigit(ch = state.current())) {
      state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
      state.advance();
    }
    return state.pos !== start
  };
  function isHexDigit(ch) {
    return (
      (ch >= 0x30 /* 0 */ && ch <= 0x39 /* 9 */) ||
      (ch >= 0x41 /* A */ && ch <= 0x46 /* F */) ||
      (ch >= 0x61 /* a */ && ch <= 0x66 /* f */)
    )
  }
  function hexToInt(ch) {
    if (ch >= 0x41 /* A */ && ch <= 0x46 /* F */) {
      return 10 + (ch - 0x41 /* A */)
    }
    if (ch >= 0x61 /* a */ && ch <= 0x66 /* f */) {
      return 10 + (ch - 0x61 /* a */)
    }
    return ch - 0x30 /* 0 */
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-annexB-LegacyOctalEscapeSequence
  // Allows only 0-377(octal) i.e. 0-255(decimal).
  pp$1.regexp_eatLegacyOctalEscapeSequence = function(state) {
    if (this.regexp_eatOctalDigit(state)) {
      var n1 = state.lastIntValue;
      if (this.regexp_eatOctalDigit(state)) {
        var n2 = state.lastIntValue;
        if (n1 <= 3 && this.regexp_eatOctalDigit(state)) {
          state.lastIntValue = n1 * 64 + n2 * 8 + state.lastIntValue;
        } else {
          state.lastIntValue = n1 * 8 + n2;
        }
      } else {
        state.lastIntValue = n1;
      }
      return true
    }
    return false
  };

  // https://www.ecma-international.org/ecma-262/8.0/#prod-OctalDigit
  pp$1.regexp_eatOctalDigit = function(state) {
    var ch = state.current();
    if (isOctalDigit(ch)) {
      state.lastIntValue = ch - 0x30; /* 0 */
      state.advance();
      return true
    }
    state.lastIntValue = 0;
    return false
  };
  function isOctalDigit(ch) {
    return ch >= 0x30 /* 0 */ && ch <= 0x37 /* 7 */
  }

  // https://www.ecma-international.org/ecma-262/8.0/#prod-Hex4Digits
  // https://www.ecma-international.org/ecma-262/8.0/#prod-HexDigit
  // And HexDigit HexDigit in https://www.ecma-international.org/ecma-262/8.0/#prod-HexEscapeSequence
  pp$1.regexp_eatFixedHexDigits = function(state, length) {
    var start = state.pos;
    state.lastIntValue = 0;
    for (var i = 0; i < length; ++i) {
      var ch = state.current();
      if (!isHexDigit(ch)) {
        state.pos = start;
        return false
      }
      state.lastIntValue = 16 * state.lastIntValue + hexToInt(ch);
      state.advance();
    }
    return true
  };

  // Object type used to represent tokens. Note that normally, tokens
  // simply exist as properties on the parser object. This is only
  // used for the onToken callback and the external tokenizer.

  var Token = function Token(p) {
    this.type = p.type;
    this.value = p.value;
    this.start = p.start;
    this.end = p.end;
    if (p.options.locations)
      { this.loc = new SourceLocation(p, p.startLoc, p.endLoc); }
    if (p.options.ranges)
      { this.range = [p.start, p.end]; }
  };

  // ## Tokenizer

  var pp = Parser.prototype;

  // Move to the next token

  pp.next = function(ignoreEscapeSequenceInKeyword) {
    if (!ignoreEscapeSequenceInKeyword && this.type.keyword && this.containsEsc)
      { this.raiseRecoverable(this.start, "Escape sequence in keyword " + this.type.keyword); }
    if (this.options.onToken)
      { this.options.onToken(new Token(this)); }

    this.lastTokEnd = this.end;
    this.lastTokStart = this.start;
    this.lastTokEndLoc = this.endLoc;
    this.lastTokStartLoc = this.startLoc;
    this.nextToken();
  };

  pp.getToken = function() {
    this.next();
    return new Token(this)
  };

  // If we're in an ES6 environment, make parsers iterable
  if (typeof Symbol !== "undefined")
    { pp[Symbol.iterator] = function() {
      var this$1$1 = this;

      return {
        next: function () {
          var token = this$1$1.getToken();
          return {
            done: token.type === types$1.eof,
            value: token
          }
        }
      }
    }; }

  // Toggle strict mode. Re-reads the next number or string to please
  // pedantic tests (`"use strict"; 010;` should fail).

  // Read a single token, updating the parser object's token-related
  // properties.

  pp.nextToken = function() {
    var curContext = this.curContext();
    if (!curContext || !curContext.preserveSpace) { this.skipSpace(); }

    this.start = this.pos;
    if (this.options.locations) { this.startLoc = this.curPosition(); }
    if (this.pos >= this.input.length) { return this.finishToken(types$1.eof) }

    if (curContext.override) { return curContext.override(this) }
    else { this.readToken(this.fullCharCodeAtPos()); }
  };

  pp.readToken = function(code) {
    // Identifier or keyword. '\uXXXX' sequences are allowed in
    // identifiers, so '\' also dispatches to that.
    if (isIdentifierStart(code, this.options.ecmaVersion >= 6) || code === 92 /* '\' */)
      { return this.readWord() }

    return this.getTokenFromCode(code)
  };

  pp.fullCharCodeAt = function(pos) {
    var code = this.input.charCodeAt(pos);
    if (code <= 0xd7ff || code >= 0xdc00) { return code }
    var next = this.input.charCodeAt(pos + 1);
    return next <= 0xdbff || next >= 0xe000 ? code : (code << 10) + next - 0x35fdc00
  };

  pp.fullCharCodeAtPos = function() {
    return this.fullCharCodeAt(this.pos)
  };

  pp.skipBlockComment = function() {
    var startLoc = this.options.onComment && this.curPosition();
    var start = this.pos, end = this.input.indexOf("*/", this.pos += 2);
    if (end === -1) { this.raise(this.pos - 2, "Unterminated comment"); }
    this.pos = end + 2;
    if (this.options.locations) {
      for (var nextBreak = (void 0), pos = start; (nextBreak = nextLineBreak(this.input, pos, this.pos)) > -1;) {
        ++this.curLine;
        pos = this.lineStart = nextBreak;
      }
    }
    if (this.options.onComment)
      { this.options.onComment(true, this.input.slice(start + 2, end), start, this.pos,
                             startLoc, this.curPosition()); }
  };

  pp.skipLineComment = function(startSkip) {
    var start = this.pos;
    var startLoc = this.options.onComment && this.curPosition();
    var ch = this.input.charCodeAt(this.pos += startSkip);
    while (this.pos < this.input.length && !isNewLine(ch)) {
      ch = this.input.charCodeAt(++this.pos);
    }
    if (this.options.onComment)
      { this.options.onComment(false, this.input.slice(start + startSkip, this.pos), start, this.pos,
                             startLoc, this.curPosition()); }
  };

  // Called at the start of the parse and after every token. Skips
  // whitespace and comments, and.

  pp.skipSpace = function() {
    loop: while (this.pos < this.input.length) {
      var ch = this.input.charCodeAt(this.pos);
      switch (ch) {
      case 32: case 160: // ' '
        ++this.pos;
        break
      case 13:
        if (this.input.charCodeAt(this.pos + 1) === 10) {
          ++this.pos;
        }
      case 10: case 8232: case 8233:
        ++this.pos;
        if (this.options.locations) {
          ++this.curLine;
          this.lineStart = this.pos;
        }
        break
      case 47: // '/'
        switch (this.input.charCodeAt(this.pos + 1)) {
        case 42: // '*'
          this.skipBlockComment();
          break
        case 47:
          this.skipLineComment(2);
          break
        default:
          break loop
        }
        break
      default:
        if (ch > 8 && ch < 14 || ch >= 5760 && nonASCIIwhitespace.test(String.fromCharCode(ch))) {
          ++this.pos;
        } else {
          break loop
        }
      }
    }
  };

  // Called at the end of every token. Sets `end`, `val`, and
  // maintains `context` and `exprAllowed`, and skips the space after
  // the token, so that the next one's `start` will point at the
  // right position.

  pp.finishToken = function(type, val) {
    this.end = this.pos;
    if (this.options.locations) { this.endLoc = this.curPosition(); }
    var prevType = this.type;
    this.type = type;
    this.value = val;

    this.updateContext(prevType);
  };

  // ### Token reading

  // This is the function that is called to fetch the next token. It
  // is somewhat obscure, because it works in character codes rather
  // than characters, and because operator parsing has been inlined
  // into it.
  //
  // All in the name of speed.
  //
  pp.readToken_dot = function() {
    var next = this.input.charCodeAt(this.pos + 1);
    if (next >= 48 && next <= 57) { return this.readNumber(true) }
    var next2 = this.input.charCodeAt(this.pos + 2);
    if (this.options.ecmaVersion >= 6 && next === 46 && next2 === 46) { // 46 = dot '.'
      this.pos += 3;
      return this.finishToken(types$1.ellipsis)
    } else {
      ++this.pos;
      return this.finishToken(types$1.dot)
    }
  };

  pp.readToken_slash = function() { // '/'
    var next = this.input.charCodeAt(this.pos + 1);
    if (this.exprAllowed) { ++this.pos; return this.readRegexp() }
    if (next === 61) { return this.finishOp(types$1.assign, 2) }
    return this.finishOp(types$1.slash, 1)
  };

  pp.readToken_mult_modulo_exp = function(code) { // '%*'
    var next = this.input.charCodeAt(this.pos + 1);
    var size = 1;
    var tokentype = code === 42 ? types$1.star : types$1.modulo;

    // exponentiation operator ** and **=
    if (this.options.ecmaVersion >= 7 && code === 42 && next === 42) {
      ++size;
      tokentype = types$1.starstar;
      next = this.input.charCodeAt(this.pos + 2);
    }

    if (next === 61) { return this.finishOp(types$1.assign, size + 1) }
    return this.finishOp(tokentype, size)
  };

  pp.readToken_pipe_amp = function(code) { // '|&'
    var next = this.input.charCodeAt(this.pos + 1);
    if (next === code) {
      if (this.options.ecmaVersion >= 12) {
        var next2 = this.input.charCodeAt(this.pos + 2);
        if (next2 === 61) { return this.finishOp(types$1.assign, 3) }
      }
      return this.finishOp(code === 124 ? types$1.logicalOR : types$1.logicalAND, 2)
    }
    if (next === 61) { return this.finishOp(types$1.assign, 2) }
    return this.finishOp(code === 124 ? types$1.bitwiseOR : types$1.bitwiseAND, 1)
  };

  pp.readToken_caret = function() { // '^'
    var next = this.input.charCodeAt(this.pos + 1);
    if (next === 61) { return this.finishOp(types$1.assign, 2) }
    return this.finishOp(types$1.bitwiseXOR, 1)
  };

  pp.readToken_plus_min = function(code) { // '+-'
    var next = this.input.charCodeAt(this.pos + 1);
    if (next === code) {
      if (next === 45 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 62 &&
          (this.lastTokEnd === 0 || lineBreak.test(this.input.slice(this.lastTokEnd, this.pos)))) {
        // A `-->` line comment
        this.skipLineComment(3);
        this.skipSpace();
        return this.nextToken()
      }
      return this.finishOp(types$1.incDec, 2)
    }
    if (next === 61) { return this.finishOp(types$1.assign, 2) }
    return this.finishOp(types$1.plusMin, 1)
  };

  pp.readToken_lt_gt = function(code) { // '<>'
    var next = this.input.charCodeAt(this.pos + 1);
    var size = 1;
    if (next === code) {
      size = code === 62 && this.input.charCodeAt(this.pos + 2) === 62 ? 3 : 2;
      if (this.input.charCodeAt(this.pos + size) === 61) { return this.finishOp(types$1.assign, size + 1) }
      return this.finishOp(types$1.bitShift, size)
    }
    if (next === 33 && code === 60 && !this.inModule && this.input.charCodeAt(this.pos + 2) === 45 &&
        this.input.charCodeAt(this.pos + 3) === 45) {
      // `<!--`, an XML-style comment that should be interpreted as a line comment
      this.skipLineComment(4);
      this.skipSpace();
      return this.nextToken()
    }
    if (next === 61) { size = 2; }
    return this.finishOp(types$1.relational, size)
  };

  pp.readToken_eq_excl = function(code) { // '=!'
    var next = this.input.charCodeAt(this.pos + 1);
    if (next === 61) { return this.finishOp(types$1.equality, this.input.charCodeAt(this.pos + 2) === 61 ? 3 : 2) }
    if (code === 61 && next === 62 && this.options.ecmaVersion >= 6) { // '=>'
      this.pos += 2;
      return this.finishToken(types$1.arrow)
    }
    return this.finishOp(code === 61 ? types$1.eq : types$1.prefix, 1)
  };

  pp.readToken_question = function() { // '?'
    var ecmaVersion = this.options.ecmaVersion;
    if (ecmaVersion >= 11) {
      var next = this.input.charCodeAt(this.pos + 1);
      if (next === 46) {
        var next2 = this.input.charCodeAt(this.pos + 2);
        if (next2 < 48 || next2 > 57) { return this.finishOp(types$1.questionDot, 2) }
      }
      if (next === 63) {
        if (ecmaVersion >= 12) {
          var next2$1 = this.input.charCodeAt(this.pos + 2);
          if (next2$1 === 61) { return this.finishOp(types$1.assign, 3) }
        }
        return this.finishOp(types$1.coalesce, 2)
      }
    }
    return this.finishOp(types$1.question, 1)
  };

  pp.readToken_numberSign = function() { // '#'
    var ecmaVersion = this.options.ecmaVersion;
    var code = 35; // '#'
    if (ecmaVersion >= 13) {
      ++this.pos;
      code = this.fullCharCodeAtPos();
      if (isIdentifierStart(code, true) || code === 92 /* '\' */) {
        return this.finishToken(types$1.privateId, this.readWord1())
      }
    }

    this.raise(this.pos, "Unexpected character '" + codePointToString(code) + "'");
  };

  pp.getTokenFromCode = function(code) {
    switch (code) {
    // The interpretation of a dot depends on whether it is followed
    // by a digit or another two dots.
    case 46: // '.'
      return this.readToken_dot()

    // Punctuation tokens.
    case 40: ++this.pos; return this.finishToken(types$1.parenL)
    case 41: ++this.pos; return this.finishToken(types$1.parenR)
    case 59: ++this.pos; return this.finishToken(types$1.semi)
    case 44: ++this.pos; return this.finishToken(types$1.comma)
    case 91: ++this.pos; return this.finishToken(types$1.bracketL)
    case 93: ++this.pos; return this.finishToken(types$1.bracketR)
    case 123: ++this.pos; return this.finishToken(types$1.braceL)
    case 125: ++this.pos; return this.finishToken(types$1.braceR)
    case 58: ++this.pos; return this.finishToken(types$1.colon)

    case 96: // '`'
      if (this.options.ecmaVersion < 6) { break }
      ++this.pos;
      return this.finishToken(types$1.backQuote)

    case 48: // '0'
      var next = this.input.charCodeAt(this.pos + 1);
      if (next === 120 || next === 88) { return this.readRadixNumber(16) } // '0x', '0X' - hex number
      if (this.options.ecmaVersion >= 6) {
        if (next === 111 || next === 79) { return this.readRadixNumber(8) } // '0o', '0O' - octal number
        if (next === 98 || next === 66) { return this.readRadixNumber(2) } // '0b', '0B' - binary number
      }

    // Anything else beginning with a digit is an integer, octal
    // number, or float.
    case 49: case 50: case 51: case 52: case 53: case 54: case 55: case 56: case 57: // 1-9
      return this.readNumber(false)

    // Quotes produce strings.
    case 34: case 39: // '"', "'"
      return this.readString(code)

    // Operators are parsed inline in tiny state machines. '=' (61) is
    // often referred to. `finishOp` simply skips the amount of
    // characters it is given as second argument, and returns a token
    // of the type given by its first argument.
    case 47: // '/'
      return this.readToken_slash()

    case 37: case 42: // '%*'
      return this.readToken_mult_modulo_exp(code)

    case 124: case 38: // '|&'
      return this.readToken_pipe_amp(code)

    case 94: // '^'
      return this.readToken_caret()

    case 43: case 45: // '+-'
      return this.readToken_plus_min(code)

    case 60: case 62: // '<>'
      return this.readToken_lt_gt(code)

    case 61: case 33: // '=!'
      return this.readToken_eq_excl(code)

    case 63: // '?'
      return this.readToken_question()

    case 126: // '~'
      return this.finishOp(types$1.prefix, 1)

    case 35: // '#'
      return this.readToken_numberSign()
    }

    this.raise(this.pos, "Unexpected character '" + codePointToString(code) + "'");
  };

  pp.finishOp = function(type, size) {
    var str = this.input.slice(this.pos, this.pos + size);
    this.pos += size;
    return this.finishToken(type, str)
  };

  pp.readRegexp = function() {
    var escaped, inClass, start = this.pos;
    for (;;) {
      if (this.pos >= this.input.length) { this.raise(start, "Unterminated regular expression"); }
      var ch = this.input.charAt(this.pos);
      if (lineBreak.test(ch)) { this.raise(start, "Unterminated regular expression"); }
      if (!escaped) {
        if (ch === "[") { inClass = true; }
        else if (ch === "]" && inClass) { inClass = false; }
        else if (ch === "/" && !inClass) { break }
        escaped = ch === "\\";
      } else { escaped = false; }
      ++this.pos;
    }
    var pattern = this.input.slice(start, this.pos);
    ++this.pos;
    var flagsStart = this.pos;
    var flags = this.readWord1();
    if (this.containsEsc) { this.unexpected(flagsStart); }

    // Validate pattern
    var state = this.regexpState || (this.regexpState = new RegExpValidationState(this));
    state.reset(start, pattern, flags);
    this.validateRegExpFlags(state);
    this.validateRegExpPattern(state);

    // Create Literal#value property value.
    var value = null;
    try {
      value = new RegExp(pattern, flags);
    } catch (e) {
      // ESTree requires null if it failed to instantiate RegExp object.
      // https://github.com/estree/estree/blob/a27003adf4fd7bfad44de9cef372a2eacd527b1c/es5.md#regexpliteral
    }

    return this.finishToken(types$1.regexp, {pattern: pattern, flags: flags, value: value})
  };

  // Read an integer in the given radix. Return null if zero digits
  // were read, the integer value otherwise. When `len` is given, this
  // will return `null` unless the integer has exactly `len` digits.

  pp.readInt = function(radix, len, maybeLegacyOctalNumericLiteral) {
    // `len` is used for character escape sequences. In that case, disallow separators.
    var allowSeparators = this.options.ecmaVersion >= 12 && len === undefined;

    // `maybeLegacyOctalNumericLiteral` is true if it doesn't have prefix (0x,0o,0b)
    // and isn't fraction part nor exponent part. In that case, if the first digit
    // is zero then disallow separators.
    var isLegacyOctalNumericLiteral = maybeLegacyOctalNumericLiteral && this.input.charCodeAt(this.pos) === 48;

    var start = this.pos, total = 0, lastCode = 0;
    for (var i = 0, e = len == null ? Infinity : len; i < e; ++i, ++this.pos) {
      var code = this.input.charCodeAt(this.pos), val = (void 0);

      if (allowSeparators && code === 95) {
        if (isLegacyOctalNumericLiteral) { this.raiseRecoverable(this.pos, "Numeric separator is not allowed in legacy octal numeric literals"); }
        if (lastCode === 95) { this.raiseRecoverable(this.pos, "Numeric separator must be exactly one underscore"); }
        if (i === 0) { this.raiseRecoverable(this.pos, "Numeric separator is not allowed at the first of digits"); }
        lastCode = code;
        continue
      }

      if (code >= 97) { val = code - 97 + 10; } // a
      else if (code >= 65) { val = code - 65 + 10; } // A
      else if (code >= 48 && code <= 57) { val = code - 48; } // 0-9
      else { val = Infinity; }
      if (val >= radix) { break }
      lastCode = code;
      total = total * radix + val;
    }

    if (allowSeparators && lastCode === 95) { this.raiseRecoverable(this.pos - 1, "Numeric separator is not allowed at the last of digits"); }
    if (this.pos === start || len != null && this.pos - start !== len) { return null }

    return total
  };

  function stringToNumber(str, isLegacyOctalNumericLiteral) {
    if (isLegacyOctalNumericLiteral) {
      return parseInt(str, 8)
    }

    // `parseFloat(value)` stops parsing at the first numeric separator then returns a wrong value.
    return parseFloat(str.replace(/_/g, ""))
  }

  function stringToBigInt(str) {
    if (typeof BigInt !== "function") {
      return null
    }

    // `BigInt(value)` throws syntax error if the string contains numeric separators.
    return BigInt(str.replace(/_/g, ""))
  }

  pp.readRadixNumber = function(radix) {
    var start = this.pos;
    this.pos += 2; // 0x
    var val = this.readInt(radix);
    if (val == null) { this.raise(this.start + 2, "Expected number in radix " + radix); }
    if (this.options.ecmaVersion >= 11 && this.input.charCodeAt(this.pos) === 110) {
      val = stringToBigInt(this.input.slice(start, this.pos));
      ++this.pos;
    } else if (isIdentifierStart(this.fullCharCodeAtPos())) { this.raise(this.pos, "Identifier directly after number"); }
    return this.finishToken(types$1.num, val)
  };

  // Read an integer, octal integer, or floating-point number.

  pp.readNumber = function(startsWithDot) {
    var start = this.pos;
    if (!startsWithDot && this.readInt(10, undefined, true) === null) { this.raise(start, "Invalid number"); }
    var octal = this.pos - start >= 2 && this.input.charCodeAt(start) === 48;
    if (octal && this.strict) { this.raise(start, "Invalid number"); }
    var next = this.input.charCodeAt(this.pos);
    if (!octal && !startsWithDot && this.options.ecmaVersion >= 11 && next === 110) {
      var val$1 = stringToBigInt(this.input.slice(start, this.pos));
      ++this.pos;
      if (isIdentifierStart(this.fullCharCodeAtPos())) { this.raise(this.pos, "Identifier directly after number"); }
      return this.finishToken(types$1.num, val$1)
    }
    if (octal && /[89]/.test(this.input.slice(start, this.pos))) { octal = false; }
    if (next === 46 && !octal) { // '.'
      ++this.pos;
      this.readInt(10);
      next = this.input.charCodeAt(this.pos);
    }
    if ((next === 69 || next === 101) && !octal) { // 'eE'
      next = this.input.charCodeAt(++this.pos);
      if (next === 43 || next === 45) { ++this.pos; } // '+-'
      if (this.readInt(10) === null) { this.raise(start, "Invalid number"); }
    }
    if (isIdentifierStart(this.fullCharCodeAtPos())) { this.raise(this.pos, "Identifier directly after number"); }

    var val = stringToNumber(this.input.slice(start, this.pos), octal);
    return this.finishToken(types$1.num, val)
  };

  // Read a string value, interpreting backslash-escapes.

  pp.readCodePoint = function() {
    var ch = this.input.charCodeAt(this.pos), code;

    if (ch === 123) { // '{'
      if (this.options.ecmaVersion < 6) { this.unexpected(); }
      var codePos = ++this.pos;
      code = this.readHexChar(this.input.indexOf("}", this.pos) - this.pos);
      ++this.pos;
      if (code > 0x10FFFF) { this.invalidStringToken(codePos, "Code point out of bounds"); }
    } else {
      code = this.readHexChar(4);
    }
    return code
  };

  pp.readString = function(quote) {
    var out = "", chunkStart = ++this.pos;
    for (;;) {
      if (this.pos >= this.input.length) { this.raise(this.start, "Unterminated string constant"); }
      var ch = this.input.charCodeAt(this.pos);
      if (ch === quote) { break }
      if (ch === 92) { // '\'
        out += this.input.slice(chunkStart, this.pos);
        out += this.readEscapedChar(false);
        chunkStart = this.pos;
      } else if (ch === 0x2028 || ch === 0x2029) {
        if (this.options.ecmaVersion < 10) { this.raise(this.start, "Unterminated string constant"); }
        ++this.pos;
        if (this.options.locations) {
          this.curLine++;
          this.lineStart = this.pos;
        }
      } else {
        if (isNewLine(ch)) { this.raise(this.start, "Unterminated string constant"); }
        ++this.pos;
      }
    }
    out += this.input.slice(chunkStart, this.pos++);
    return this.finishToken(types$1.string, out)
  };

  // Reads template string tokens.

  var INVALID_TEMPLATE_ESCAPE_ERROR = {};

  pp.tryReadTemplateToken = function() {
    this.inTemplateElement = true;
    try {
      this.readTmplToken();
    } catch (err) {
      if (err === INVALID_TEMPLATE_ESCAPE_ERROR) {
        this.readInvalidTemplateToken();
      } else {
        throw err
      }
    }

    this.inTemplateElement = false;
  };

  pp.invalidStringToken = function(position, message) {
    if (this.inTemplateElement && this.options.ecmaVersion >= 9) {
      throw INVALID_TEMPLATE_ESCAPE_ERROR
    } else {
      this.raise(position, message);
    }
  };

  pp.readTmplToken = function() {
    var out = "", chunkStart = this.pos;
    for (;;) {
      if (this.pos >= this.input.length) { this.raise(this.start, "Unterminated template"); }
      var ch = this.input.charCodeAt(this.pos);
      if (ch === 96 || ch === 36 && this.input.charCodeAt(this.pos + 1) === 123) { // '`', '${'
        if (this.pos === this.start && (this.type === types$1.template || this.type === types$1.invalidTemplate)) {
          if (ch === 36) {
            this.pos += 2;
            return this.finishToken(types$1.dollarBraceL)
          } else {
            ++this.pos;
            return this.finishToken(types$1.backQuote)
          }
        }
        out += this.input.slice(chunkStart, this.pos);
        return this.finishToken(types$1.template, out)
      }
      if (ch === 92) { // '\'
        out += this.input.slice(chunkStart, this.pos);
        out += this.readEscapedChar(true);
        chunkStart = this.pos;
      } else if (isNewLine(ch)) {
        out += this.input.slice(chunkStart, this.pos);
        ++this.pos;
        switch (ch) {
        case 13:
          if (this.input.charCodeAt(this.pos) === 10) { ++this.pos; }
        case 10:
          out += "\n";
          break
        default:
          out += String.fromCharCode(ch);
          break
        }
        if (this.options.locations) {
          ++this.curLine;
          this.lineStart = this.pos;
        }
        chunkStart = this.pos;
      } else {
        ++this.pos;
      }
    }
  };

  // Reads a template token to search for the end, without validating any escape sequences
  pp.readInvalidTemplateToken = function() {
    for (; this.pos < this.input.length; this.pos++) {
      switch (this.input[this.pos]) {
      case "\\":
        ++this.pos;
        break

      case "$":
        if (this.input[this.pos + 1] !== "{") { break }
        // fall through
      case "`":
        return this.finishToken(types$1.invalidTemplate, this.input.slice(this.start, this.pos))

      case "\r":
        if (this.input[this.pos + 1] === "\n") { ++this.pos; }
        // fall through
      case "\n": case "\u2028": case "\u2029":
        ++this.curLine;
        this.lineStart = this.pos + 1;
        break
      }
    }
    this.raise(this.start, "Unterminated template");
  };

  // Used to read escaped characters

  pp.readEscapedChar = function(inTemplate) {
    var ch = this.input.charCodeAt(++this.pos);
    ++this.pos;
    switch (ch) {
    case 110: return "\n" // 'n' -> '\n'
    case 114: return "\r" // 'r' -> '\r'
    case 120: return String.fromCharCode(this.readHexChar(2)) // 'x'
    case 117: return codePointToString(this.readCodePoint()) // 'u'
    case 116: return "\t" // 't' -> '\t'
    case 98: return "\b" // 'b' -> '\b'
    case 118: return "\u000b" // 'v' -> '\u000b'
    case 102: return "\f" // 'f' -> '\f'
    case 13: if (this.input.charCodeAt(this.pos) === 10) { ++this.pos; } // '\r\n'
    case 10: // ' \n'
      if (this.options.locations) { this.lineStart = this.pos; ++this.curLine; }
      return ""
    case 56:
    case 57:
      if (this.strict) {
        this.invalidStringToken(
          this.pos - 1,
          "Invalid escape sequence"
        );
      }
      if (inTemplate) {
        var codePos = this.pos - 1;

        this.invalidStringToken(
          codePos,
          "Invalid escape sequence in template string"
        );
      }
    default:
      if (ch >= 48 && ch <= 55) {
        var octalStr = this.input.substr(this.pos - 1, 3).match(/^[0-7]+/)[0];
        var octal = parseInt(octalStr, 8);
        if (octal > 255) {
          octalStr = octalStr.slice(0, -1);
          octal = parseInt(octalStr, 8);
        }
        this.pos += octalStr.length - 1;
        ch = this.input.charCodeAt(this.pos);
        if ((octalStr !== "0" || ch === 56 || ch === 57) && (this.strict || inTemplate)) {
          this.invalidStringToken(
            this.pos - 1 - octalStr.length,
            inTemplate
              ? "Octal literal in template string"
              : "Octal literal in strict mode"
          );
        }
        return String.fromCharCode(octal)
      }
      if (isNewLine(ch)) {
        // Unicode new line characters after \ get removed from output in both
        // template literals and strings
        if (this.options.locations) { this.lineStart = this.pos; ++this.curLine; }
        return ""
      }
      return String.fromCharCode(ch)
    }
  };

  // Used to read character escape sequences ('\x', '\u', '\U').

  pp.readHexChar = function(len) {
    var codePos = this.pos;
    var n = this.readInt(16, len);
    if (n === null) { this.invalidStringToken(codePos, "Bad character escape sequence"); }
    return n
  };

  // Read an identifier, and return it as a string. Sets `this.containsEsc`
  // to whether the word contained a '\u' escape.
  //
  // Incrementally adds only escaped chars, adding other chunks as-is
  // as a micro-optimization.

  pp.readWord1 = function() {
    this.containsEsc = false;
    var word = "", first = true, chunkStart = this.pos;
    var astral = this.options.ecmaVersion >= 6;
    while (this.pos < this.input.length) {
      var ch = this.fullCharCodeAtPos();
      if (isIdentifierChar(ch, astral)) {
        this.pos += ch <= 0xffff ? 1 : 2;
      } else if (ch === 92) { // "\"
        this.containsEsc = true;
        word += this.input.slice(chunkStart, this.pos);
        var escStart = this.pos;
        if (this.input.charCodeAt(++this.pos) !== 117) // "u"
          { this.invalidStringToken(this.pos, "Expecting Unicode escape sequence \\uXXXX"); }
        ++this.pos;
        var esc = this.readCodePoint();
        if (!(first ? isIdentifierStart : isIdentifierChar)(esc, astral))
          { this.invalidStringToken(escStart, "Invalid Unicode escape"); }
        word += codePointToString(esc);
        chunkStart = this.pos;
      } else {
        break
      }
      first = false;
    }
    return word + this.input.slice(chunkStart, this.pos)
  };

  // Read an identifier or keyword token. Will check for reserved
  // words when necessary.

  pp.readWord = function() {
    var word = this.readWord1();
    var type = types$1.name;
    if (this.keywords.test(word)) {
      type = keywords[word];
    }
    return this.finishToken(type, word)
  };

  // Acorn is a tiny, fast JavaScript parser written in JavaScript.
  //
  // Acorn was written by Marijn Haverbeke, Ingvar Stepanyan, and
  // various contributors and released under an MIT license.
  //
  // Git repositories for Acorn are available at
  //
  //     http://marijnhaverbeke.nl/git/acorn
  //     https://github.com/acornjs/acorn.git
  //
  // Please use the [github bug tracker][ghbt] to report issues.
  //
  // [ghbt]: https://github.com/acornjs/acorn/issues


  var version = "8.18.0";

  Parser.acorn = {
    Parser: Parser,
    version: version,
    defaultOptions: defaultOptions,
    Position: Position,
    SourceLocation: SourceLocation,
    getLineInfo: getLineInfo,
    Node: Node,
    TokenType: TokenType,
    tokTypes: types$1,
    keywordTypes: keywords,
    TokContext: TokContext,
    tokContexts: types,
    isIdentifierChar: isIdentifierChar,
    isIdentifierStart: isIdentifierStart,
    Token: Token,
    isNewLine: isNewLine,
    lineBreak: lineBreak,
    lineBreakG: lineBreakG,
    nonASCIIwhitespace: nonASCIIwhitespace
  };

  // The main exported interface (under `self.acorn` when in the
  // browser) is a `parse` function that takes a code string and returns
  // an abstract syntax tree as specified by the [ESTree spec][estree].
  //
  // [estree]: https://github.com/estree/estree

  function parse(input, options) {
    return Parser.parse(input, options)
  }

  // This function tries to parse a single expression at a given
  // offset in a string. Useful for parsing mixed-language formats
  // that embed JavaScript expressions.

  function parseExpressionAt(input, pos, options) {
    return Parser.parseExpressionAt(input, pos, options)
  }

  // Acorn is organized as a tokenizer and a recursive-descent parser.
  // The `tokenizer` export provides an interface to the tokenizer.

  function tokenizer(input, options) {
    return Parser.tokenizer(input, options)
  }

  exports.Node = Node;
  exports.Parser = Parser;
  exports.Position = Position;
  exports.SourceLocation = SourceLocation;
  exports.TokContext = TokContext;
  exports.Token = Token;
  exports.TokenType = TokenType;
  exports.defaultOptions = defaultOptions;
  exports.getLineInfo = getLineInfo;
  exports.isIdentifierChar = isIdentifierChar;
  exports.isIdentifierStart = isIdentifierStart;
  exports.isNewLine = isNewLine;
  exports.keywordTypes = keywords;
  exports.lineBreak = lineBreak;
  exports.lineBreakG = lineBreakG;
  exports.nonASCIIwhitespace = nonASCIIwhitespace;
  exports.parse = parse;
  exports.parseExpressionAt = parseExpressionAt;
  exports.tokContexts = types;
  exports.tokTypes = types$1;
  exports.tokenizer = tokenizer;
  exports.version = version;

}));

return module.exports;})();
function ABBYE1NativeCompatibility(pins,parser){
 pins=Object.freeze({...pins});
 const expected=new Map(),cache=new Map();let parses=0;
 function shape(source){if(typeof source!=='string'||source.length>100000)throw Error('SOURCE_SIZE_OR_TYPE');parses++;const tree=parser.parse('('+source+')',{ecmaVersion:2024});if(tree.body.length!==1||tree.body[0].type!=='ExpressionStatement'||!['FunctionExpression','ArrowFunctionExpression'].includes(tree.body[0].expression.type))throw Error('NOT_ONE_FUNCTION');
  function clean(x){if(Array.isArray(x))return x.map(clean);if(x&&typeof x==='object'){const out={};for(const k of Object.keys(x)){if(['start','end','loc','range'].includes(k)||k==='raw'&&x.type==='Literal')continue;out[k]=clean(x[k]);}return out;}return typeof x==='bigint'?{bigintValue:String(x)}:x;}
  return JSON.stringify(clean(tree.body[0].expression));
 }
 function compareSource(key,source){try{if(typeof pins[key]!=='string')return {accepted:false,status:'NO_REVIEWED_TEMPLATE'};if(!expected.has(key))expected.set(key,shape(pins[key]));return shape(source)===expected.get(key)?{accepted:true,status:source===pins[key]?'EXACT_REVIEWED_BODY':'SAME_REVIEWED_AST_FORMATTING_ONLY'}:{accepted:false,status:'BEHAVIORAL_OR_BINDING_DIFFERENCE'};}catch{return {accepted:false,status:'UNPARSEABLE_OR_UNSUPPORTED_SOURCE'};}}
 function inspect(key,fn){if(typeof fn!=='function')return {accepted:false,status:'MISSING_FUNCTION'};if(!cache.has(key))cache.set(key,new WeakMap());const c=cache.get(key);if(c.has(fn))return {...c.get(fn)};let r;try{r=compareSource(key,Function.prototype.toString.call(fn));}catch{r={accepted:false,status:'UNREADABLE_SOURCE'};}c.set(fn,r);return {...r};}
 function audit(page){const own=(o,k)=>{try{const d=Object.getOwnPropertyDescriptor(o,k);return d&&Object.hasOwn(d,'value')?d.value:undefined;}catch{return undefined;}},E=own(page,'Engine'),H=own(E,'hero'),B=own(E,'battle'),C=own(E,'communication');const slots={attack:[H,'heroAtackOtherRequest'],canAuto:[B,'canAutoFight'],auto:[B,'autoFight'],leave:[B,'leaveBattle'],update:[B,'updateData'],close:[B,'close'],g:[page,'_g'],send:[C,'send'],send2:[C,'send2'],remove:[C,'removeFromTaskQueue'],isAuto:[B,'isAutoFightActive'],getShow:[B,'getShow'],getEnd:[B,'getEndBattle'],getAutoCalled:[B,'getAutoFightWasCallInBattle'],addQueue:[C,'addToTaskQueue'],sendQueue:[C,'sendTaskFromQueue']};const methods={};for(const [k,[o,n]]of Object.entries(slots)){let d;try{d=Object.getOwnPropertyDescriptor(o,n);}catch{}methods[k]=!d||!Object.hasOwn(d,'value')||d.writable!==true?{accepted:false,status:'MISSING_ACCESSOR_OR_NOT_WRITABLE'}:inspect(k,d.value);}
  return {status:Object.values(methods).every(x=>x.accepted)?'REVIEWED_METHOD_SHAPES_NOT_AUTHORITY':'HOLD_NATIVE_METHOD_DIFFERENCE',methods,wt:'VERIFIED_ON_CHOICE_ONLY_OTHERWISE_HOLD',targetCleanup:'DEFERRED_UNTIL_TARGET_NO_DEFAULT_CLEAR',authorityGranted:false,executionPermission:false,nativeMethodCalls:0,storageWrites:0};
 }
 return Object.freeze({matches:(k,f)=>inspect(k,f).accepted,inspect,compareSource,audit,stats:()=>({parses}),shape});
}

'use strict';
function ABBYE1NativePvp({enabled=false,page=null,engine=null,readFrame=null,exactNames=[],pins={},clock=()=>Date.now(),timeoutMs=10000,verifyBody=null,armDeadline=null,logoutRiskPolicy=null,logoutRiskRevoker=null,onCorrelated=null}={}){
 if(!enabled)return Object.freeze({step:()=>({blocksHunting:false,status:'PVP_DISABLED'}),stop:()=>{},manualStart:()=>false,interrupt:()=>{},report:()=>({enabled:false,nativeBinding:'SEALED_DISABLED',livePvpEnabled:false})});
 if(!page||!engine||typeof readFrame!=='function'||!Array.isArray(exactNames)||!exactNames.length||new Set(exactNames).size!==exactNames.length||exactNames.some(n=>typeof n!=='string'||!n||n!==n.trim())||!Number.isSafeInteger(timeoutMs)||timeoutMs<1000)throw Error('INVALID_PVP_BINDING');
 exactNames=Object.freeze(exactNames.slice());pins=Object.freeze({...pins});
 const bodyMatches=(key,fn)=>typeof fn==='function'&&(verifyBody?verifyBody(key,fn)===true:Function.prototype.toString.call(fn)===pins[key]);
 const E=engine,H=E.hero,B=E.battle,C=E.communication,identityKeys=['account','character','world','map'];
 let lastLogoutRiskAdmission=null;
 let phase='IDLE',reason=null,generation=0,tx=null,armedScope=null,installed=false,disposed=false,context=null,clockLast=0,nativeDepth=0;const patches=[],callbacks=new WeakMap();
 const counts={attackAdmissions:0,attackTransports:0,autoAdmissions:0,autoTransports:0,suppressedRepeats:0,suppressedCallbacks:0,canceledQueued:0,foreignRequests:0};

 const id=x=>typeof x==='number'&&Number.isSafeInteger(x)&&x>0?String(x):typeof x==='string'&&/^[1-9]\d*$/.test(x)?x:null;
 const integer=x=>typeof x==='number'&&Number.isSafeInteger(x);
 const same=(a,b)=>!!a&&!!b&&identityKeys.every(k=>typeof a[k]==='string'&&a[k]===b[k]);
 function time(){const n=clock();if(!Number.isSafeInteger(n)||n<=0||n<clockLast)throw Error('CLOCK_INVALID');clockLast=n;return n;}
 let lastNativeReadiness = null;
 let waitingForReadiness = false;
 function observeNativeReadiness() {
  const allInit = E.allInit;
  const tickSuccess = E.tickSuccess;
  const describe = value => typeof value === 'boolean' || value === null
    ? value
    : value === undefined ? 'undefined' : 'non-boolean (' + typeof value + ')';
  lastNativeReadiness = {allInit: describe(allInit), tickSuccess: describe(tickSuccess)};
  return {allInit, tickSuccess};
 }
 function checkArmDeadline(now) {
  const beforeFirstAttack = phase === 'IDLE' || phase === 'WAIT_ATTACK_RECEIPT' && !tx?.attackSent;
  if (beforeFirstAttack && armDeadline !== null && (!Number.isSafeInteger(armDeadline) || now > armDeadline)) {
   observeNativeReadiness();
   throw Error('PVP_ARM_EXPIRED_NO_REQUEST');
  }
 }
 function frame(action=false, allowIdleWait=false, observeOwned=false){const f=readFrame({action,phase}),n=time();checkArmDeadline(n);if(tx&&!observeOwned&&['WAIT_ATTACK_RECEIPT','WAIT_AUTO'].includes(phase)&&n>tx.deadline)throw Error(tx.awaitingBattle?'NATIVE_BATTLE_OPEN_TIMEOUT':'CALLBACK_OR_REQUEST_DEADLINE_EXPIRED');if(!Number.isSafeInteger(f?.observedAt)||f.observedAt>n||n-f.observedAt>1000)throw Error('STALE_FRAME');if(E!==page.Engine||E.hero!==H||E.battle!==B||E.communication!==C||!f.identity||f.identity.account!==id(H.d.account)||f.identity.character!==id(H.d.id)||f.identity.map!==id(E.map.d.id)||typeof f.identity.world!=='string'||f.identity.world!==page.location?.hostname||typeof f.assignment!=='string'||!f.assignment||tx&&f.assignment!==tx.assignment||tx&&!same(f.identity,tx.identity))throw Error('IDENTITY_CHANGED');
  if(armedScope&&(!same(f.identity,armedScope.identity)||f.assignment!==armedScope.assignment))throw Error('ARM_SCOPE_CHANGED');
  const falseKeys=['manualStop','explicitStop','puzzle','dead','deathExcluded','externalController','movement','pendingAttack','afk','locked','nativePending'],trueKeys=['sessionAuthorized','ownerKnown','identityKnown','characterStorageGood','healthPositive','switchIdle'];const risk=logoutRiskPolicy===null?null:logoutRiskPolicy(f,{action,phase});if(logoutRiskPolicy!==null){lastLogoutRiskAdmission=risk;if(risk?.accepted!==true)throw Error('EXPLICIT_LOGOUT_RISK_SCOPE_HOLD');}
  const missing=falseKeys.find(k=>f[k]!==false&&!(observeOwned&&k==='afk'&&f.afk===true)&&!(k==='nativePending'&&risk?.accepted===true&&f.nativePending===null))||trueKeys.find(k=>f[k]!==true)||(f.checkpoint!=='CLEAR'?'checkpoint':null)||(f.queuedSteps!==0?'queuedSteps':null);if(missing)throw Error('SAFETY_HOLD_'+missing+(missing==='nativePending'&&f.nativePendingEvidence?.holdReasons?.length?':'+f.nativePendingEvidence.holdReasons.join(';'):''));
  if(action&&f.preferenceMatches!==true)throw Error('SAVED_STOP_OR_ASSIGNMENT_HOLD');
  if (action) {
   const {allInit, tickSuccess} = observeNativeReadiness();
   const ready = allInit === true && tickSuccess === true && f.nativeReady === true;
   const transient = allowIdleWait && phase === 'IDLE' && !tx && Number.isSafeInteger(armDeadline)
     && allInit === true && tickSuccess === false && f.nativeReady === false;
   if (!ready && !transient) throw Error('NATIVE_READINESS_HOLD');
  }
 if(E.dead!==false)throw Error('DEAD_OR_UNKNOWN');if(!Array.isArray(C.taskQueue)||C.taskQueue.some(k=>!tx||!tx.ops.some(op=>op.command===k&&C.taskCallbacks?.[k]===op.callback)))throw Error('FOREIGN_OR_UNKNOWN_QUEUE');
  if(installed&&(!patches.every(p=>Object.getOwnPropertyDescriptor(p.o,p.k)?.value===p.wrapper)||!['canAuto','remove','isAuto','getShow','getEnd','getAutoCalled','addQueue','sendQueue'].every(k=>Object.getOwnPropertyDescriptor(slots[k][0],slots[k][1])?.value===original[k])))throw Error('NATIVE_PATCH_OWNERSHIP_LOST');if(disposed||tx?.revoked||['HOLD','STOPPED','COMPLETE'].includes(phase))throw Error('REVOKED_DURING_OBSERVATION');return f;
 }
 function pair(rows){if(!rows||typeof rows!=='object'||Array.isArray(rows))return null;const keys=Object.keys(rows);if(keys.length!==2||!keys.includes(tx.identity.character)||!keys.includes(tx.target.id))return null;const result=[];for(const key of keys){const w=rows[key];if(!w||typeof w!=='object'||w.id!==undefined&&id(w.id)!==key||!integer(w.team)||![1,2].includes(w.team)||w.npc===true||w.npc===1)return null;result.push(w);}return result[0].team!==result[1].team?rows:null;}
 function rosterCurrent(){const rows=pair(B.warriorsList);return !!rows&&rows[tx.identity.character]===tx.heroWarrior&&rows[tx.target.id]===tx.targetWarrior;}
 function freshBattle(){return tx?.correlated===true&&rosterCurrent()&&B.show===true&&B.endBattle===false&&B.endBattleForMe===false;}
 function cancelQueue(token=tx){if(!token)return;for(const op of token.ops){if(Array.isArray(C.taskQueue)&&C.taskQueue.includes(op.command)&&C.taskCallbacks?.[op.command]===op.callback){Reflect.apply(original.remove,C,[op.command]);counts.canceledQueued++;}}}
 function clearOwnMark(){if(!tx||H.markOtherObj!==tx.target.obj)return;if(page.Engine!==E||E.hero!==H||id(H.d.id)!==tx.identity.character||id(H.d.account)!==tx.identity.account){reason='MARKER_SCOPE_CHANGED_FENCES_RETAINED';return;}if(!bodyMatches('deleteMark',tx.target.obj.deleteRedMark)){reason='MARKER_CLEANUP_BODY_CHANGED';return;}tx.target.obj.deleteRedMark();}
 function restore(){for(const p of patches.slice().reverse()){if(Object.getOwnPropertyDescriptor(p.o,p.k)?.value===p.wrapper)Object.defineProperty(p.o,p.k,p.descriptor);}installed=false;patches.length=0;}
 function canDetach(){return !tx||H.markOtherObj!==tx.target.obj&&!tx.closeRequestPending&&!tx.ops.some(op=>Array.isArray(C.taskQueue)&&C.taskQueue.includes(op.command)&&C.taskCallbacks?.[op.command]===op.callback);}
 function abort(why){traceBattle(tx,'hold',{detail:why});if(typeof logoutRiskRevoker==='function')try{logoutRiskRevoker(why);}catch{}generation++;if(tx)tx.revoked=true;phase='HOLD';reason=why;context=null;try{cancelQueue();clearOwnMark();if(nativeDepth===0&&canDetach())restore();}catch{reason=why+'_CLEANUP_UNCERTAIN';}return {blocksHunting:!!tx,status:'HOLD',reason};}
 function invoke(fn,self,args){nativeDepth++;try{return Reflect.apply(fn,self,args);}finally{nativeDepth--;if(nativeDepth===0&&tx?.revoked){try{if(canDetach())restore();}catch{reason='DETACH_UNCERTAIN';}}}}
 function priorityCancel(){const r=abort('E1_PRIORITY_BEFORE_PVP_TRANSPORT');try{if(tx&&!tx.attackSent&&tx.initCount===0&&canDetach()){phase='COMPLETE';return {blocksHunting:false,status:'E1_PRIORITY_RETURNED'};}}catch{}return r;}
 function stop(){disposed=true;try{
  const exit='fight&a=exit';
  if(tx?.closeRequestPending&&!tx.closeTransportSent&&tx.closeMap!==tx.identity.map&&
     Array.isArray(C.taskQueue)&&C.taskQueue.includes(exit)&&C.taskCallbacks?.[exit]===null&&C.taskPayload?.[exit]===null){
   Reflect.apply(original.remove,C,[exit]);tx.closeRequestPending=false;
  }
  abort('MANUAL_STOP');if(nativeDepth===0&&canDetach())restore();}catch{reason='STOP_CLEANUP_UNCERTAIN_FENCES_RETAINED';}finally{phase='STOPPED';}return report();}
 function interrupt(why='MANUAL_TAKEOVER'){if(!['COMPLETE','STOPPED','HOLD'].includes(phase))abort(why);}
 const original={};const slots={attack:[H,'heroAtackOtherRequest'],canAuto:[B,'canAutoFight'],auto:[B,'autoFight'],leave:[B,'leaveBattle'],wt:[B,'autoFightWithCheckWT'],update:[B,'updateData'],close:[B,'close'],g:[page,'_g'],send:[C,'send'],send2:[C,'send2'],remove:[C,'removeFromTaskQueue'],isAuto:[B,'isAutoFightActive'],getShow:[B,'getShow'],getEnd:[B,'getEndBattle'],getAutoCalled:[B,'getAutoFightWasCallInBattle'],addQueue:[C,'addToTaskQueue'],sendQueue:[C,'sendTaskFromQueue']};
 function preflight(){for(const [key,[o,k]]of Object.entries(slots)){const d=Object.getOwnPropertyDescriptor(o,k);if(!d||!Object.hasOwn(d,'value')||d.writable!==true||typeof d.value!=='function'||key!=='wt'&&!bodyMatches(key,d.value))throw Error('NATIVE_BODY_OR_DESCRIPTOR_'+key);original[key]=d.value;}if(!Array.isArray(C.taskQueue)||C.taskQueue.length!==0||!C.taskCallbacks||typeof C.taskCallbacks!=='object')throw Error('COMMUNICATION_NOT_IDLE');if(!B.warriorsList||Object.keys(B.warriorsList).length!==0||B.show!==false||typeof B.endBattle!=='boolean'||typeof B.endBattleForMe!=='boolean'||B.endBattle===true&&B.endBattleForMe!==true)throw Error('BATTLE_NOT_FRESH_IDLE');const m=Object.getOwnPropertyDescriptor(H,'markOtherObj');if(!m||!Object.hasOwn(m,'value')||m.writable!==true||m.value!==null&&m.value!==false)throw Error('MARKER_NOT_EMPTY');}
 function patch(o,k,wrapper){const descriptor=Object.getOwnPropertyDescriptor(o,k);patches.push({o,k,descriptor,wrapper});Object.defineProperty(o,k,{...descriptor,value:wrapper});}
 function alive(token){return !disposed&&tx===token&&!token.revoked&&phase!=='HOLD'&&phase!=='STOPPED'&&phase!=='COMPLETE';}
 function traceField(object, key) {
  const descriptor = object == null ? null : Object.getOwnPropertyDescriptor(object,key);
  if(!descriptor)return {type:'absent'};
  if(!Object.hasOwn(descriptor,'value'))return {type:'accessor'};
  const value=descriptor.value;
  return {type:value===null?'null':Array.isArray(value)?'array':typeof value,value};
 }
 function traceScalar(field) {
  const {type,value}=field;
  return type==='boolean'||type==='number'&&Number.isFinite(value)||type==='string'&&['0','1','2'].includes(value)
    ? {type,value} : {type};
 }
 function traceRoster(rows,token) {
  if(!rows || typeof rows!=='object')return null;
  function participant(key){
   const row=traceField(rows,key);
   if(row.type!=='object')return {type:row.type};
   return {type:row.type,team:traceScalar(traceField(row.value,'team')),
     npc:traceScalar(traceField(row.value,'npc')),idMatchesKey:id(traceField(row.value,'id').value)===key};
  }
  return {count:Object.keys(rows).length,hero:participant(token.identity.character),target:participant(token.target.id)};
 }
 function traceNative(token) {
  const hook=patches.find(p=>p.o===B&&p.k==='updateData');
  const rows=traceField(B,'warriorsList').value;
  return {
   sameEngine:page.Engine===E,sameHero:E.hero===H,sameBattle:E.battle===B,sameCommunication:E.communication===C,
   sameCharacter:id(H.d.id)===token.identity.character,sameAccount:id(H.d.account)===token.identity.account,
   sameMap:id(E.map.d.id)===token.identity.map,sameWorld:page.location?.hostname===token.identity.world,
   updateHook:hook?traceField(B,'updateData').value===hook.wrapper?'ours':'replaced':'absent',
   show:traceScalar(traceField(B,'show')),end:traceScalar(traceField(B,'endBattle')),
   personalEnd:traceScalar(traceField(B,'endBattleForMe')),roster:traceRoster(rows,token),
   sameOpeningHero:!!token.opening&&traceField(rows,token.identity.character).value===token.opening.hero,
   sameOpeningTarget:!!token.opening&&traceField(rows,token.target.id).value===token.opening.target
  };
 }
 function traceBattle(token,event,{payload,response,kind,detail}={}) {
  // Reserve space for receipt and terminal events even if native updates arrive in a burst.
  if(!token || (token.battleTrace?.length||0)>=24)return;
  if(event==='update-enter' || event==='update-return'){
   if((token.traceUpdateEvents||0)>=12)return;
   token.traceUpdateEvents=(token.traceUpdateEvents||0)+1;
  }
  try{
   const at=clock();
   const record={event,at:Number.isSafeInteger(at)?at:null,deadline:token.deadline,phase,kind,
     detail:typeof detail==='string'&&/^(?:[A-Z0-9_]{1,100}|send2?)$/.test(detail)?detail:undefined,alive:alive(token),
     sent:token.attackSent===true,initializations:token.initCount,openingSeen:!!token.opening,native:traceNative(token)};
   if(event==='receipt' || event==='update-enter'){
    const fight=traceField(response,'f');
    const packet=event==='receipt'?fight.value:payload;
    record.packet={
     responseType:response===null?'null':Array.isArray(response)?'array':typeof response,
     fightType:fight.type,alertType:traceField(response,'alert').type,
     init:traceScalar(traceField(packet,'init')),end:traceScalar(traceField(packet,'endBattle')),
     close:traceScalar(traceField(packet,'close')),roster:traceRoster(traceField(packet,'w').value,token),
     payloadIsResponseFight:event==='update-enter'&&payload!==undefined&&fight.value===payload,
     sameOpeningResponse:!!token.opening&&response===token.opening.response,
     sameOpeningPayload:!!token.opening&&packet===token.opening.payload
    };
   }
   (token.battleTrace??=[]).push(record);
  }catch{
   (token.battleTrace??=[]).push({event,observation:'unavailable'});
  }
 }
 function lifecycleTrace(){
  if(!tx)return null;
  let current;
  try{current=traceNative(tx);}catch{current={observation:'unavailable'};}
  return {events:JSON.parse(JSON.stringify(tx.battleTrace||[])),current};
 }

 function correlateAttackReceipt(op, token, response) {
  const opening = token.opening;
  return !!opening && op.sent && response === opening.response && response.f === opening.payload
    && correlateBattleOpening(token);
 }
 function correlateBattleOpening(token) {
  const opening = token.opening;
  if (!opening || !token.attackSent || token.initCount !== 1 ||
      E !== page.Engine || E.hero !== H || E.battle !== B || E.communication !== C ||
      id(H.d.account) !== token.identity.account || id(H.d.id) !== token.identity.character ||
      id(E.map.d.id) !== token.identity.map || page.location?.hostname !== token.identity.world ||
      time() > token.deadline || B.show !== true ||
      B.getShow !== original.getShow || B.getEndBattle !== original.getEnd ||
      B.getShow() !== true || B.getEndBattle() !== B.endBattle ||
      (B.endBattle !== false && !(B.endBattle === true && opening.finished)) ||
      typeof B.endBattleForMe !== 'boolean') return false;
  const rows = pair(B.warriorsList);
  if (!pair(opening.payload.w) || !rows || rows[token.identity.character] !== opening.hero ||
      rows[token.target.id] !== opening.target) return false;
  token.heroWarrior = opening.hero;
  token.targetWarrior = opening.target;
  token.finishObserved = opening.finished;
  token.correlated = true;
  token.recoveryCheckpointSaved=onCorrelated===null;
  if(onCorrelated!==null)try{token.recoveryCheckpointSaved=onCorrelated(token.identity,token.target.id)===true;}catch{}
  return true;
 }
 function enterOwnedBattle(token) {
  token.awaitingBattle=false;
  phase=token.finishObserved||B.endBattleForMe===true?'WAIT_CLOSE':'OWNED_BATTLE';
  token.deadline=time()+timeoutMs;
 }
 function callbackFor(op,cb,token){const callback=function(response){
  if(op.responded){counts.suppressedCallbacks++;return;}
  op.responded=true;op.pending=false;
  traceBattle(token,'receipt',{response,kind:op.kind});
  if(!alive(token)){counts.suppressedCallbacks++;return;}
  try{
   if(op.kind==='attack' && response?.alert===undefined && !correlateAttackReceipt(op,token,response)){
    // A plain acknowledgment can precede a separate native opening update.
    const emptyReceipt=response && typeof response==='object' && !Array.isArray(response) && response.f==null;
    if(!emptyReceipt || !op.sent || !token.attackSent || token.initCount!==0 ||
       B.show!==false || B.getShow!==original.getShow || B.getShow()!==false ||
       !B.warriorsList || Object.keys(B.warriorsList).length!==0){
     return abort('ATTACK_RECEIPT_NOT_CORRELATED');
    }
    frame();
    token.awaitingBattle=true;
    Reflect.apply(cb,this,[response]);
    return;
   }
   // Observe the owned battle even while AFK; offensive transport still uses the strict gate.
   frame(false,false,token.correlated);
   if(response?.alert!==undefined){
    if(op.kind==='attack'&&H.markOtherObj===token.target.obj&&bodyMatches('deleteMark',token.target.obj.deleteRedMark))Reflect.apply(cb,this,[response]);
    return abort('NATIVE_ALERT_NO_RETRY');
   }
   if(op.kind==='attack')enterOwnedBattle(token);
   // Native attack callback only does alert marker cleanup; no alert means no marker dereference.
   Reflect.apply(cb,this,[response]);
  }catch(e){abort('CALLBACK_'+e.message);}
 };callbacks.set(callback,op);return callback;}
 function deferUnsentAutoForReadiness(error){
  if(error.message!=='NATIVE_READINESS_HOLD'||!alive(tx)||!tx.autoArmed||
     tx.ops.some(o=>o.kind==='auto'&&o.sent)||!freshBattle()||!cleanupIdentityCurrent()||
     E.allInit!==true||E.tickSuccess!==false)return false;
  try{cancelQueue();}catch{return false;}
  tx.autoEntered=true;tx.autoSkipped=true;phase='ACTIVE';
  return true;
 }
 function transport(key,self,args){const [command,cb]=args,op=typeof cb==='function'?callbacks.get(cb):null;if(!op){if(command==='fight&a=exit'&&tx?.closeRequestPending){if(tx.closeTransportSent){counts.suppressedRepeats++;return false;}if(!cleanupIdentityCurrent()||id(E.map.d.id)!==tx.closeMap||B.show!==true||B.endBattle!==true||!rosterCurrent()||(tx.closeMap!==tx.identity.map&&!defeatMapCloseAllowed())){if(Array.isArray(C.taskQueue)&&C.taskQueue.includes(command)&&C.taskCallbacks?.[command]===null&&C.taskPayload?.[command]===null)Reflect.apply(original.remove,C,[command]);tx.closeRequestPending=false;return abort('STALE_FINISHED_EXIT_NO_SEND');}tx.closeTransportSent=true;}if(context&&context.token===tx)return abort('UNTAGGED_NATIVE_TRANSPORT');return invoke(original[key],self,args);}if(op.sent){counts.suppressedRepeats++;return false;}try{if(!alive(op.token))throw Error('REVOKED_REQUEST');frame(true);if(command!==op.command)throw Error('REQUEST_CHANGED');if(op.kind==='auto'&&(!freshBattle()||!listedTargetSafe(frame(true),tx.target.obj)))throw Error('AUTO_BATTLE_OR_LISTED_TARGET_CHANGED');if(op.kind==='attack'){const f=frame(true),live=eligible(f);if(f.e1Due===true||f.e1Visible===true)return priorityCancel();if(live!==tx.target.obj||id(live.d.id)!==tx.target.id||live.d.nick!==tx.target.name||H.markOtherObj!==live||f.e1Due!==false||f.e1Visible!==false||f.huntingIdle!==true||f.combat!==false)throw Error('TARGET_OR_E1_PRIORITY_CHANGED');}if(op.kind==='attack'&&tx.initCount!==0)throw Error('BATTLE_PRECEDED_ATTACK_SEND');if(!alive(op.token))throw Error('REVOKED_BEFORE_SEND');op.sent=true;op.pending=true;if(op.kind==='attack'){tx.attackSent=true;counts.attackTransports++;}else counts.autoTransports++;traceBattle(tx,'transport',{kind:op.kind,detail:key});return invoke(original[key],self,args);}catch(e){return op.kind==='auto'&&deferUnsentAutoForReadiness(e)?false:abort('TRANSPORT_'+e.message);}}
 function install(){const token=tx;
  patch(H,'heroAtackOtherRequest',function(){if(context?.kind!=='attack'||context.token!==token||!alive(token)||token.helperEntered){counts.suppressedRepeats++;return false;}token.helperEntered=true;try{frame(true);return invoke(original.attack,this,arguments);}catch(e){return abort('HELPER_'+e.message);}});
  patch(page,'_g',function(command,cb,payload){const known=typeof cb==='function'?callbacks.get(cb):null;if(known){if(!alive(known.token)){cancelQueue(known.token);return false;}return invoke(original.g,this,arguments);}
   if(!context){if(alive(token)&&/^(fight(?:&|$)|move(?:&|$))/.test(String(command))){counts.foreignRequests++;abort('FOREIGN_ACTION_DURING_PVP');}return Reflect.apply(original.g,this,arguments);}
   try{if(!alive(token)||context.token!==token)throw Error('STALE_REQUEST_CONTEXT');const kind=context.kind,expected=kind==='attack'?'fight&a=attack&id='+token.target.id:kind==='auto'?(context.wt?'fight&a=auto':'fight&a=f&enabled=1'):null;if(command!==expected||typeof cb!=='function'||payload!==undefined||token.ops.some(o=>o.kind===kind))throw Error('UNEXPECTED_OR_DUPLICATE_NATIVE_REQUEST');const op={kind,command,token,sent:false,pending:false,responded:false};op.callback=callbackFor(op,cb,token);token.ops.push(op);if(kind==='attack')counts.attackAdmissions++;else counts.autoAdmissions++;return invoke(original.g,this,[command,op.callback]);}catch(e){return abort('DISPATCH_'+e.message);}});
  patch(C,'send',function(){return transport('send',this,Array.from(arguments));});patch(C,'send2',function(){return transport('send2',this,Array.from(arguments));});
  patch(B,'autoFight',function(){if(!alive(token)||!token.autoArmed||token.autoEntered){counts.suppressedRepeats++;return false;}try{frame(true);if(!freshBattle()||!listedTargetSafe(frame(true),token.target.obj))throw Error('WRONG_ENCOUNTER_OR_LISTED_TARGET');const w=B.warriorsList[token.identity.character];if(!integer(w.fast)||w.fast<0)throw Error('AUTO_STATE_UNKNOWN');if(w.fast>0){phase='ACTIVE';return false;}const wt=arguments[0]===true;if(arguments.length&&arguments[0]!==false&&!wt)throw Error('INVALID_AUTO_CALL');if(wt&&!(context?.kind==='wt-confirmed'&&context.token===token&&token.wtDecision===true))throw Error('WT_CONFIRMATION_REQUIRED');if(!wt&&token.wtRequested){counts.suppressedCallbacks++;return false;}token.autoEntered=true;const previous=context;context={kind:'auto',token,wt};try{return invoke(original.auto,B,wt?[true]:[]);}finally{context=previous;}}catch(e){return deferUnsentAutoForReadiness(e)?false:abort('AUTO_'+e.message);}});
  patch(B,'autoFightWithCheckWT',function(){
   if(!alive(token)||!token.autoArmed||token.autoEntered||token.wtRequested){counts.suppressedCallbacks++;return false;}
   try{frame(true);if(!freshBattle())throw Error('WT_BATTLE_CHANGED');if(!bodyMatches('wt',original.wt)||!bodyMatches('checkWT',B.checkWT))throw Error('WT_SOURCE_UNVERIFIED');
    const d=Object.getOwnPropertyDescriptor(page,'mAlert');if(!d||!Object.hasOwn(d,'value')||d.writable!==true||!bodyMatches('mAlert',d.value))throw Error('WT_DIALOG_SOURCE_UNVERIFIED');
    token.checkWT=B.checkWT;token.wtRequested=true;token.deadline=time()+timeoutMs;const nativeAlert=d.value;
    patch(page,'mAlert',function(text,options){if(context?.kind!=='wt-open'||context.token!==token)return invoke(nativeAlert,this,arguments);
     if(token.wtDialogCaptured||!Array.isArray(options)||options.length!==2||!options.every(o=>o&&typeof o==='object'&&Object.values(Object.getOwnPropertyDescriptors(o)).every(d=>Object.hasOwn(d,'value')))||!bodyMatches('wtYes',options[0].callback)||!bodyMatches('wtNo',options[1].callback))return abort('WT_CONFIRMATION_SHAPE_UNVERIFIED');
     token.wtDialogCaptured=true;const guarded=options.map((o,index)=>({...o,callback:function(){
      if(!alive(token)||token.wtDecision!==undefined){counts.suppressedCallbacks++;return true;}
      try{frame(true);if(!freshBattle()||B.checkWT!==token.checkWT||!bodyMatches('checkWT',B.checkWT))throw Error('WT_CONFIRMATION_CHANGED');
       if(index===1){token.wtDecision=false;invoke(o.callback,this,Array.from(arguments));abort('WT_DECLINED_NO_FALLBACK');return true;}
       token.wtDecision=true;const previous=context;context={kind:'wt-confirmed',token};try{return invoke(o.callback,this,Array.from(arguments));}finally{context=previous;}
      }catch(e){if(!deferUnsentAutoForReadiness(e))abort(e.message);return true;}
     }}));return invoke(nativeAlert,this,[text,guarded,...Array.prototype.slice.call(arguments,2)]);
    });
    const previous=context;context={kind:'wt-open',token};try{invoke(original.wt,this,[]);}finally{context=previous;}
    if(alive(token)&&!token.wtDialogCaptured)return abort('WT_CONFIRMATION_NOT_OBSERVED');return false;
   }catch(e){return deferUnsentAutoForReadiness(e)?false:abort(e.message);}
  });
  let closingUpdate=null;
  patch(B,'updateData',function(payload,response){
   traceBattle(token,'update-enter',{payload,response});
   const active = alive(token);
   const opening = active && phase === 'WAIT_ATTACK_RECEIPT' && token.attackSent &&
     B.show === false && B.warriorsList && Object.keys(B.warriorsList).length === 0;
   if(active && payload?.init){
    token.initCount++;
    if(token.initCount!==1||!token.attackSent)abort('UNSOLICITED_OR_REPLACED_BATTLE');
   }
   const previousClosingUpdate=closingUpdate;
   closingUpdate=payload?.endBattle&&payload.close&&!payload.init?payload:null;
   let result;
   try{result=invoke(original.update,this,arguments);}
   finally{closingUpdate=previousClosingUpdate;}
   if(token.nativeCombinedClose){
    traceBattle(token,'update-return');
    return result;
   }
   if(alive(token) && opening && B.show===true){
    if(!payload?.init)token.initCount++;
    const rows=pair(B.warriorsList);
    if(token.initCount!==1)abort('UNSOLICITED_OR_REPLACED_BATTLE');
    else if(rows && pair(payload?.w) && (token.awaitingBattle || response?.f===payload)){
     token.opening={payload,response,hero:rows[token.identity.character],target:rows[token.target.id],
       finished:!!payload.endBattle && B.endBattle===true};
    }
    if(alive(token)&&token.awaitingBattle){
     if(time()>token.deadline)abort('NATIVE_BATTLE_OPEN_TIMEOUT');
     else if(!correlateBattleOpening(token))abort('LATE_NATIVE_BATTLE_NOT_CORRELATED');
     else try{
      // Record a verified defeat for cleanup before offensive checks can refuse it.
      frame(false,false,token.correlated);
      enterOwnedBattle(token);
     }catch(e){abort('LATE_BATTLE_'+e.message);}
    }
   }
   if(alive(token)&&payload?.endBattle){
    if(token.correlated && rosterCurrent()){
     token.finishObserved=true;
     if(B.endBattle===true&&cleanupIdentityCurrent()&&nativeDefeat())token.defeatObserved=true;
    }
    else if(token.opening?.payload!==payload || !token.opening.finished)abort('FINISH_WITHOUT_OWNED_EPOCH');
   }
   if(alive(token)&&token.correlated&&!rosterCurrent())abort('ROSTER_EPOCH_CHANGED');
   traceBattle(token,'update-return');
   return result;
  });
  patch(B,'close',function(payload){
   traceBattle(token,'native-close');
   const combined=alive(token)&&closingUpdate!==null&&payload===closingUpdate&&
     token.correlated&&rosterCurrent()&&E===page.Engine&&E.hero===H&&E.battle===B&&E.communication===C&&
     id(H.d.account)===token.identity.account&&id(H.d.id)===token.identity.character&&
     (id(E.map.d.id)===token.identity.map||retainDefeatCleanup())&&page.location?.hostname===token.identity.world&&
     B.show===true&&B.endBattle===true&&B.getEndBattle===original.getEnd&&B.getEndBattle()===true;
   if(alive(token)){
    if(combined)token.finishObserved=true;
    if(!token.correlated||!token.finishObserved||!rosterCurrent())abort('CLOSE_WITHOUT_CONFIRMED_FINISH');
    else token.closeObserved=true;
   }
   const result=invoke(original.close,this,arguments);
   if(combined&&alive(token)){
    if(B.show===false&&B.getShow===original.getShow&&B.getShow()===false&&Object.keys(B.warriorsList).length===0){
     token.nativeCombinedClose=true;
     phase='WAIT_CLOSE';
    }else abort('NATIVE_COMBINED_CLOSE_UNVERIFIED');
   }
   return result;
  });
  installed=true;
  traceBattle(token,'hooks-installed');
 }
 function listedTargetSafe(f,p){const d=p?.d;return !!d&&E.map.d.pvp===2&&id(d.id)!==null&&id(d.id)!==id(H.d.id)&&exactNames.includes(d.nick)&&(!tx||id(d.id)===tx.target.id&&d.nick===tx.target.name);}
 function eligible(f){if(E.map.d.pvp!==2)return null;const rows=E.others?.getDrawableList?.();if(!Array.isArray(rows))return null;return rows.find(p=>{if(p?.constructor?.name!=='Other'||p?.isPlayer!==true||!p.d)return false;const d=p.d;return id(d.id)!==id(H.d.id)&&id(d.id)!==null&&exactNames.includes(d.nick)&&integer(d.x)&&integer(d.y)&&integer(H.d.x)&&integer(H.d.y)&&Math.abs(d.x-H.d.x)<=2&&Math.abs(d.y-H.d.y)<=2&&bodyMatches('deleteMark',p.deleteRedMark);});}
 function cleanupIdentityCurrent(){
  return E===page.Engine&&E.hero===H&&E.battle===B&&E.communication===C&&
   id(H.d.account)===tx.identity.account&&id(H.d.id)===tx.identity.character&&
   page.location?.hostname===tx.identity.world;
 }
 function nativeDefeat(){
  const hp=H.d.warrior_stats?.hp??H.d.hp;
  return E.dead===true||hp===0||hp==='0';
 }
 function retainDefeatCleanup(){
  if(disposed||!tx?.correlated||!cleanupIdentityCurrent()||E.changePlayer?.id!==null)return false;
  if(nativeDefeat())tx.defeatObserved=true;
  return tx.defeatObserved===true;
 }
 function defeatMapCloseAllowed(){
  try{
   return !disposed&&tx.correlated&&tx.initCount===1&&tx.finishObserved&&(tx.defeatObserved||nativeDefeat())&&
    B.show===true&&B.endBattle===true&&B.endBattleForMe===true&&rosterCurrent()&&
    B.getEndBattle===original.getEnd&&B.getEndBattle()===true&&
    E.changePlayer?.id===null&&readFrame({action:true,phase}).switchIdle===true;
  }catch{return false;}
 }
 function ensureDefeatExitFence(){
  // A prior abort may have restored the native methods. Restore only the exit transport fence.
  if(C.sendTaskFromQueue!==original.sendQueue||C.removeFromTaskQueue!==original.remove)return false;
  for(const key of ['g','send','send2']){
   const [object,name]=slots[key], own=patches.find(p=>p.o===object&&p.k===name);
   const descriptor=Object.getOwnPropertyDescriptor(object,name);
   if(!descriptor||descriptor.value!==(own?own.wrapper:original[key])||
      (key!=='g'&&!own&&descriptor.writable!==true))return false;
  }
  for(const key of ['send','send2']){
   const [object,name]=slots[key];
   if(!patches.some(p=>p.o===object&&p.k===name)){
    patch(object,name,function(){return transport(key,this,Array.from(arguments));});
   }
  }
  installed=true;
  return true;
 }
 function closeCompletedBattle(){
  if(!tx?.correlated)return {handled:false,status:'NO_CORRELATED_PVP_BATTLE'};
  try{
   const map=id(E.map.d.id),crossMap=map!==tx.identity.map;
   if(!cleanupIdentityCurrent()||map===null||E.changePlayer?.id!==null)
    return {handled:true,status:'CLOSE_IDENTITY_HOLD'};
   const observedClose=tx.closeObserved||tx.nativeCombinedClose||tx.closeTransportSent;
   const closedAfterDefeat=crossMap&&retainDefeatCleanup()&&observedClose&&B.show===false;
   if(!closedAfterDefeat&&(tx.closeAttempted?map!==tx.closeMap:crossMap&&!defeatMapCloseAllowed()))
    return {handled:true,status:retainDefeatCleanup()?'WAIT_VERIFIED_DEFEAT_CLOSE':'CLOSE_IDENTITY_HOLD'};
   if(tx.closeAttempted||tx.nativeCombinedClose||tx.finishObserved&&tx.closeObserved){
    if(tx.ops.some(o=>o.pending&&!o.responded))return {handled:true,status:'WAIT_OUTSTANDING_NATIVE_CALLBACK'};
    if(tx.closedByCleanup)return {handled:true,status:'CLOSED_ONCE'};
    if(B.show===false&&bodyMatches('getShow',B.getShow)&&B.getShow()===false&&Object.keys(B.warriorsList).length===0){tx.closeObserved=true;tx.closeRequestPending=false;clearOwnMark();if(!canDetach())throw Error('CLOSE_CLEANUP_UNCERTAIN');restore();tx.closedByCleanup=true;phase='COMPLETE';reason='NATIVE_FINISHED_WINDOW_CLOSE_CONFIRMED';return {handled:true,status:'CLOSED_ONCE'};}
    return {handled:true,status:'WAIT_NATIVE_CLOSE_ACK'};
   }
   if(disposed)return {handled:true,status:'PVP_CLEANUP_AUTHORITY_REVOKED'};
   if(E.allInit!==true||E.tickSuccess!==true||B.show!==true||B.endBattle!==true||!bodyMatches('getShow',B.getShow)||!bodyMatches('getEnd',B.getEndBattle)||B.getShow()!==true||B.getEndBattle()!==true||!rosterCurrent())return {handled:true,status:'WAIT_VERIFIED_GLOBAL_FINISH'};
   if(tx.ops.some(o=>o.pending&&!o.responded))return {handled:true,status:'WAIT_OUTSTANDING_NATIVE_CALLBACK'};
   const close=Object.getOwnPropertyDescriptor(B,'close'),owned=patches.find(p=>p.o===B&&p.k==='close'),leave=Object.getOwnPropertyDescriptor(B,'leaveBattle');
   if(!close||!Object.hasOwn(close,'value')||!(owned&&close.value===owned.wrapper&&bodyMatches('close',original.close)||bodyMatches('close',close.value)))return {handled:true,status:'CLOSE_METHOD_UNREVIEWED'};
   if(!leave||!Object.hasOwn(leave,'value')||!bodyMatches('leave',leave.value))return {handled:true,status:'NATIVE_LEAVE_METHOD_UNREVIEWED'};
   if(!Array.isArray(C.taskQueue)||C.taskQueue.length!==0)return {handled:true,status:'WAIT_NATIVE_QUEUE_IDLE'};
   if(crossMap&&!ensureDefeatExitFence())return {handled:true,status:'CLOSE_TRANSPORT_FENCE_HOLD'};
   tx.closeMap=map;
   tx.closeRequestPending=true;tx.closeAttempted=true;tx.finishObserved=true;tx.revoked=true;generation++;phase='WAIT_CLOSE';
   if(typeof logoutRiskRevoker==='function')logoutRiskRevoker('VERIFIED_BATTLE_FINISHED');
   cancelQueue();Reflect.apply(leave.value,B,[]);return {handled:true,status:'EXIT_REQUESTED_ONCE',crossMap};
  }catch(e){abort('FINISHED_CLOSE_'+e.message);return {handled:true,status:'CLOSE_FAILED_NO_RETRY'};}
 }

 function step(){if(tx?.closedByCleanup&&phase==='COMPLETE')return {blocksHunting:false,status:phase};if(tx?.closeAttempted||tx?.nativeCombinedClose)return {blocksHunting:true,status:phase,reason};if(disposed||['STOPPED','HOLD'].includes(phase))return {blocksHunting:!!tx,status:phase,reason};if(phase==='COMPLETE')return {blocksHunting:false,status:phase};if(retainDefeatCleanup())return {blocksHunting:true,status:'DEFEAT_CLEANUP'};try{
   const owned=tx?.correlated===true;
   const f=frame(phase==='IDLE',true,owned);
   if(owned){
    const readiness=observeNativeReadiness();
    const wait=status=>{tx.observationStatus=status;return {blocksHunting:true,status};};
    if(!tx.finishObserved&&B.show===false){
     tx.observationGap=true;
     return wait('REVIEW_MISSING_OWNED_FINISH');
    }
    if(tx.observationGap&&!tx.finishObserved)return wait('REVIEW_MISSING_OWNED_FINISH');
    if(!tx.recoveryCheckpointSaved)return wait('REVIEW_RECOVERY_CHECKPOINT_WRITE');
    if(readiness.allInit!==true||readiness.tickSuccess!==true||f.nativeReady!==true)return wait('WAIT_OWNED_NATIVE_READINESS');
    if(f.afk===true)return wait('WAIT_OWNED_AFK');
    if(tx.autoSkipped&&!tx.finishObserved)return wait('REVIEW_AUTO_NOT_SENT');
    if(phase==='WAIT_AUTO'&&time()>tx.deadline&&!tx.finishObserved)return wait('REVIEW_AUTO_ACK_PENDING');
    tx.observationStatus=null;
   }
   if(phase==='IDLE'){
    const readinessWait = waitingForReadiness || f.nativeReady === false;
    if(f.e1Due!==false||f.e1Visible!==false||f.huntingIdle!==true||f.combat!==false){
     return readinessWait ? abort('E1_PRIORITY_OR_NOT_IDLE') : {blocksHunting:false,status:'E1_PRIORITY_OR_NOT_IDLE'};
    }
    const p=eligible(f);
    if(!p) return readinessWait ? abort('NO_ELIGIBLE_EXACT_NEARBY_PLAYER') : {blocksHunting:false,status:'NO_ELIGIBLE_EXACT_NEARBY_PLAYER'};
    preflight();
    if(f.nativeReady===false){
     waitingForReadiness=true;
     return {blocksHunting:false,status:'WAIT_NATIVE_READINESS'};
    }
    waitingForReadiness=false;
    tx={generation:++generation,identity:{...f.identity},assignment:f.assignment,target:{id:id(p.d.id),name:p.d.nick,obj:p},ops:[],initCount:0,correlated:false,revoked:false,deadline:time()+timeoutMs};install();
    const fresh=frame(true),again=eligible(fresh);if(again!==p||fresh.e1Due!==false||fresh.e1Visible!==false||fresh.huntingIdle!==true||fresh.combat!==false)throw Error('FINAL_TARGET_OR_PRIORITY_CHANGED');phase='WAIT_ATTACK_RECEIPT';H.markOtherObj=p;context={kind:'attack',token:tx};try{H.heroAtackOtherRequest();}finally{context=null;}if(!tx.ops.some(o=>o.kind==='attack'))throw Error('NO_TAGGED_NATIVE_REQUEST');return {blocksHunting:true,status:phase};
   }
   if(phase==='WAIT_ATTACK_RECEIPT'&&!tx.attackSent&&(f.e1Due===true||f.e1Visible===true))return priorityCancel();
   if(!owned&&time()>tx.deadline&&['WAIT_ATTACK_RECEIPT','WAIT_AUTO'].includes(phase))return abort('TIMEOUT_NO_RETRY');
   if(tx?.correlated&&tx.finishObserved&&phase==='OWNED_BATTLE')phase='WAIT_CLOSE';
   if(phase==='OWNED_BATTLE'){
    frame(true);if(!freshBattle())return abort('OWNED_BATTLE_LOST');const w=B.warriorsList[tx.identity.character];if(!integer(w.fast)||w.fast<0)return abort('AUTO_STATE_UNKNOWN');if(w.fast>0){phase='ACTIVE';return{blocksHunting:true,status:phase};}tx.autoArmed=true;phase='WAIT_AUTO';tx.deadline=time()+timeoutMs;invoke(original.canAuto,B,[]);
   }
   if(phase==='WAIT_AUTO'||phase==='ACTIVE'){
    if(tx.finishObserved){phase='WAIT_CLOSE';}
    else if(!freshBattle())return abort('ENCOUNTER_DISAPPEARED');else if(integer(B.warriorsList[tx.identity.character].fast)&&B.warriorsList[tx.identity.character].fast>0)phase='ACTIVE';
   }
   if(phase==='WAIT_CLOSE'&&tx.closeObserved&&B.show===false&&Object.keys(B.warriorsList).length===0&&f.combat===false&&f.resumeEligible===true){frame(true);clearOwnMark();if(!canDetach())return abort('COMPLETION_CLEANUP_UNCERTAIN_FENCES_RETAINED');phase='COMPLETE';restore();if(typeof logoutRiskRevoker==='function')logoutRiskRevoker('ENCOUNTER_COMPLETE');return{blocksHunting:false,status:phase};}
   return {blocksHunting:true,status:phase};
  }catch(e){return abort(e.message);}}
 function probe(){
  try {
   if(phase!=='IDLE'||disposed)return {ready:false,reason:'NOT_IDLE_NO_PERMISSION'};
   const f=frame(true,true);
   if(f.e1Due!==false||f.e1Visible!==false||f.combat!==false||f.huntingIdle!==true)return {ready:false,reason:'E1_PRIORITY_OR_NOT_IDLE'};
   preflight();
   if(!eligible(f))return {ready:false,reason:'NO_ELIGIBLE_EXACT_NEARBY_PLAYER'};
   armedScope={identity:{...f.identity},assignment:f.assignment};
   const fresh=frame(true,true);
   waitingForReadiness=fresh.nativeReady===false;
   return {ready:true,waitingForReadiness,reason:null,executionPermission:false};
  }catch(e){return {ready:false,reason:e.message,executionPermission:false};}
 }
 function manualStart(){if(tx&&tx.ops.some(op=>op.sent&&!op.responded))return false;if(tx&&!['STOPPED','COMPLETE','HOLD'].includes(phase))return false;try{cancelQueue();clearOwnMark();if(!canDetach())return false;restore();tx=null;armedScope=null;disposed=false;phase='IDLE';reason=null;frame(true);return true;}catch(e){abort(e.message);return false;}}
 function report(){return{enabled:true,nativeBinding:'REVIEWED_NATIVE_BOUNDARY',targetPolicy:'EXACT_NAME_OVERRIDES_SOCIAL_FILTERS',phase,reason,generation,effectsInstalled:installed,counts:{...counts},encounter:tx?{correlated:tx.correlated,observationStatus:tx.observationStatus??null,recoveryCheckpointSaved:tx.recoveryCheckpointSaved??null,initializations:tx.initCount,finishObserved:!!tx.finishObserved,defeatCrossMap:!!tx.defeatObserved&&id(E.map?.d?.id)!==null&&id(E.map?.d?.id)!==tx.identity.map,closeObserved:!!tx.closeObserved,nativeCombinedClose:!!tx.nativeCombinedClose,closeAttempted:!!tx.closeAttempted,closedByCleanup:!!tx.closedByCleanup,inFlightUncancelable:tx.ops.some(o=>o.pending&&!o.responded)||!!tx.closeRequestPending&&!!tx.closeTransportSent,revoked:tx.revoked}:null,wt:tx?.wtRequested?(tx.wtDecision===true?'NATIVE_CONFIRMED':tx.wtDecision===false?'DECLINED':tx.wtDialogCaptured?'AWAITING_NATIVE_CONFIRMATION':'HOLD'):'NOT_REQUESTED',logoutRiskAdmission:lastLogoutRiskAdmission,nativeReadiness:lastNativeReadiness,waitingForReadiness:phase==='IDLE'&&waitingForReadiness,liveReadiness:'UNVERIFIED_NO_BROWSER_TESTS'};}
 return Object.freeze({step,stop,interrupt,manualStart,report,probe,closeCompletedBattle,retainDefeatCleanup,lifecycleTrace});
}

'use strict';
function ABBYE1NativePendingEvidence(engine){
 let descriptorReads=0;
 function read(key){if(engine===null||typeof engine!=='object')return {kind:'ENGINE_UNAVAILABLE_OR_INVALID'};try{let owner=engine;for(let depth=0;owner&&depth<8;depth++,owner=Object.getPrototypeOf(owner)){descriptorReads++;const d=Object.getOwnPropertyDescriptor(owner,key);if(d)return Object.hasOwn(d,'value')?{kind:depth===0?'OWN_DATA':'INHERITED_DATA',owner,value:d.value}:{kind:'ACCESSOR_NOT_INVOKED',owner};}return{kind:owner?'PROTOTYPE_DEPTH_LIMIT':'ABSENT'};}catch{return{kind:'UNREADABLE'};}}
 function classify(x){if(!['OWN_DATA','INHERITED_DATA'].includes(x.kind))return{state:'UNKNOWN',shape:x.kind,type:'UNOBSERVED',descriptor:x.kind};const v=x.value,type=typeof v;let state='UNKNOWN',shape;
  if(v===false){state='CLEAR';shape='BOOLEAN_FALSE';}else if(v===true){state='BLOCKED';shape='BOOLEAN_TRUE';}else if(v===null)shape='EXPLICIT_NULL';else if(type==='undefined')shape='EXPLICIT_UNDEFINED';else if(type==='object'){state='BLOCKED';shape='OBJECT_PRESENT_ACTIVE_OR_UNRESOLVED';}else if(type==='number')shape=!Number.isFinite(v)?'NUMBER_NONFINITE':v===0?'NUMBER_ZERO':'NUMBER_NONZERO';else if(type==='string')shape=v.length===0?'STRING_EMPTY':'STRING_CONTENT_WITHHELD';else shape=type.toUpperCase()+'_UNVERIFIED';
  return{state,shape,type,descriptor:x.kind,...(type==='boolean'?{value:v}:v===null?{value:null}:type==='number'&&v===0?{value:0}:{})};
 }
 const first={trade:read('trade'),logOff:read('logOff')},second={trade:read('trade'),logOff:read('logOff')},fields={};let coherent=true,blocked=false;
 for(const key of ['trade','logOff']){const a=first[key],b=second[key],ca=classify(a),cb=classify(b),stable=a.kind===b.kind&&a.owner===b.owner&&Object.is(a.value,b.value);coherent=coherent&&stable;blocked=blocked||ca.state==='BLOCKED'||cb.state==='BLOCKED';fields[key]={source:'Engine.'+key,...cb,state:stable?cb.state:'UNKNOWN',stable,...(!stable?{latestObservedState:cb.state,earlier:{state:ca.state,shape:ca.shape,type:ca.type}}:{})};}
 const nativePending=blocked?true:coherent&&Object.values(fields).every(f=>f.state==='CLEAR')?false:null;
 return{nativePending,status:nativePending===false?'EXPLICIT_CLEARED_MARKERS_ONLY':nativePending===true?'BLOCKING_OR_UNRESOLVED_NATIVE_MARKER':'UNKNOWN_NATIVE_MARKER',coherent,fields,holdReasons:Object.entries(fields).filter(([,f])=>f.state!=='CLEAR'||!f.stable).map(([k,f])=>k+'='+(!f.stable?'CHANGED_DURING_CAPTURE/':'')+f.state+'/'+f.shape),coverage:'CURRENT_TRADE_LOGOUT_MARKERS_NOT_ALL_CALLBACK_PROOF',descriptorReads,nativeMethodCalls:0,storageReads:0,storageWrites:0,lockRequests:0,authorityGranted:false};
}

'use strict';
// Source-backed native reads only; no path clearing, movement or state restoration.
function ABBYE1PvpMovementEvidence({engine,stateMovement,singleRoad,circuitRoad,manualInputUntil,time}={}){
 const h=engine?.hero;
 function read(owner,key){try{const fn=owner?.[key];if(typeof fn!=='function')return {known:false,shape:'READER_UNAVAILABLE'};return {known:true,value:Reflect.apply(fn,owner,[])};}catch{return {known:false,shape:'READ_FAILED'};}}
 const path=read(h?.autoPath,'count'),direction=read(engine?.inputParser,'getMoveDirection'),follow=read(h,'getRefFollowObj');
 const shape=r=>!r.known?r.shape:r.value===undefined?'UNDEFINED_RESULT':r.value===null?'NULL':r.value===false?'BOOLEAN_FALSE':typeof r.value==='object'?'OBJECT_PRESENT':typeof r.value==='number'?Number.isFinite(r.value)?'NUMBER':'NONFINITE_NUMBER':typeof r.value==='string'?'STRING':'OTHER';
 const positionKnown=[h?.d?.x,h?.d?.y,h?.rx,h?.ry].every(x=>typeof x==='number'&&Number.isFinite(x));
 const flags={
  ownedMovementMarker:!!stateMovement,ownedSingleRoad:!!singleRoad,ownedCircuitRoad:!!circuitRoad,
  manualInputGrace:typeof time!=='number'||!Number.isFinite(time)||typeof manualInputUntil!=='number'||!Number.isFinite(manualInputUntil)||manualInputUntil>time,
  nativePathUnknown:!path.known||!Number.isInteger(path.value)||path.value<0,
  nativePathNotEmpty:path.known&&Number.isInteger(path.value)&&path.value>0,
  keyboardUnknownOrActive:!direction.known||![null,false,0].includes(direction.value),
  followUnknownOrActive:!follow.known||![null,false,undefined].includes(follow.value),
  nativePositionUnknown:!positionKnown,
  nativePositionUnsettled:positionKnown&&(h.rx!==h.d.x||h.ry!==h.d.y)
 };
 const blockers=Object.keys(flags).filter(k=>flags[k]);
 return {movement:blockers.length>0,flags,blockers,path:{known:path.known,shape:shape(path),...(path.known&&Number.isInteger(path.value)?{count:path.value}:{})},direction:{known:direction.known,shape:shape(direction)},follow:{known:follow.known,shape:shape(follow),sourceBackedUndefinedIdle:follow.known&&follow.value===undefined},position:{known:positionKnown,settled:positionKnown?h.rx===h.d.x&&h.ry===h.d.y:null},coverage:'CURRENT_MOVEMENT_READS_NOT_FUTURE_ACTION_PROOF',gameActions:0,storageWrites:0};
}

  function standalonePvpFrame({action=false,phase='IDLE'}={}){
    const e=E(),h=e?.hero,b=e?.battle,t=now(),warn=afkNotification();
    const nativePendingEvidence=ABBYE1NativePendingEvidence(e);pvpLastPendingEvidence={...nativePendingEvidence,capturedAt:t,origin:'CURRENT_SAFETY_FRAME'};
    let partyKnown=false,partyIds=[],preferenceMatches=false,storedCheckpointClear=!action;
    let deathKnown=!sched.error&&!!sched.deathBlocked&&!Array.isArray(sched.deathBlocked),deathBlocked=schedDeathBlocked(heroId()),storedSwitchClear=true;
    try{const exists=e?.party?.isPartyPlayers?.();if(exists===false)partyKnown=true;
      else if(exists===true){const members=e.party.getMembers();if(members&&typeof members.keys==='function'){partyIds=[...members.keys()];partyKnown=partyIds.every(x=>/^[1-9][0-9]*$/.test(String(x)));}}}catch{}
    if(action)try{const row=JSON.parse(localStorage.getItem(charKey(heroId())));
      const expected=planningMode==='circuit'&&builtInGroup(activePresetId)?activePresetId:profileId(CFG);
      preferenceMatches=row?.schema===1&&row.selection===expected&&row.runIntent===true&&row.explicitStop===false;
      storedCheckpointClear=localStorage.getItem(pendingKey())===null;
    }catch{}
    if(action)try{const raw=localStorage.getItem(SCHED_KEY);if(raw===null){deathKnown=deathKnown&&Object.keys(sched.deathBlocked).length===0;}else{const saved=JSON.parse(raw);deathKnown=deathKnown&&saved?.schema===1&&!!saved.deathBlocked&&!Array.isArray(saved.deathBlocked)&&typeof saved.deathBlocked==='object'&&Object.values(saved.deathBlocked).every(v=>v&&typeof v==='object'&&!Array.isArray(v));deathBlocked=deathBlocked||!!saved?.deathBlocked?.[heroId()];storedSwitchClear=saved?.switching===null&&saved?.failedSwitch===null;}}catch{deathKnown=false;storedSwitchClear=false;}
    const locks=e?.lock?.list,rows=b?.warriorsList;
    const battleVisible=b?.show===true&&b?.endBattle!==true;
    const movementEvidence=ABBYE1PvpMovementEvidence({engine:e,stateMovement:state.movement,singleRoad:singleMovementRoad,circuitRoad:circuit.road,manualInputUntil,time:t});
    const movement=movementEvidence.movement;pvpLastMovementEvidence={...movementEvidence,capturedAt:t};
    const assignment=planningMode+'|'+(planningMode==='single'?profileId(CFG):String(activePresetId));
    const currentWorld=location.hostname;
    const due=Object.values(sched.targets||{}).some(x=>String(x.heroId)===heroId()&&x.profileId===profileId(CFG)&&Number.isFinite(x.min)&&t>=x.min&&(!Number.isFinite(x.max)||x.max<x.min||t<=x.max));
    const localApi=PAGE.ABBY_E1_UNIVERSAL_V03141;
    const policy=accountRunPolicy();
    return {observedAt:t,identity:{account:String(h?.d?.account??''),character:heroId(),world:currentWorld,map:String(mapId())},assignment,
      sessionAuthorized:standaloneSessionAuthorized&&standaloneSessionIdentity===standaloneSessionKey()&&sameIdentity()&&planningMode==='single'&&mapId()===CFG.map&&state.running&&runIntent,
      manualStop:!policy.known||policy.stopped||manualStopped||!runIntent,explicitStop:explicitCharacterStop,puzzle:puzzleActive(),dead:e?.dead,
      deathExcluded:deathKnown?deathBlocked:null,externalController:otherBotActive()||!!PAGE.ABBY_WORLD_LIVE,
      ownerKnown:!!localApi&&localApi.start===start,identityKnown:!!standaloneSessionKey(),characterStorageGood,healthPositive:Number(h?.d?.warrior_stats?.hp??h?.d?.hp)>0,
      switchIdle:e?.changePlayer?.id===null&&!schedHandoffPending()&&storedSwitchClear,checkpoint:!state.pending&&!state.checkpointUnreadable&&storedCheckpointClear?'CLEAR':'HOLD',
      pendingAttack:!!state.pending,movement,movementEvidence,queuedSteps:Array.isArray(e?.stepsToSend?.steps)?e.stepsToSend.steps.length:null,
      afk:warn.visible||state.afkWarning||!!state.afkMovement&&state.phase==='AFK_MOVING',
      locked:Array.isArray(locks)?locks.some(k=>k!=='battle'||!(b?.show===true&&phase!=='IDLE')):null,
      nativePending:nativePendingEvidence.nativePending,nativePendingEvidence,
      nativeReady:e?.allInit===true&&e?.tickSuccess===true,preferenceMatches,
      huntingIdle:state.running&&
        (state.phase==='WAIT'||(action&&phase==='WAIT_ATTACK_RECEIPT'&&state.phase==='PVP_WAIT_ATTACK_RECEIPT'))&&
        state.cooldownUntil<=t&&!circuit.active&&!state.verificationResumeArmed,
      e1Due:due,e1Visible:!!findTarget(),combat:battleVisible||!!rows&&Object.keys(rows).length>0&&b?.endBattle!==true,
      partyKnown,partyIds,resumeEligible:state.running&&runIntent&&!manualStopped&&!state.verificationResumeArmed};
  }

  const ABBY_PVP_PINS=Object.freeze({
"leave":"function() {\n        _g(`fight&a=exit`)\n    }",
  "privateG": "(t, n, r={}) => {\n        let i = r.autoFight ? `&ff=1` : ``\n          , a = r.minus ? `-` : ``;\n        _g(`fight&a=attack&id=` + a + t + i, function(t) {\n            n && n(t)\n        })\n    }",
  "attack": "function(){if(this.markOtherObj){var n=this.markOtherObj,r=2;Math.abs(n.d.x-t.rx)<=r&&Math.abs(n.d.y-t.ry)<=r&&K(n.d.id,function(t){isset(t.alert)&&Engine.hero.markOtherObj.deleteRedMark()})}}",
  "canAuto": "() => {\n        this.isAutoFightActive() ? this.canAutoFightCancel() : q ? ze(this.autoFightWithCheckWT, this.autoFight) : this.autoFight()\n    }",
  "auto": "function(t=!1) {\n        let n = t ? `fight&a=auto` : `fight&a=f&enabled=1`;\n        _g(n, function(t) {\n            b = !0,\n            we(!0)\n        })\n    }",
  "wt": "() => {\n        this.checkWT() ? Re( () => {\n            this.show && this.autoFight(!0)\n        }\n        ) : this.autoFight(!0)\n    }",
  "update": "function(r,i,a){if(!isset(r.close)||isset(r.init)||this.isBattleShow()){var s=!n;if(isset(r.auto)&&(t.isAuto=parseInt(r.auto),b=t.isAuto,b&&we(!0)),s&&(getEngine().buildsManager.getBuildsWindow().closePanel(),t.hideBattleLog(),t.showBattlePanel(),t.setComboPoints(null),t.skillBattleMenu.removeAllCooldown(),Engine.hero.markOtherObj&&Engine.hero.markOtherObj.deleteRedMark()),!t.show&&!t.isAuto){Engine.hero.markOtherObj=null,n=!0,t.show=!0,b&&getEngine().settingsOptions.isAutoCloseBattleOn()||De();let a=isset(r.init)&&r.init,s=isset(i.loot)&&isset(i.loot.init),c=isset(Engine.loots)&&Engine.loots.wnd.isShow();!(a&&s)&&c&&Engine.loots.deleteItemsAndCloseLootWindow()}isset(r.init)&&r.init&&t.callCheckCanFinishExternalTutorialStartBattle(),t.update(r),!isset(r.close)&&(isset(r.w)&&r.init!=`1`||a)&&de(a),s&&(we(!1),b&&we(!0),M=!0,Se(),de(),t.clearMarkWarior(),t.setFirstMarkObj(),t.newTurn(r.current),t.showPanelActionsButs(),z.scrollToTop(),r.auto==`1`&&t.callCheckCanFinishExternalTutorialHeroEndBattle())}}",
  "close": "function(r, i) {\n        Engine.lock.remove(`battle`),\n        Engine.interface.heroElements.showElements(`game`),\n        i || t.battleNight.onClear(),\n        Engine.party?.clearMembersDeathStatus(),\n        t.battleEffectsController.clearAllEffects(),\n        x.close(),\n        V.hide(),\n        H.hide(),\n        t.removeHotSkills(),\n        t.warriors.resetLines(),\n        t.warriors.clearCanvasWarriors(),\n        t.clearWarriorList(),\n        t.clearDisabledSkills(),\n        t.hideBattlePanel(),\n        t.w_amount = 0,\n        n = !1,\n        t.clearTeamIDs(),\n        t.showInterfaceItems(),\n        t.show = !1,\n        r && r.auto == `1` && getEngine().settingsOptions.isAutoCloseBattleOn() || De(),\n        t.endBattleForMe = !0,\n        t.canLeaveBattle = !0,\n        m && m.removeClass(`active`),\n        p.css(`display`, `none`),\n        t.$.find(`.warrior`).remove(),\n        t.$.css(`display`, `none`),\n        API.callEvent(Engine.apiData.CLOSE_BATTLE),\n        $(`body`).trigger(`close_battle`),\n        $(`body`).removeClass(`in-battle`),\n        t.callCheckCanFinishExternalTutorialHeroLeaveBattleButtonOrHotkey(),\n        t.callCheckCanFinishExternalTutorialCloseBattleWindow(),\n        r.auto == `1` && getEngine().settingsOptions.isAutoCloseBattleOn() && t.callCheckCanFinishExternalTutorialCloseBattleWindow(),\n        Oe(!1)\n    }",
  "g": "function(n, r, i) {\n        Engine.requestCorrect.checkTaskIsCorrect(n) ? t.checkCanAddTaskToTaskQueue(n) ? t.addToTaskQueue(n, r, i) : (Engine.interface.heroElements.startLag(),\n        CFG.webSocketVersion ? Engine.communication.send2(n, r, i) : Engine.communication.send(n, r, i)) : errorReport(`Communication.js`, `_g`, `Task is not correct`, n)\n    }",
  "send": "function(r, i, a) {\n        var s = null\n          , c = Object.prototype.toString.call(i);\n        a && (s = a);\n        var l = function() {}\n          , u = i || function() {}\n        ;\n        c == `[object Array]` ? (l = typeof i[0] == `function` ? i[0] : l,\n        u = typeof i[1] == `function` ? i[1] : l) : u = typeof i == `function` ? i : u;\n        var f = new Date\n          , p = f.getTime();\n        let m = Engine.oldTime ? Engine.oldTime : Date.now();\n        Engine.oldTime = p;\n        let h = zero(f.getHours()) + `:` + zero(f.getMinutes()) + `:` + zero(f.getSeconds());\n        p - m > 15e3 && console.error(`TIME BEETWEN SEND`, p, h, p - m);\n        let _ = Engine.stepsToSend.isStepsToSend();\n        $.ajax({\n            url: `/engine?t=` + r + this.prepareUrl(),\n            type: `post`,\n            contentType: `application/json; charset=UTF-8`,\n            data: s ? JSON.stringify(s) : null,\n            success: function(i, a, s) {\n                Engine.tickSuccess = !0,\n                t.manageHeroIdle(_),\n                r != `_` && t.removeFromTaskQueue(r),\n                i.lag = Date.now() - p,\n                l(i),\n                t.parseJSON(i);\n                for (var c = 0; c < n.length; c++)\n                    n[c](i);\n                n = [],\n                u(i),\n                Engine.GA.onRequest(r, i)\n            },\n            error: function(n) {\n                n.status == 504 ? (Engine.console.warn(_t(`Request rejected`)),\n                Engine.tickSuccess = !0,\n                r != `_` && t.removeFromTaskQueue(r)) : (Engine.reconnect.disconnect(n),\n                console.error(`[Communication.js, send] Ajax ERROR`))\n            }\n        }),\n        Engine.idleJSON.reset(),\n        Engine.tickSuccess = !1\n    }",
  "send2": "function(n,r,i){let a=null,p=Object.prototype.toString.call(r);f=n,i&&(a=i);let m=null;s=function(){},c=r||function(){},p==`[object Array]`?(s=typeof r[0]==`function`?r[0]:s,c=typeof r[1]==`function`?r[1]:s,m=typeof r[2]==`function`?r[2]:null):c=typeof r==`function`?r:c,u=Engine.stepsToSend.isStepsToSend(),l=Date.now();let h=`t=`+f+this.prepareUrl();t.webSocketSendData(h,a),m&&m(),Engine.idleJSON.reset(),Engine.tickSuccess=!1}",
  "remove": "function(n) {\n        var r = t.taskQueue.indexOf(n);\n        r < 0 || (t.taskQueue.splice(r, 1),\n        delete t.taskCallbacks[n],\n        delete t.taskPayload[n])\n    }",
  "deleteMark": "function(){var n={};n[t.d.id]=t.d,Engine.hero.markOtherObj=null,Engine.targets.deleteArrow(ArrowData_default.TYPE_PARENT.OTHER_ATTACK+t.d.id),Engine.miniMapController.updateWindowMiniMapOthersPos(n),O()}",
  "isAuto": "function() {\n        let n = Engine.hero.d.id;\n        return isset(t.warriorsList[n]) && t.warriorsList[n].fast > 0\n    }",
  "getShow": "() => this.show",
  "getEnd": "() => this.endBattle",
  "getAutoCalled": "() => U",
  "checkWT": "() => {\n        if (this.warriorsList)\n            for (let t in this.warriorsList) {\n                let n = this.warriorsList[t].wt;\n                if (isset(n) && n >= 80)\n                    return !0\n            }\n        return !1\n    }",
  "mAlert": "function(t, n, r, i) {\n        if (isSameAlertExist(t))\n            return;\n        i ? console.log(i) : i = o$18.$_M_ALERT_LAYER;\n        let a;\n        switch (i) {\n        case o$18.$_M_ALERT_LAYER:\n            a = Engine.interface.get$mAlertLayer();\n            break;\n        case o$18.$_M_ALERT_MOBILE_LAYER:\n            a = Engine.interface.get$mAlertMobileLayer();\n            break;\n        default:\n            console.error(`[Helpers.js, mAlert] Bad Name LAYER`, i)\n        }\n        var s = Engine.windowManager.add({\n            content: t,\n            nameWindow: Engine.windowsData.name.ALERT_WND,\n            title: _t(`alert_default_title`),\n            backdrop: a,\n            closeable: !1,\n            addClass: `mAlert`\n        });\n        s.$.prepend($(`<div>`).addClass(`paper-background interface-element-middle-1-background-stretch`));\n        let c = $(`<div>`).addClass(`scroll-wrapper scroll-wrapper--dark`)\n          , l = $(`<div>`).addClass(`scroll-pane`);\n        switch (c.append(l),\n        s.$.find(`.content`).wrapInner(c),\n        s.$.find(`.scroll-wrapper`).addScrollBar({\n            track: !0\n        }),\n        i) {\n        case o$18.$_M_ALERT_LAYER:\n            s.addToMAlertLayer();\n            break;\n        case o$18.$_M_ALERT_MOBILE_LAYER:\n            s.addToMobileAlertLayer();\n            break;\n        default:\n            console.error(`[Helpers.js, mAlert] Bad Name LAYER`, i)\n        }\n        if (n !== void 0 && n)\n            for (var u = 0; u < n.length; u++)\n                (function(t, n) {\n                    var r = s.addControll(t.txt, `small`, function() {\n                        t.callback() && (s.close(),\n                        s.remove())\n                    });\n                    if (t.hasOwnProperty(`hotkeyClass`)) {\n                        if (t.hotkeyClass == ``)\n                            return;\n                        if (t.hotkeyClass == `alert-accept-hotkey`) {\n                            r.addClass(`alert-accept-hotkey`),\n                            r.find(`.label`).html(t.txt + hotKeyStr(`↵`));\n                            return\n                        }\n                        if (t.hotkeyClass == `alert-cancel-hotkey`) {\n                            r.addClass(`alert-cancel-hotkey`),\n                            r.find(`.label`).html(t.txt + hotKeyStr(`Esc`));\n                            return\n                        }\n                        console.log(`Bug! undefined c.hotkeyClass: `, t.hotkeyClass)\n                    } else\n                        n == 0 ? (r.addClass(`alert-accept-hotkey`),\n                        r.find(`.label`).html(t.txt + hotKeyStr(`↵`))) : n == 1 && (r.addClass(`alert-cancel-hotkey`),\n                        r.find(`.label`).html(t.txt + hotKeyStr(`Esc`)))\n                }\n                )(n[u], u);\n        else {\n            let t = s.addControll(`Ok`, `small`, function() {\n                s.close(),\n                s.remove()\n            });\n            t.addClass(`alert-accept-hotkey`),\n            t.find(`.label`).html(`Ok` + hotKeyStr(`↵`))\n        }\n        mobileCheck$1() && s.$.find(`input`).length ? s.setTopCenterPos() : s.center(),\n        s.$.find(`.scroll-wrapper`).trigger(`update`),\n        typeof r == `function` && r(s)\n    }",
  "wtYes": "function() {\n                return t(),\n                !0\n            }",
  "wtNo": "function() {\n                return !0\n            }",
  "addQueue": "function(n, r, i) {\n        t.taskQueue.indexOf(n) > -1 || (t.taskQueue.push(n),\n        t.taskCallbacks[n] = r ?? null,\n        t.taskPayload[n] = i ?? null)\n    }",
  "sendQueue": "function() {\n        var n = t.taskQueue[0]\n          , r = t.taskCallbacks[n]\n          , i = t.taskPayload[n];\n        if (r && i)\n            return _g(n, r, i);\n        if (i)\n            return _g(n, !1, i);\n        if (r)\n            return _g(n, r);\n        _g(n)\n    }"
});
  const ABBY_PVP_COMPAT=ABBYE1NativeCompatibility(ABBY_PVP_PINS,ABBY_ACORN);
  let standalonePvp=ABBYE1NativePvp({enabled:false});
'use strict';
// This is explicit risk acceptance, NOT logout-clear evidence. No persistence or native calls.
  let pvpLastPendingEvidence=null,pvpLastMovementEvidence=null;
  let pvpUi=null,pvpCompatibilityReport=null,pvpLastTrial=null,pvpMessage='';
  function pvpScopeNow(){const e=E(),account=String(e?.hero?.d?.account??''),character=heroId(),world=location.hostname;return e?.allInit===true&&/^[1-9][0-9]*$/.test(account)&&/^[1-9][0-9]*$/.test(character)&&world.endsWith('.margonem.pl')?{account,character,world}:null;}
  const pvpConfigKey=s=>`ABBY_E1_PVP_CONFIG_V1:${s.world}:${s.character}`;
  const pvpSameScope=(a,b)=>!!a&&!!b&&['account','character','world'].every(k=>a[k]===b[k]);
  function pvpParseNames(text){const names=String(text).split(/\r?\n/).filter(n=>n!=='');if(names.length>30||new Set(names).size!==names.length||names.some(n=>n!==n.trim()||n.length>64||/[\u0000-\u001f\u007f]/.test(n)))throw Error('INVALID_EXACT_NAMES');return names;}
  function pvpSettingsMutable(){const r=standalonePvp.report();return !r.effectsInstalled&&!r.encounter?.inFlightUncancelable&&(!r.enabled||['STOPPED','COMPLETE','HOLD'].includes(r.phase));}
  function pvpTrusted(event,button){return typeof PAGE.Event==='function'&&event instanceof PAGE.Event&&event.isTrusted===true&&event.currentTarget===button&&PAGE.navigator?.userActivation?.isActive===true;}
'use strict';
// Passive component evidence only: never calls probe(), step(), Start or native actions.
function ABBYE1PvpCheckEvidence({engine:E,page,names=[],settingsKnown=false,selectionText='',verifyMark=()=>false,time=0,context={}}={}){
 const operations={registryReaderCalls:0,partyReaderCalls:0,storageReads:0,storageWrites:0,lockRequests:0,gameActions:0,newListeners:0,newTimers:0,newObservers:0};
 const issues=[];let skippedAccessors=0;
 function read(o,k){try{for(let i=0;o!=null&&i<12;i++,o=Object.getPrototypeOf(o)){const d=Object.getOwnPropertyDescriptor(o,k);if(d){if(!Object.hasOwn(d,'value')){skippedAccessors++;return {known:false,shape:'ACCESSOR_NOT_INVOKED'};}return {known:true,value:d.value,shape:d.value===null?'NULL':Array.isArray(d.value)?'ARRAY':typeof d.value==='undefined'?'UNDEFINED':typeof d.value};}}return {known:false,shape:'ABSENT'};}catch{return {known:false,shape:'UNREADABLE'};}}
 const val=(o,k)=>read(o,k).value,integer=v=>typeof v==='number'&&Number.isSafeInteger(v),id=v=>integer(v)&&v>0?String(v):typeof v==='string'&&/^[1-9]\d*$/.test(v)?v:null;
 const scalar=r=>({shape:r.shape,state:r.known&&r.value===true?'TRUE':r.known&&r.value===false?'FALSE':'UNKNOWN',...(r.known&&(typeof r.value==='boolean'||typeof r.value==='number'&&Number.isFinite(r.value))?{value:r.value}:{})});
 const H=val(E,'hero'),hd=val(H,'d'),M=val(E,'map'),md=val(M,'d');
 function fence(){const h=val(E,'hero'),d=val(h,'d'),m=val(E,'map');return [val(page,'Engine'),h,d,m,val(m,'d'),val(d,'account'),val(d,'id'),val(val(m,'d'),'id'),val(E,'allInit'),val(E,'tickSuccess'),val(d,'x'),val(d,'y'),val(h,'rx'),val(h,'ry'),val(val(d,'clan'),'id'),val(val(m,'d'),'pvp')];}
 const start=fence(),init=read(E,'allInit'),tick=read(E,'tickSuccess');
 const readinessReasons=[];if(init.value!==true)readinessReasons.push('Engine.allInit_NOT_STRICT_TRUE');if(tick.value!==true)readinessReasons.push('Engine.tickSuccess_NOT_STRICT_TRUE');
 const readiness={allInit:scalar(init),tickSuccess:scalar(tick),frameNativeReadyDerived:init.value===true&&tick.value===true,strictPredicatePass:readinessReasons.length===0,reasons:readinessReasons,scope:'CURRENT_SAMPLE_NOT_RECONSTRUCTION_OF_PREVIOUS_REFUSAL'};
 const heroId=id(val(hd,'id')),hx=val(hd,'x'),hy=val(hd,'y'),rx=val(H,'rx'),ry=val(H,'ry'),hc=val(val(hd,'clan'),'id');
 const mp=read(md,'pvp'),mapPermission={shape:mp.shape,value:integer(mp.value)||typeof mp.value==='string'&&/^-?[0-9]{1,6}$/.test(mp.value)?mp.value:null,status:mp.value===2?'ALLOWED':integer(mp.value)?'BLOCKED':'UNKNOWN',requiredValue:2};
 const party=val(E,'party');let partyIds=[],partyStatus='UNKNOWN';const isParty=read(party,'isPartyPlayers');
 if(typeof isParty.value==='function')try{operations.partyReaderCalls++;const active=Reflect.apply(isParty.value,party,[]);if(active===false)partyStatus='CLEAR';else if(active===true){const get=read(party,'getMembers');if(typeof get.value==='function'){operations.partyReaderCalls++;const members=Reflect.apply(get.value,party,[]);try{partyIds=Array.from(Map.prototype.keys.call(members)).map(id);if(partyIds.every(Boolean))partyStatus='KNOWN_PARTY';}catch{issues.push('PARTY_COLLECTION_NOT_REVIEWED_MAP');}}}}catch{issues.push('PARTY_READER_FAILED');}
 if(!E||typeof E!=='object')issues.push('ENGINE_UNAVAILABLE');
 const selected=Array.isArray(names)?names.filter(n=>typeof n==='string').slice(0,30):[];const targets=[],stamps=[];let registryStatus='UNKNOWN',registryShape='ABSENT',registryCount=null,unreadableEntries=0,caseInsensitiveOnlyCount=0;
 const others=val(E,'others'),reader=read(others,'getDrawableList');
 if(typeof reader.value==='function')try{operations.registryReaderCalls++;const rows=Reflect.apply(reader.value,others,[]);registryShape=Array.isArray(rows)?'ARRAY':rows===null?'NULL':typeof rows;
  if(Array.isArray(rows)){const size=val(rows,'length');registryCount=size;if(integer(size)&&size>=0&&size<=1000){registryStatus='READ';for(let i=0;i<size;i++){
   const p=read(rows,String(i));if(!p.known){unreadableEntries++;continue;}const obj=p.value,d=val(obj,'d'),nick=read(d,'nick');if(!nick.known||typeof nick.value!=='string'){unreadableEntries++;continue;}
   if(!selected.includes(nick.value)){if(selected.some(n=>n.toLowerCase()===nick.value.toLowerCase()))caseInsensitiveOnlyCount++;continue;}
   const pid=val(d,'id'),x=val(d,'x'),y=val(d,'y'),rel=val(d,'relation'),clan=val(val(d,'clan'),'id'),constructorName=val(val(obj,'constructor'),'name'),isPlayer=val(obj,'isPlayer'),mark=read(obj,'deleteRedMark');
   const reasons=[];const reject=(condition,reason)=>{if(condition)reasons.push(reason);};
   reject(constructorName!=='Other','CONSTRUCTOR_NOT_OTHER_OR_UNKNOWN');reject(isPlayer!==true,'IS_PLAYER_NOT_TRUE');reject(id(pid)===null,'PLAYER_ID_UNKNOWN');reject(heroId===null,'HERO_ID_UNKNOWN');reject(id(pid)!==null&&id(pid)===heroId,'SELF_PLAYER');
   const coordinateKnown=[x,y,hx,hy].every(integer),dx=coordinateKnown?x-hx:null,dy=coordinateKnown?y-hy:null,range=coordinateKnown?Math.abs(dx)<=2&&Math.abs(dy)<=2:null;
   reject(!coordinateKnown,'COORDINATES_NOT_SAFE_INTEGERS');reject(range===false,'OUT_OF_RANGE');reject(mapPermission.status!=='ALLOWED',mapPermission.status==='BLOCKED'?'MAP_PVP_NOT_ALLOWED':'MAP_PVP_UNKNOWN');
   // Social observations are informational for a saved exact-name target.
   const partyMember=partyStatus==='UNKNOWN'?null:partyIds.includes(id(pid));
   let markerBody='UNKNOWN';if(typeof mark.value==='function')try{markerBody=verifyMark(mark.value)===true?'MATCHED':'UNREVIEWED';}catch{}reject(markerBody!=='MATCHED','TARGET_MARKER_BODY_NOT_VERIFIED');
   targets.push({name:nick.value,id:id(pid),position:{x:integer(x)||typeof x==='string'&&/^-?[0-9]{1,6}$/.test(x)?x:null,y:integer(y)||typeof y==='string'&&/^-?[0-9]{1,6}$/.test(y)?y:null},coordinateShapes:{x:read(d,'x').shape,y:read(d,'y').shape},distance:{dx,dy,chebyshev:coordinateKnown?Math.max(Math.abs(dx),Math.abs(dy)):null,euclidean:coordinateKnown?Math.hypot(dx,dy):null,inRange:range,rule:'ABS_DX_LE_2_AND_ABS_DY_LE_2'},constructorName:typeof constructorName==='string'?constructorName:'UNKNOWN',isPlayer:isPlayer===true,relation:integer(rel)?rel:null,relationShape:read(d,'relation').shape,socialFilterApplied:false,clan:{hero:integer(hc)?hc:null,target:integer(clan)?clan:null,same:integer(clan)&&clan>0&&clan===hc},partyMember,markerBody,componentEligible:reasons.length===0,reasons});
   stamps.push({obj,d,values:[nick.value,pid,x,y,rel,clan,constructorName,isPlayer,mark.value]});
  }}else{registryStatus='UNKNOWN';issues.push('REGISTRY_SIZE_UNSAFE_OR_TOO_LARGE');}}else issues.push('REGISTRY_NOT_ARRAY');
 }catch{issues.push('REGISTRY_READER_FAILED');}else issues.push('REGISTRY_READER_UNAVAILABLE');
 const end=fence();let coherent=!!E&&typeof E==='object'&&start.every((v,i)=>Object.is(v,end[i]))&&start[0]===E;
 for(const s of stamps){const d=val(s.obj,'d'),v=[val(d,'nick'),val(d,'id'),val(d,'x'),val(d,'y'),val(d,'relation'),val(val(d,'clan'),'id'),val(val(s.obj,'constructor'),'name'),val(s.obj,'isPlayer'),val(s.obj,'deleteRedMark')];if(d!==s.d||!v.every((v,i)=>Object.is(v,s.values[i])))coherent=false;}
 if(!coherent)issues.push('SNAPSHOT_CHANGED_OR_REALM_MISMATCH');
 const exactNameFound=selected.length===0?null:targets.length>0?true:registryStatus==='READ'&&unreadableEntries===0?false:null;
 const listEvidence={searchScope:'SAVED_EXACT_NAMES_ONLY',savedNames:selected,settingsKnown:settingsKnown===true,selectionMatchesSaved:typeof selectionText==='string'&&selectionText===selected.join('\n'),exactNameFound,matchingEntries:targets.length,caseInsensitiveOnlyCount,registryStatus,registryShape,registryCount,unreadableEntries};
 let summary='readiness '+(readiness.strictPredicatePass?'TRUE':readiness.reasons.join(', '))+'; exact '+(exactNameFound===null?'UNKNOWN':targets.length)+'; exact-list social override; map '+mapPermission.status;
 const first=targets[0];if(first)summary+='; '+first.name+' #'+(first.id??'?')+' @'+first.position.x+','+first.position.y+'; delta '+first.distance.dx+','+first.distance.dy+' range '+(first.distance.inRange===null?'UNKNOWN':first.distance.inRange?'YES':'NO')+'; '+(first.reasons.length?first.reasons.join(', '):'eligibility components match');
 else if(caseInsensitiveOnlyCount)summary+='; CASE_MISMATCH';if(!selected.length)summary+='; NO_SAVED_OPPONENT';if(!settingsKnown)summary+='; SETTINGS_UNKNOWN';if(registryStatus!=='READ')summary+='; registry UNKNOWN ('+registryShape+')';if(!listEvidence.selectionMatchesSaved)summary+='; UNSAVED_SELECTION';if(!coherent)summary+='; INCONSISTENT_SNAPSHOT';
 return {targetPolicy:'EXACT_NAME_OVERRIDES_SOCIAL_FILTERS',status:coherent?'READ_ONLY_COMPONENT_EVIDENCE':'HOLD_INCONSISTENT_SNAPSHOT',capturedAt:time,readiness,list:listEvidence,heroPosition:{x:integer(hx)?hx:null,y:integer(hy)?hy:null,nativeX:integer(rx)?rx:null,nativeY:integer(ry)?ry:null,settled:[hx,hy,rx,ry].every(integer)?hx===rx&&hy===ry:null},mapPermission,party:{status:partyStatus},targets,context:{...context},coherent,skippedAccessors,issues,summary,operations,authorityGranted:false,executionPermission:false,overallAttackAdmission:'NOT_TESTED_NO_PROBE_OR_ARM'};
}

  function pvpRetireForE1Start(){if(orphanedPvpRecovery(preferenceScope())||pvpRelayHeld())return false;const r=standalonePvp.report();if(!r.enabled)return true;if(r.effectsInstalled||r.encounter?.inFlightUncancelable||!['STOPPED','COMPLETE','HOLD'].includes(r.phase)||activeBattle().active)return false;pvpLastTrial=r;standalonePvp.stop();if(standalonePvp.report().effectsInstalled)return false;standalonePvp=ABBYE1NativePvp({enabled:false});pvpMessage='';return true;}
'use strict';
// This is explicit risk acceptance, NOT logout-clear evidence. No persistence or native calls.
function ABBYE1OwnAltLogoutRisk({initialFrame,opponentName,clock=()=>Date.now()}={}){
 const keys=['account','character','world','map'];
 if(!initialFrame?.identity||keys.some(k=>typeof initialFrame.identity[k]!=='string'||!initialFrame.identity[k])||typeof initialFrame.assignment!=='string'||!initialFrame.assignment||typeof opponentName!=='string'||!opponentName||opponentName!==opponentName.trim())throw Error('RISK_SCOPE_REQUIRED');
 const identity=Object.freeze({...initialFrame.identity}),assignment=initialFrame.assignment,issuedAt=clock(),armUntil=issuedAt+10000;
 if(!Number.isSafeInteger(issuedAt)||issuedAt<=0)throw Error('RISK_CLOCK_INVALID');
 let revoked=false,checks=0,lastReason=null,lastAt=issuedAt;
 function pattern(f){const e=f?.nativePendingEvidence,t=e?.fields?.trade,l=e?.fields?.logOff;return f?.nativePending===null&&e?.nativePending===null&&e.coherent===true&&t?.stable===true&&t.state==='CLEAR'&&t.shape==='BOOLEAN_FALSE'&&t.type==='boolean'&&t.value===false&&['OWN_DATA','INHERITED_DATA'].includes(t.descriptor)&&l?.stable===true&&l.state==='UNKNOWN'&&l.shape==='ABSENT'&&l.descriptor==='ABSENT'&&l.type==='UNOBSERVED';}
 function report(){return {policy:'SINGLE_SELECTED_PVP_LOGOUT_UNKNOWN_V1',riskAcknowledged:true,authorizationInteraction:'TRUSTED_ARM_BUTTON_WITH_VISIBLE_NOTICE',logoutEvidence:'UNKNOWN_NOT_CLEAR',lifecycleCoverage:'UNVERIFIED',scopeBound:true,opponentName,issuedAt,armUntil,revoked,checks,lastReason,authorizationPersisted:false,automaticSwitching:false,maxAttackInitiations:1};}
 function admit(f,{phase='IDLE'}={}){
  checks++;const n=clock();let reason=null;
  if(revoked)reason='RISK_AUTHORIZATION_REVOKED';
  else if(!Number.isSafeInteger(n)||n<lastAt)reason='RISK_CLOCK_INVALID';
  else if(phase==='IDLE'&&n>armUntil)reason='RISK_ARM_EXPIRED';
  else if(!f?.identity||!keys.every(k=>f.identity[k]===identity[k])||f.assignment!==assignment)reason='RISK_SCOPE_CHANGED';
  else if(!pattern(f))reason='EXACT_ABSENT_LOGOUT_PATTERN_REQUIRED';
  if(Number.isSafeInteger(n)&&n>=lastAt)lastAt=n;
  if(reason){revoked=true;lastReason=reason;}
  return {accepted:!reason,policy:'SINGLE_SELECTED_PVP_LOGOUT_UNKNOWN_V1',logoutEvidence:'UNKNOWN_NOT_CLEAR',lifecycleCoverage:'UNVERIFIED',reason};
 }
 function revoke(reason='MANUAL_STOP'){revoked=true;lastReason=reason;return report();}
 if(!pattern(initialFrame))throw Error('EXACT_ABSENT_LOGOUT_PATTERN_REQUIRED');
 return Object.freeze({admit,report,revoke,armUntil});
}

  let pvpConsent=null,pvpRelayOwner=null;
  const pvpAutoRiskKey=s=>`ABBY_E1_PVP_AUTO_LOGOUT_RISK_V1:${s.world}:${s.account}`;
  function pvpTransitionBlocked(e=E()){
    try{
      const change=e?.changePlayer;
      if(change?.id!==null)return true;
      const logout=ABBYE1NativePendingEvidence(e).fields.logOff;
      return e.changePlayer!==change||change.id!==null||!logout.stable||
        !(logout.state==='CLEAR'||logout.shape==='ABSENT');
    }catch{return true;}
  }
  const pvpRecoveryKey=binding=>'ABBY_E1_PVP_OWNED_V1:'+binding;
  function recordOwnedPvp(owner,identity,target){
    const key=pvpRecoveryKey(owner.binding),raw=JSON.stringify({schema:1,identity,target,at:now()});
    owner.checkpoint={key,raw};
    if(localStorage.getItem(key)!==null)return false;
    localStorage.setItem(key,raw);
    return localStorage.getItem(key)===raw;
  }
  function orphanedPvpRecovery(binding){
    if(!binding)return false;
    try{
      const raw=localStorage.getItem(pvpRecoveryKey(binding)),owner=pvpRelayOwner;
      return raw!==null&&!(owner?.binding===binding&&owner.checkpoint?.raw===raw&&owner.port===standalonePvp);
    }catch{return true;}
  }
  function settleOwnedPvp(owner){
    if(!owner.checkpoint)return true;
    const {key,raw}=owner.checkpoint;
    try{
      const existing=localStorage.getItem(key);
      if(existing===null)return true;
      if(existing!==raw)return false;
      localStorage.removeItem(key);
      return localStorage.getItem(key)===null;
    }catch{return false;}
  }
  function pvpRelayHeld(){
    const owner=pvpRelayOwner;
    if(!owner)return false;
    if(!owner.port)return true; // Admission is being probed on this page.
    const r=owner.port.report(),e=E(),binding=preferenceScope(),hp=e?.hero?.d?.warrior_stats?.hp??e?.hero?.d?.hp;
    const originalSession=!!binding&&owner.binding===binding&&owner.engine===e&&owner.hero===e?.hero&&
      owner.communication===e?.communication&&owner.battle===e?.battle;
    const transitionBlocked=pvpTransitionBlocked(e);
    if(!originalSession||transitionBlocked){
      if(!r.encounter?.finishObserved)owner.port.interrupt('NATIVE_TRANSITION_OR_SESSION_UNVERIFIED');
    }
    let result=owner.port.report();
    if(originalSession&&!transitionBlocked&&e.allInit===true&&e.tickSuccess===true&&
       result.effectsInstalled&&result.counts?.attackTransports===0&&['HOLD','STOPPED'].includes(result.phase))
      result=owner.port.stop(); // Retire only the unsent marker in its original, verified session.
    if(result.effectsInstalled||result.encounter?.inFlightUncancelable)return true;
    const unsent=result.counts?.attackTransports===0&&['HOLD','STOPPED','COMPLETE'].includes(result.phase);
    const closed=result.encounter?.finishObserved===true&&result.encounter?.closeObserved===true&&
      (result.phase==='COMPLETE'||result.encounter.closedByCleanup===true);
    if(!unsent&&!closed)return true;
    if(closed&&!settleOwnedPvp(owner))return true;
    if(!binding||pvpTransitionBlocked(e)||e?.allInit!==true||e?.tickSuccess!==true||
       e?.dead!==false||!Number.isFinite(Number(hp))||Number(hp)<=0||
       e?.battle?.show!==false||Object.keys(e.battle.warriorsList??{unknown:true}).length)return true;
    // v.87: the death exclusion no longer keeps the PvP relay held. It is lifted by the verification at the E1 map, and that verification can only happen after the return module has walked home, which the held relay was blocking (deadlock).
    if(binding!==preferenceScope()||e!==E())return true;
    const movement=ABBYE1PvpMovementEvidence({engine:e,stateMovement:state.movement,singleRoad:singleMovementRoad,
      circuitRoad:circuit.road,manualInputUntil,time:now()});
    if(movement.movement!==false)return true;
    if(unsent&&standalonePvp===owner.port){pvpLastTrial=result;standalonePvp=ABBYE1NativePvp({enabled:false});}
    pvpRelayOwner=null;
    if(sched.enabled&&Object.keys(sched.targets).length)pvpNextScan=Math.max(pvpNextScan,now()+PVP_SCAN_MS);
    return false;
  }
  // Manual, two-sample acknowledgement for a stale *persisted* PvP ownership record.
  // This does not prove that a missing native logout marker is clear. It NEVER
  // closes a battle, dispatches an attack, starts the hunter, or clears E1 attempts.
  let stalePvpReviewArm=null;
  function stalePvpRecoveryEvidence(auto){
    const deny=reason=>({ok:false,reason});
    try{
      const binding=standaloneSessionKey();
      if(!binding)return deny('Account/character binding unknown');
      const scope=JSON.parse(binding),key=pvpRecoveryKey(binding),raw=localStorage.getItem(key);
      if(raw===null)return deny('No persisted PvP ownership checkpoint');
      const saved=JSON.parse(raw),identity=saved?.identity;
      if(saved?.schema!==1||!identity||identity.account!==scope[0]||identity.character!==scope[1]||identity.world!==scope[2]||
         typeof identity.map!=='string'||!/^[1-9]\d*$/.test(identity.map)||
         !/^[1-9]\d*$/.test(String(saved.target))||!Number.isSafeInteger(saved.at)||saved.at<=0||saved.at>now())
        return deny('Persisted PvP checkpoint malformed or wrong identity');
      if(!orphanedPvpRecovery(binding)||pvpRelayOwner)return deny('PvP handler still owns its checkpoint');
      if(auto){
        if(manualStopped||explicitCharacterStop)return deny('You pressed Stop: not auto-clearing');
        if(state.running||standaloneSessionAuthorized||sched.switching||sched.failedSwitch)return deny('Bot or relog switch active');
      }else{
      if(!manualStopped||!explicitCharacterStop||runIntent||state.running||standaloneSessionAuthorized)
        return deny('Press Stop first; explicit manual Stop must persist');
      const policy=accountRunPolicy();
      if(!policy.known||!policy.stopped||!sched.manualStop||sched.enabled||sched.switching||sched.failedSwitch)
        return deny('Account Stop, relog Stop or switching state unverified');
      }
      const settings=readPvpSettings(pvpScopeNow());
      // v.82: the manual review wants PvP switched off first; the automatic one keeps your PvP setting as it is (PvP stays enabled and resumes after the clear).
      if((!auto&&settings.enabled)||pvpWriteUncertain)return deny('Disable PvP and resolve settings first');
      const r=standalonePvp.report();
      if(r.enabled||r.effectsInstalled||r.encounter||r.nativeBinding!=='SEALED_DISABLED')return deny('Current PvP port not sealed and idle');
      const e=E(),b=e?.battle,h=e?.hero,hp=h?.d?.warrior_stats?.hp??h?.d?.hp;
      // v.85: tickSuccess flaps at this ping and says nothing about the battle; the automatic path does not need it.
      if(e?.allInit!==true)return deny('Native game/health not fully settled: not initialised');
      if(!auto&&e.tickSuccess!==true)return deny('Native game/health not fully settled');
      if(e.dead!==false)return deny('Native game/health not fully settled: hero dead flag='+String(e.dead));
      if(!Number.isFinite(Number(hp))||Number(hp)<=0)return deny('Native game/health not fully settled: hp='+String(hp));
      if(pvpTransitionBlocked(e)||e.logOff||e.trade!==false||h?.d?.trade||
         typeof e.lock?.check!=='function'||e.lock.check()!==false)return deny('Native transition/trade/lock not clear');
      if(!b||typeof b.getShow!=='function'||b.show!==false||b.getShow()!==false||
         !b.warriorsList||typeof b.warriorsList!=='object'||Array.isArray(b.warriorsList)||
         Object.keys(b.warriorsList).length!==0||activeBattle().active)
        return deny('Battle state cannot be positively verified idle');
      if(state.pending||state.checkpointUnreadable||state.movement||singleMovementRoad||circuit.active||circuit.road||
         puzzleActive()||otherBotActive())return deny('Another encounter, movement or verification is pending');
      const movement=ABBYE1PvpMovementEvidence({engine:e,stateMovement:state.movement,
        singleRoad:singleMovementRoad,circuitRoad:circuit.road,manualInputUntil,time:now()});
      if(movement.movement!==false)return deny('Native movement cannot be verified settled');
      const deathRow=sched.deathBlocked?.[scope[1]];
      return {ok:true,binding,key,raw,hero:scope[1],deathPending:deathRow?.pvpCleanupPending===true,
        engine:e,heroObject:h,battle:b,map:mapId()};
    }catch(error){return deny('Read-only native or storage evidence unavailable: '+String(error?.message||error).slice(0,70));}
  }
  function reviewStalePvpHold(event){
    if(!(typeof PAGE.Event==='function'&&event instanceof PAGE.Event&&event.isTrusted===true&&
      PAGE.navigator?.userActivation?.isActive===true))return {status:'TRUSTED_GUI_REVIEW_REQUIRED'};
    const evidence=stalePvpRecoveryEvidence(),t=now();
    if(!evidence.ok){stalePvpReviewArm=null;state.message='PvP review HOLD: '+evidence.reason;render();return {status:'HOLD',reason:evidence.reason};}
    const arm=stalePvpReviewArm;
    if(!arm||arm.binding!==evidence.binding||arm.raw!==evidence.raw||arm.engine!==evidence.engine||
       arm.heroObject!==evidence.heroObject||arm.battle!==evidence.battle||arm.map!==evidence.map||t-arm.at>30000){
      stalePvpReviewArm={binding:evidence.binding,raw:evidence.raw,engine:evidence.engine,
        heroObject:evidence.heroObject,battle:evidence.battle,map:evidence.map,at:t};
      state.message='PvP review: if no native battle/logout is pending, click Review PvP hold AGAIN in 1–30s. This acknowledges uncertainty; it will NOT start ABBY.';
      render();return {status:'ARMED_NO_ACTION'};
    }
    if(t-arm.at<1000){state.message='Wait at least one second for a second independent idle check';render();return {status:'WAIT_SECOND_SAMPLE'};}
    stalePvpReviewArm=null;
    return stalePvpClear(evidence,t,false);
  }
  function stalePvpClear(evidence,t,auto){
    // Archive the exact evidence before a manual, explicitly acknowledged change.
    const archiveKey='ABBY_E1_PVP_MANUAL_REVIEW_V1:'+evidence.binding+':'+String(t);
    try{
      const archive=JSON.stringify({schema:1,at:t,reason:auto?'AUTO_ACKNOWLEDGED_STALE_PVP_BATTLE_VERIFIED_IDLE':'OPERATOR_ACKNOWLEDGED_STALE_PVP_WITH_UNKNOWN_LOGOUT_MARKER',
        originalOwnedCheckpoint:evidence.raw,deathBlocked:sched.deathBlocked?.[evidence.hero]??null});
      if(localStorage.getItem(archiveKey)!==null)throw Error('Archive key collision');
      localStorage.setItem(archiveKey,archive);
      if(localStorage.getItem(archiveKey)!==archive)throw Error('Archive readback failed');
      const deathRow=sched.deathBlocked?.[evidence.hero];
      if(deathRow?.pvpCleanupPending===true){
        deathRow.pvpCleanupPending=false;
        if(!schedPersist()){deathRow.pvpCleanupPending=true;schedPersist();throw Error('Death exclusion update not verified');}
      }
      if(localStorage.getItem(evidence.key)!==evidence.raw)throw Error('Original PvP checkpoint changed');
      localStorage.removeItem(evidence.key);
      if(localStorage.getItem(evidence.key)!==null)throw Error('Original PvP checkpoint could not be cleared');
      lastFinishedBattleCleanup={status:'MANUAL_STALE_PVP_ACKNOWLEDGED_NOT_NATIVE_CLOSE_PROOF',at:t,archiveKey};
      pvpMessage='Stale PvP checkpoint acknowledged manually; PvP remains OFF';
      state.running=false;state.phase='OFF';
      if(auto){state.message='Stale PvP hold cleared automatically (battle verified idle); E1 resumes on its own.';log('AUTO_STALE_PVP_ACKNOWLEDGED',{hero:evidence.hero,map:evidence.map});render();return {status:'AUTO_ACKNOWLEDGED'};}
      state.message='Stale PvP hold acknowledged. Manual Stop preserved. If death exclusion remains, use Relog > Verify recovered character, then press Start manually.';
      log('MANUAL_STALE_PVP_ACKNOWLEDGED',{hero:evidence.hero,map:evidence.map,archived:true});
      render();return {status:'MANUAL_ACKNOWLEDGED_STOP_RETAINED'};
    }catch(error){
      const row=sched.deathBlocked?.[evidence.hero];
      if(row&&row.pvpCleanupPending===false){row.pvpCleanupPending=true;schedPersist();}
      state.message='PvP manual review failed: '+String(error?.message||error).slice(0,100)+'; keep Stop and Copy debug';
      render();return {status:'STORAGE_OR_EVIDENCE_HOLD'};
    }
  }
  // v.78: clear an orphaned PvP checkpoint by itself once the battle has been verified idle on every check for 90 s (two checks 1 s+ apart at minimum).
  let autoPvpIdleSince=0,autoPvpFirst=null,autoPvpOk=0;
  let autoPvpInfo={reason:'not run yet',ok:0,sinceMin:0,lastReason:''};
  function autoStalePvpReview(){
    const reset=()=>{autoPvpIdleSince=0;autoPvpFirst=null;autoPvpOk=0;};
    if(state.phase!=='PVP_REVIEW'||!orphanedPvpRecovery(preferenceScope())){reset();return;}
    const ev=stalePvpRecoveryEvidence(true),t=now();
    autoPvpInfo={lastReason:autoPvpInfo.lastReason,reason:ev.ok?'OK':String(ev.reason||'?'),ok:autoPvpOk,sinceMin:autoPvpIdleSince?Math.round((t-autoPvpIdleSince)/6000)/10:0,at:t};
    if(!ev.ok&&autoPvpInfo.reason!==autoPvpInfo.lastReason){autoPvpInfo.lastReason=autoPvpInfo.reason;log('AUTO_PVP_REVIEW_WAIT',{reason:autoPvpInfo.reason});}
    if(!ev.ok){
      // At high ping tickSuccess flaps false now and then: that alone must not restart the 90 s wait. Any other failure does.
      if(/^Native game\/health not fully settled/.test(String(ev.reason||''))&&autoPvpIdleSince)return;
      reset();return;
    }
        // v.84: the evidence itself (battle idle, alive, no movement/trade/lock) is the proof; clear on the first good check.
    autoPvpOk++;
    reset();
    stalePvpClear(ev,t,true);
  }
  let pvpSettings=null,pvpSettingsError=null,pvpNextScan=0,pvpNextAdmission=0;
  const PVP_SCAN_MS=1000,PVP_ADMISSION_GAP_MS=30000;
  const pvpToggleKey=s=>`ABBY_E1_PVP_AUTO_V1:${s.world}:${s.account}`;
  function readPvpSettings(scope){
    if(!scope)throw Error('Character identity unavailable');
    const toggleRaw=localStorage.getItem(pvpToggleKey(scope));
    const namesRaw=localStorage.getItem(pvpConfigKey(scope));
    const riskRaw=localStorage.getItem(pvpAutoRiskKey(scope));
    const risk=JSON.parse(riskRaw);
    if(riskRaw!==null&&(!risk||risk.schema!==1||risk.account!==scope.account||risk.world!==scope.world||
       risk.policy!=='REPEATED_PVP_ABSENT_LOGOUT_V1'||typeof risk.accepted!=='boolean'))
      throw Error('Invalid automatic logout-risk consent');
    const toggle=JSON.parse(toggleRaw),row=JSON.parse(namesRaw);
    if(toggleRaw!==null&&(!toggle||toggle.schema!==1||toggle.account!==scope.account||toggle.world!==scope.world||typeof toggle.enabled!=='boolean'))
      throw Error('Invalid Automatic PvP preference');
    if(namesRaw!==null&&(!row||Object.keys(row).sort().join('|')!=='account|character|names|schema|world'||row.schema!==1||!pvpSameScope(row,scope)||
       !Array.isArray(row.names)||!row.names.every(n=>typeof n==='string')||
       JSON.stringify(pvpParseNames(row.names.join('\n')))!==JSON.stringify(row.names)))
      throw Error('Invalid exact-name list');
    if(localStorage.getItem(pvpToggleKey(scope))!==toggleRaw||localStorage.getItem(pvpConfigKey(scope))!==namesRaw||
       localStorage.getItem(pvpAutoRiskKey(scope))!==riskRaw||
       !pvpSameScope(scope,pvpScopeNow()))throw Error('PvP settings changed during read');
    return {scope,toggleRaw,namesRaw,riskRaw,automaticRiskAccepted:risk?.accepted===true,enabled:toggle?.enabled===true,names:row?.names??[]};
  }
  function samePvpSettings(a,b){
    return !!a&&!!b&&pvpSameScope(a.scope,b.scope)&&a.toggleRaw===b.toggleRaw&&a.namesRaw===b.namesRaw&&a.riskRaw===b.riskRaw;
  }
  function refreshPvpSettings(){
    try{
      const scope=pvpScopeNow();
      let s=readPvpSettings(scope);
      // v0.3.17.8: the repeated-PvP logout-risk consent is accepted once automatically the first time
      // it is missing (it has to be clicked otherwise). An explicit Revoke is stored as accepted:false
      // and is never overridden.
      if(s.riskRaw===null&&scope){
        const raw=JSON.stringify({schema:1,account:scope.account,world:scope.world,
          policy:'REPEATED_PVP_ABSENT_LOGOUT_V1',accepted:true});
        localStorage.setItem(pvpAutoRiskKey(scope),raw);
        if(localStorage.getItem(pvpAutoRiskKey(scope))===raw){log('PVP_RISK_AUTO_ACCEPTED',{account:scope.account});s=readPvpSettings(scope);}
      }
      pvpSettings=s;pvpSettingsError=null;
    }
    catch(e){pvpSettings=null;pvpSettingsError=e.message;}
  }
  function editPvpSettings(event,button,shown,operation,name){
    if(!pvpTrusted(event,button))return;
    let writeAttempted=false;
    try{
      const current=readPvpSettings(pvpScopeNow());
      if(!samePvpSettings(current,shown))throw Error('Settings changed; review before editing');
      const scope=current.scope;
      if(operation==='risk'){
        const raw=JSON.stringify({schema:1,account:scope.account,world:scope.world,
          policy:'REPEATED_PVP_ABSENT_LOGOUT_V1',accepted:!current.automaticRiskAccepted});
        if(current.automaticRiskAccepted&&!standalonePvp.report().encounter?.finishObserved)standalonePvp.stop();
        writeAttempted=true;
        localStorage.setItem(pvpAutoRiskKey(scope),raw);
        if(localStorage.getItem(pvpAutoRiskKey(scope))!==raw)throw Error('Logout-risk consent save uncertain');
      }else if(operation==='toggle'){
        const raw=JSON.stringify({schema:1,account:scope.account,world:scope.world,enabled:!current.enabled});
        if(current.enabled&&!standalonePvp.report().encounter?.finishObserved)standalonePvp.stop();
        writeAttempted=true;
        localStorage.setItem(pvpToggleKey(scope),raw);
        if(localStorage.getItem(pvpToggleKey(scope))!==raw)throw Error('PvP toggle save uncertain');
      }else{
        if(!pvpSettingsMutable())throw Error('Wait for encounter cleanup before editing the list');
        if(!name||name.includes('\n')||name.includes('\r')||pvpParseNames(name).length!==1)throw Error('Enter one exact player name');
        if(operation==='add'&&current.names.includes(name))throw Error('Name already on the list');
        const names=operation==='add'?[...current.names,name]:current.names.filter(n=>n!==name);
        pvpParseNames(names.join('\n'));
        const raw=JSON.stringify({schema:1,...scope,names});
        writeAttempted=true;
        localStorage.setItem(pvpConfigKey(scope),raw);
        if(localStorage.getItem(pvpConfigKey(scope))!==raw)throw Error('Player list save uncertain');
        if(operation==='add')pvpUi.input.value='';
      }
      if(!pvpSameScope(scope,pvpScopeNow()))throw Error('Character changed during save');
      refreshPvpSettings();pvpMessage='';pvpNextScan=0;
    }catch(e){
      // An uncertain toggle write must not turn a failed GUI operation into authorization.
      if(writeAttempted)pvpWriteUncertain=true;
      refreshPvpSettings();pvpMessage=e.message;
    }
    renderPvpGui();
  }
  let pvpWriteUncertain=false;
  function pvpStatusReason(reason){
    if(reason==='NO_ELIGIBLE_EXACT_NEARBY_PLAYER')return 'Waiting for eligible player';
    if(reason==='E1_PRIORITY_OR_NOT_IDLE')return 'E1 has priority or is busy';
    return 'Blocked · '+reason;
  }
  // An attack whose reply arrived but which never opened a battle (target left, map refused it) leaves the sealed module in
  // HOLD forever, which also blocks E1 hunting. Retire that dead port once the game is verifiably idle.
  let pvpHoldSince=0;
  function pvpTimeoutRecover(){
    const r=standalonePvp.report();
    // A PvP hold that left nothing installed (no battle, nothing in flight) only blocks E1 hunting and AFK movement: clear it after 20 s.
    // Examples: the open-battle timeout, or a safety check that failed for a moment (e.g. the inactivity overlay appeared during the attack).
    if(r.phase!=='HOLD'||!/^(NATIVE_BATTLE_OPEN_TIMEOUT|CALLBACK_SAFETY_HOLD_[A-Za-z]+|SAFETY_HOLD_[A-Za-z]+)$/.test(String(r.reason||''))){pvpHoldSince=0;return;}
    const e=E(),t=now();
    if(!pvpHoldSince)pvpHoldSince=t;
    if(t-pvpHoldSince<20000)return;
    if(r.effectsInstalled||r.encounter?.inFlightUncancelable||Number(r.encounter?.initializations)>0||r.encounter?.finishObserved)return;
    const hp=e?.hero?.d?.warrior_stats?.hp??e?.hero?.d?.hp;
    if(e?.allInit!==true||e?.dead!==false||!Number.isFinite(Number(hp))||Number(hp)<=0)return;
    if(e?.battle?.show!==false||Object.keys(e.battle?.warriorsList??{unknown:true}).length)return;
    if(state.pending||state.movement)return;
    try{standalonePvp.stop?.();}catch{}
    pvpLastTrial=r;standalonePvp=ABBYE1NativePvp({enabled:false});pvpRelayOwner=null;pvpHoldSince=0;
    pvpNextScan=t+PVP_SCAN_MS;
    log('PVP_TIMEOUT_RECOVERED',{reason:r.reason,attackTransports:r.counts?.attackTransports});
  }
  function automaticPvpTick(){
    try{pvpTimeoutRecover();}catch{}
    const t=now();
    if(t<pvpNextScan)return;
    pvpNextScan=t+PVP_SCAN_MS;
    // tickSuccess is false for the whole round trip of every request, so on a high ping it is true only briefly.
    // Do not burn the 1 s scan on a false sample: re-check every 100 ms and admit on the first true one.
    if(E()?.allInit===true&&E()?.tickSuccess===false&&pvpSettings?.enabled){pvpTickFalse++;pvpNextScan=t+50;if(!pvpLastAdmit||t-pvpLastAdmit.at>3000)pvpMessage='Waiting for the game tick (high ping)';pvpLogAdmit();return;}
    if(E()?.tickSuccess===true)pvpTickTrue++;
    refreshPvpSettings();
    admitPvp(pvpSettings);
    pvpLastAdmit={at:t,msg:pvpMessage,phase:state.phase,running:state.running,movement:!!state.movement,pending:!!state.pending};
    if(pvpLastAdmit.msg!==pvpLastAdmitLogged){pvpLastAdmitLogged=pvpLastAdmit.msg;log('PVP_ADMIT_RESULT',pvpLastAdmit);}
    pvpLogAdmit();
  }
  let pvpLastLogged='',pvpLastLoggedAt=0,pvpTickFalse=0,pvpTickTrue=0;
  let pvpLastAdmit=null,pvpLastAdmitLogged='';
  function pvpLogAdmit(){
    const t=now();
    // The two routine waiting messages alternate every second at high ping and used to flood the event log; they only log on the 20 s heartbeat.
    const noisy=m=>m==='Waiting for the game tick (high ping)'||m==='Waiting for ready E1 camp';
    if((pvpMessage!==pvpLastLogged&&!noisy(pvpMessage))||t-pvpLastLoggedAt>20000){
      pvpLastLogged=pvpMessage;pvpLastLoggedAt=t;
      log('PVP_ADMIT',{msg:pvpMessage,tickTrueSamples:pvpTickTrue,tickFalseSamples:pvpTickFalse});
    }
  }
  // Dedicated fast poller: the main hunter tick is too slow to catch the short window in which tickSuccess is true at high ping.
  setInterval(()=>{try{if(destroyed||!pvpSettings?.enabled||e2Active())return;automaticPvpTick();}catch{}},60);
  function consentToOnePvp(event,button){
    if(!pvpTrusted(event,button)||pvpConsent)return;
    try{
      const settings=readPvpSettings(pvpScopeNow());
      if(!samePvpSettings(settings,pvpUi.shown))throw Error('Settings changed; review before authorizing');
      if(!settings.enabled||settings.names.length!==1)throw Error('Enable PvP and save exactly one opponent');
      admitPvp(settings,settings.names[0]);
    }catch(error){pvpMessage=pvpStatusReason(error.message);}
    renderPvpGui();
  }
  function admitPvp(settings,consentedName=null){
    const t=now(),old=standalonePvp.report();
    if(orphanedPvpRecovery(preferenceScope())||consentedName&&(pvpConsent||!pvpSettingsMutable()))return;
    if(pvpRelayHeld())return;
    if(sched.switching||sched.failedSwitch){pvpMessage='Waiting for relog resolution';return;}
    if(!settings?.enabled||pvpWriteUncertain||!pvpSettingsMutable()||
       old.encounter&&!old.encounter.closedByCleanup&&old.phase!=='COMPLETE')return;
    if(!state.running||planningMode!=='single'){pvpMessage='Waiting for ready E1 camp';return;}
    if(!settings.names.length){pvpMessage='Waiting for exact-name targets';return;}
    if(t<pvpNextAdmission){pvpMessage='Waiting for encounter cooldown';return;}
    const names=consentedName?[consentedName]:settings.names;
    try{
      if(location.protocol!=='https:')throw Error('HTTPS_REQUIRED');
      const initial=standalonePvpFrame({action:true});
      if(initial.e1Due||initial.e1Visible){pvpMessage='E1 has priority';return;}
      const useAutomaticRisk=!consentedName&&settings.automaticRiskAccepted&&initial.nativePending===null;
      if(!consentedName&&!useAutomaticRisk&&initial.nativePending!==false)throw Error('NATIVE_PENDING · '+initial.nativePendingEvidence.holdReasons.join(', '));
      if(initial.nativeReady!==true)throw Error('NATIVE_READINESS_HOLD');
      if(initial.huntingIdle!==true){pvpMessage='Waiting for idle E1 camp';return;}
      if(E()?.map?.d?.pvp!==2)throw Error('MAP_PVP_NOT_ALLOWED_OR_UNKNOWN');
      pvpCompatibilityReport=ABBY_PVP_COMPAT.audit(PAGE);
      if(pvpCompatibilityReport.status!=='REVIEWED_METHOD_SHAPES_NOT_AUTHORITY')throw Error('NATIVE_COMPATIBILITY_HOLD');
      // Reserve the single existing native port against relog before probing.
      const engine=E(),binding=preferenceScope();
      if(!binding||pvpRelayOwner||sched.switching||sched.failedSwitch)return;
      const owner={binding,engine,hero:engine.hero,communication:engine.communication,battle:engine.battle,port:null};
      pvpRelayOwner=owner;
      try{
      for(const name of names){
        const risk=consentedName||useAutomaticRisk?ABBYE1OwnAltLogoutRisk({initialFrame:initial,opponentName:name,clock:now}):null;
        const port=ABBYE1NativePvp({enabled:true,page:PAGE,engine:E(),exactNames:[name],pins:ABBY_PVP_PINS,
          verifyBody:ABBY_PVP_COMPAT.matches,clock:now,
          onCorrelated:(identity,target)=>recordOwnedPvp(owner,identity,target),
          ...(risk?{armDeadline:risk.armUntil,logoutRiskPolicy:(frame,options)=>{
            const decision=risk.admit(frame,options);
            return useAutomaticRisk?{...decision,policy:'REPEATED_PVP_ABSENT_LOGOUT_V1'}:decision;
          },logoutRiskRevoker:risk.revoke}:{}),
          readFrame:options=>{
            const frame=standalonePvpFrame(options);
            try{
              if(pvpRelayOwner!==owner||orphanedPvpRecovery(preferenceScope())||sched.switching||sched.failedSwitch||
                 pvpWriteUncertain||!samePvpSettings(settings,readPvpSettings(pvpScopeNow())))frame.manualStop=true;
            }catch{frame.manualStop=true;}
            return frame;
          }});
        const ready=port.probe();
        if(!ready.ready){
          pvpMessage=pvpStatusReason(ready.reason);
          if(ready.reason==='NO_ELIGIBLE_EXACT_NEARBY_PLAYER')continue;
          return;
        }
        if(consentedName)pvpConsent=risk;
        pvpNextAdmission=t+PVP_ADMISSION_GAP_MS;
        if(old.enabled)pvpLastTrial=old;
        standalonePvp.stop();standalonePvp=port;owner.port=port;
        pvpMessage='PvP in progress';return;
      }
      }finally{if(!owner.port&&pvpRelayOwner===owner)pvpRelayOwner=null;}
    }catch(e){pvpMessage=pvpStatusReason(e.message);}
  }
  function standalonePvpReview(){
    const r=standalonePvp.report();
    return {...r,buildVersion:'0.3.16.21',buildMode:'PERSISTENT_AUTO_PVP_EXPLICIT_LOGOUT_CONSENT',
      automaticPreference:pvpSettings?.enabled??null,settingsIssue:pvpSettingsError,settingsWriteUncertain:pvpWriteUncertain,
      message:pvpMessage,lastAdmit:pvpLastAdmit,tickTrueSamples:pvpTickTrue,tickFalseSamples:pvpTickFalse,configuredNameCount:pvpSettings?.names.length??0,
      livePvpEnabled:r.enabled===true&&!['STOPPED','COMPLETE','HOLD'].includes(r.phase),
      nativePendingEvidence:pvpLastPendingEvidence,movementEvidence:pvpLastMovementEvidence,
      compatibility:pvpCompatibilityReport,previousTrial:pvpLastTrial,
      manualLogoutConsent:pvpConsent?.report()??null,
      automaticLogoutConsent:pvpSettings?.automaticRiskAccepted??null,
      logoutCoverage:'UNOBSERVED_INITIATION_REMAINS_POSSIBLE',relogReserved:!!pvpRelayOwner,
      reservationPhase:pvpRelayOwner?.port?.report().phase??null,
      recoveryCleanupPending:schedDeathBlocked(heroId())&&sched.deathBlocked[heroId()]?.pvpCleanupPending===true};
  }
  function renderPvpGui(){
    if(!pvpUi||pvpUi.box.hidden)return;
    const policy=accountRunPolicy(),r=standalonePvp.report(),settings=pvpSettings;
    const stopped=policy.stopped===true||manualStopped||explicitCharacterStop;
    const mode=stopped?'STOPPED':!settings?'UNKNOWN':settings.enabled?'ON':'OFF';
    const active=r.enabled&&!['STOPPED','COMPLETE','HOLD'].includes(r.phase);
    const reason=pvpSettingsError||(!policy.known?policy.reason:null)||
      (pvpWriteUncertain?'Settings save uncertain; PvP suspended on this page':null)||
      (r.phase==='HOLD'?pvpStatusReason(r.reason):active?(r.encounter?.observationStatus?pvpMessage:'PvP in progress'):r.phase==='COMPLETE'&&settings?.enabled?'Battle completed':pvpMessage);
    const text=mode+(reason?' · '+reason:'');
    if(pvpUi.status.textContent!==text)pvpUi.status.textContent=text;
    pvpUi.status.setAttribute('data-mode',mode);
    const toggleText=settings?settings.enabled?'ON':'OFF':'UNKNOWN';
    if(pvpUi.toggle.textContent!==toggleText){
      pvpUi.toggle.textContent=toggleText;
      pvpUi.toggle.setAttribute('aria-checked',settings?.enabled===true?'true':'false');
    }
    pvpUi.toggle.disabled=!settings||pvpWriteUncertain;
    const riskText=settings?.automaticRiskAccepted?'Revoke automatic logout-risk consent':'Accept unknown logout risk for repeated PvP';
    if(pvpUi.risk.textContent!==riskText)pvpUi.risk.textContent=riskText;
    pvpUi.risk.disabled=!settings||pvpWriteUncertain;
    pvpUi.add.disabled=!settings||!pvpSettingsMutable();
    pvpUi.consentRow.hidden=stopped||!policy.known||!settings?.enabled||settings.names.length!==1;
    pvpUi.consent.disabled=!!pvpConsent||pvpWriteUncertain||!pvpSettingsMutable();
    const rendered=pvpUi.shown;
    if(!settings&&!rendered||samePvpSettings(settings,rendered))return;
    pvpUi.shown=settings;
    pvpUi.list.replaceChildren();
    for(const name of settings?.names??[]){
      const row=document.createElement('div'),label=document.createElement('span'),remove=document.createElement('button');
      row.className='abby-line abby-player';remove.className='abby-remove';
      label.textContent=name;remove.textContent='Remove '+name;remove.title=remove.textContent;
      remove.setAttribute('aria-label',remove.textContent);
      remove.onclick=event=>editPvpSettings(event,remove,settings,'remove',name);
      row.append(label,remove);pvpUi.list.append(row);
    }
  }
  function mountPvpGui(parent){
    const box=document.createElement('section'),toggle=document.createElement('button'),input=document.createElement('input'),
      add=document.createElement('button'),list=document.createElement('div'),status=document.createElement('div');
    box.id='abby-e1-pvp-panel';box.hidden=true;input.id='abby-e1-pvp-name';
    toggle.className='abby-switch';status.className='abby-status';status.setAttribute('role','status');
    toggle.setAttribute('role','switch');toggle.setAttribute('aria-label','Automatic PvP');
    input.placeholder='Exact player name';input.maxLength=64;input.setAttribute('aria-label','Exact player name');
    add.textContent='+ Add';add.setAttribute('aria-label','Add player');
    list.id='abby-e1-pvp-players';status.id='abby-e1-pvp-status';
    toggle.onclick=event=>editPvpSettings(event,toggle,pvpUi.shown,'toggle');
    add.onclick=event=>editPvpSettings(event,add,pvpUi.shown,'add',input.value);
    const consentRow=document.createElement('div'),warning=document.createElement('div'),consent=document.createElement('button');
    consentRow.hidden=true;warning.textContent='When the logout marker is absent, ABBY cannot rule out pending logout. This button accepts that risk for one encounter with the sole listed player, on this page only.';
    consent.textContent='Accept unknown logout risk · arm one encounter';
    consent.onclick=event=>consentToOnePvp(event,consent);
    consentRow.append(warning,consent);
    const riskNotice=document.createElement('div'),risk=document.createElement('button');
    riskNotice.textContent='With logout unobservable, a native logout may already be pending. Accepting allows repeated automatic attacks while PvP is ON, including after F5. Revoke at any time.';
    risk.onclick=event=>editPvpSettings(event,risk,pvpUi.shown,'risk');
    pvpUi={box,toggle,input,add,list,status,consentRow,consent,risk,shown:null};
    const top=abbyUi('div','abby-line'),intro=abbyUi('div'),players=abbyUi('section','abby-section'),
      entry=abbyUi('div','abby-entry'),riskSection=abbyUi('section','abby-section'),
      riskTitle=abbyUi('h3','abby-consent-title'),riskActions=abbyUi('div','abby-consent-actions'),
      statusRow=abbyUi('div','abby-line abby-status-row');
    intro.append(abbyUi('h3','','Automatic PvP'),abbyUi('p','abby-muted','Attack saved eligible players'));
    top.append(intro,toggle);
    list.className='abby-players';entry.append(input,add);players.append(abbyUi('h3','','Players to attack'),list,entry);
    riskTitle.append(abbyUi('span','abby-icon abby-shield'),abbyUi('span','','Logout risk consent'));
    riskNotice.className='abby-muted';
    riskNotice.textContent='Logout may already be pending when the marker is absent. Opt in to repeated PvP, including after F5, or revoke anytime.';
    warning.textContent='One encounter · this page only';
    consentRow.className='abby-consent-once';consent.title=warning.textContent;
    riskActions.append(risk,consentRow);riskSection.append(riskTitle,riskNotice,riskActions);
    statusRow.append(abbyUi('h3','','Status'),status);
    box.append(top,players,statusRow,abbyUi('p','abby-muted abby-note','E1 priority · No chasing · Global Stop overrides PvP'));
    parent.append(box);return box;
  }

  // Per-profile identity, camp tiles and attack checkpoints are isolated.
  // Preserve the proven Karhu engine; Queen is a separately selected candidate.
  const BASE = Object.freeze({
    tickMs: 50, stableMs: 50, reactionMinMs: 10, reactionMaxMs: 80,
    verificationClearStableMs: 1200,
    retryAfterMs: 3000, maxRequestsPerAppearance: 2, despawnConfirmMs: 1200,
    restoredAbsenceMs: 3000, resultGraceMs: 900, cooldownMs: 1100,
    movementTimeoutMs: 12000, afkClearTimeoutMs: 12000, afkMinimumSeconds: 8
  });
  // Only user-selected E1 candidates belong in future revisions.
  // Profile identities are saved per character ID. A selected spawn may be reused by that character.
  // Karhu and Queen have real supervised combat evidence. Four additional map IDs,
  // names/levels/spawns were cross-checked against MargoWorld's map and elite lists,
  // but have not been validated in the live client on Luvia.
  // They require manual travel, adjacent camp verification, and supervised testing.
  const DEFAULT_PROFILES = Object.freeze([
    Object.freeze({
      map: 583, mapName: 'Grota Malowanej Śmierci', name: 'Karhu', level: 22,
      spawn: Object.freeze({x:21,y:8}), heroName: 'Kinnaalur'
    }),
    Object.freeze({
      map: 2783, mapName: 'Mrowisko p.2', name: 'Mrówcza Królowa', level: 22,
      spawn: Object.freeze({x:18,y:12}), heroName: 'Kinnaalur'
    }),
    Object.freeze({
      map: 3742, mapName: 'Przeklęty Zamek - komnata', name: 'Astratus', level: 20,
      spawn: Object.freeze({x:8,y:7}), heroName: 'Kinnaalur'
    }),
    Object.freeze({
      map: 4798, mapName: 'Jama Kocich Ślepi', name: 'Tigrios', level: 22,
      spawn: Object.freeze({x:14,y:7}), heroName: 'Kinnaalur'
    }),
    Object.freeze({
      map: 2521, mapName: 'Siedlisko Nietoperzy p.3 - sala 2', name: 'Paladyński Apostata', level: 25,
      spawn: Object.freeze({x:12,y:9}), heroName: 'Kinnaalur'
    }),
    Object.freeze({
      map: 5735, mapName: 'Przeklęta Strażnica p.2', name: 'Cerber', level: 30,
      spawn: Object.freeze({x:18,y:14}), heroName: 'Kinnaalur'
    })
,
    // Imported ONLY from user's ABBY E1 Osada v0.6.11 original config.
    // Levels 28 are provisional catalogue values; source didn't contain live levels.
    // These locations are NOT automatically activated in any preset.
    Object.freeze({map:1285,mapName:'Osada Mulusów',name:'Zulu Furla',level:28,
      spawn:Object.freeze({x:23,y:42}),heroName:'Kinnaalur'}),
    Object.freeze({map:1285,mapName:'Osada Mulusów',name:'Mula Furla',level:28,
      spawn:Object.freeze({x:30,y:59}),heroName:'Kinnaalur'}),
    Object.freeze({map:1285,mapName:'Osada Mulusów',name:'Nuna Furla',level:28,
      spawn:Object.freeze({x:61,y:40}),heroName:'Kinnaalur'}),
    Object.freeze({map:1267,mapName:"Dzikie Pagórki",name:"Zulu Furla",level:28,spawn:Object.freeze({"x":59,"y":19}),heroName:"Kinnaalur"}),
    Object.freeze({map:1267,mapName:"Dzikie Pagórki",name:"Mula Furla",level:28,spawn:Object.freeze({"x":59,"y":91}),heroName:"Kinnaalur"}),
    Object.freeze({map:1267,mapName:"Dzikie Pagórki",name:"Nuna Furla",level:28,spawn:Object.freeze({"x":3,"y":33}),heroName:"Kinnaalur"}),
    Object.freeze({map:4,mapName:"Przełęcz Łotrzyków",name:"Herszt rozbójników",level:32,spawn:Object.freeze({"x":51,"y":77}),heroName:"Kinnaalur"}),
    Object.freeze({map:2317,mapName:"Namiot Bandytów",name:"Herszt rozbójników",level:32,spawn:Object.freeze({"x":8,"y":4}),heroName:"Kinnaalur"}),
    Object.freeze({map:725,mapName:"Las Goblinów",name:"Zakuty goblin",level:35,spawn:Object.freeze({"x":4,"y":49}),heroName:"Kinnaalur"}),
    Object.freeze({map:726,mapName:"Morwowe Przejście",name:"Zakuty goblin",level:35,spawn:Object.freeze({"x":6,"y":47}),heroName:"Kinnaalur"}),
    Object.freeze({map:1665,mapName:"Pieczara Niepogody p.2 - sala 1",name:"Nocny Puff",level:38,spawn:Object.freeze({"x":19,"y":19}),heroName:"Kinnaalur"}),
    Object.freeze({map:705,mapName:"Zapomniany Grobowiec p.5",name:"Dowódca Ghuli",level:42,spawn:Object.freeze({"x":52,"y":54}),heroName:"Kinnaalur"}),
    Object.freeze({map:3402,mapName:"Polana Ścierwojadów",name:"Dowódca Ghuli",level:42,spawn:Object.freeze({"x":37,"y":20}),heroName:"Kinnaalur"}),
    Object.freeze({map:156,mapName:"Krasowa Pieczara p.3",name:"Wilcza Jagoda",level:44,spawn:Object.freeze({"x":25,"y":25}),heroName:"Kinnaalur"}),
    Object.freeze({map:4547,mapName:"Wilcza Skarpa",name:"Wilcza Jagoda",level:44,spawn:Object.freeze({"x":43,"y":47}),heroName:"Kinnaalur"}),
    Object.freeze({map:2538,mapName:"Wilcza Nora p.2",name:"Wilcza Paszcza",level:44,spawn:Object.freeze({"x":19,"y":17}),heroName:"Kinnaalur"}),
    Object.freeze({map:4547,mapName:"Wilcza Skarpa",name:"Wilcza Paszcza",level:44,spawn:Object.freeze({"x":50,"y":77}),heroName:"Kinnaalur"}),
    Object.freeze({map:126,mapName:"Stare Wyrobisko p.4",name:"Krogor",level:50,spawn:Object.freeze({"x":22,"y":9}),heroName:"Kinnaalur"}),
    Object.freeze({map:120,mapName:"Świszcząca Grota p.4",name:"Thowar",level:50,spawn:Object.freeze({"x":11,"y":5}),heroName:"Kinnaalur"}),
    Object.freeze({map:5396,mapName:"Kopalnia Kapiącego Miodu p.1 - sala 2",name:"Nieżłopka wątpia",level:60,spawn:Object.freeze({"x":52,"y":8}),heroName:"Kinnaalur"}),
    Object.freeze({map:5398,mapName:"Kopalnia Kapiącego Miodu p.2 - sala 2",name:"Nieżłopka wątpia",level:60,spawn:Object.freeze({"x":11,"y":10}),heroName:"Kinnaalur"}),
    Object.freeze({map:5399,mapName:"Kopalnia Kapiącego Miodu p.3",name:"Nieżłopka wątpia",level:60,spawn:Object.freeze({"x":31,"y":26}),heroName:"Kinnaalur"}),
    Object.freeze({map:200,mapName:"Pieczara Szaleńców - sala 2",name:"Bazyliszek Mroku",level:63,spawn:Object.freeze({"x":56,"y":42}),heroName:"Kinnaalur"}),
    Object.freeze({map:202,mapName:"Pieczara Szaleńców - sala 4",name:"Bazyliszek Mroku",level:63,spawn:Object.freeze({"x":17,"y":38}),heroName:"Kinnaalur"}),
    Object.freeze({map:333,mapName:"Wioska Gnolli",name:"Tarrol Agze",level:65,spawn:Object.freeze({"x":32,"y":33}),heroName:"Kinnaalur"}),
    Object.freeze({map:3300,mapName:"Czeluść Ognistej Pożogi",name:"Tarrol Agze",level:65,spawn:Object.freeze({"x":73,"y":4}),heroName:"Kinnaalur"}),
    Object.freeze({map:6546,mapName:"Mrówcza Kolonia p.4 - królewskie gniazdo",name:"Mrówka Królowa",level:67,spawn:Object.freeze({"x":33,"y":25}),heroName:"Kinnaalur"}),
    Object.freeze({map:6628,mapName:"Zdradzieckie Przejście p.1",name:"Tollok Vitez",level:72,spawn:Object.freeze({"x":57,"y":66}),heroName:"Kinnaalur"}),
    Object.freeze({map:6631,mapName:"Głębokie Skałki p.2",name:"Tollok Vitez",level:72,spawn:Object.freeze({"x":40,"y":25}),heroName:"Kinnaalur"}),
    Object.freeze({map:6612,mapName:"Świątynia Andarum - biblioteka",name:"Selder",level:76,spawn:Object.freeze({"x":32,"y":26}),heroName:"Kinnaalur"}),
    Object.freeze({map:6613,mapName:"Świątynia Andarum - magazyn p.1",name:"Zarządca magazynu",level:77,spawn:Object.freeze({"x":15,"y":47}),heroName:"Kinnaalur"}),
    Object.freeze({map:6613,mapName:"Świątynia Andarum - magazyn p.1",name:"Łowca Skór",level:77,spawn:Object.freeze({"x":83,"y":45}),heroName:"Kinnaalur"}),
    Object.freeze({map:6619,mapName:"Erem Czarnego Słońca p.3",name:"Duchowy Pożeracz",level:80,spawn:Object.freeze({"x":18,"y":24}),heroName:"Kinnaalur"}),
    Object.freeze({map:6621,mapName:"Erem Czarnego Słońca p.4 - sala 2",name:"Duchowy Pożeracz",level:80,spawn:Object.freeze({"x":6,"y":26}),heroName:"Kinnaalur"}),
    Object.freeze({map:6618,mapName:"Erem Czarnego Słońca p.2",name:"Mnich Czarnego Uroku",level:80,spawn:Object.freeze({"x":18,"y":7}),heroName:"Kinnaalur"}),
    Object.freeze({map:6620,mapName:"Erem Czarnego Słońca p.4 - sala 1",name:"Mnich Czarnego Uroku",level:80,spawn:Object.freeze({"x":28,"y":11}),heroName:"Kinnaalur"}),
    Object.freeze({map:6771,mapName:"Labirynt Margorii",name:"Krasnoludzki eksplorator",level:86,spawn:Object.freeze({"x":36,"y":45}),heroName:"Kinnaalur"}),
    Object.freeze({map:6773,mapName:"Margoria",name:"Stalowa Twarz",level:86,spawn:Object.freeze({"x":33,"y":81}),heroName:"Kinnaalur"}),
    Object.freeze({map:849,mapName:"Labirynt Wyklętych p.2 - sala 2",name:"Berog Astron",level:88,spawn:Object.freeze({"x":33,"y":30}),heroName:"Kinnaalur"}),
    Object.freeze({map:6776,mapName:"Ślepe Wyrobisko",name:"Istota cienia",level:88,spawn:Object.freeze({"x":58,"y":49}),heroName:"Kinnaalur"}),
    Object.freeze({map:6776,mapName:"Ślepe Wyrobisko",name:"Istota cienia",level:88,spawn:Object.freeze({"x":12,"y":5}),heroName:"Kinnaalur"}),
    Object.freeze({map:701,mapName:"Sosnowe Odludzie",name:"Strażnik kniei",level:92,spawn:Object.freeze({"x":5,"y":32}),heroName:"Kinnaalur"}),
    Object.freeze({map:3759,mapName:"Wzgórze Płaczek",name:"Brzeginia",level:93,spawn:Object.freeze({"x":34,"y":19}),heroName:"Kinnaalur"}),
    Object.freeze({map:3764,mapName:"Płacząca Grota - sala Lamentu",name:"Brzeginia",level:93,spawn:Object.freeze({"x":9,"y":7}),heroName:"Kinnaalur"}),
    Object.freeze({map:246,mapName:"Złowrogie Bagna",name:"Rdzawy wyziew",level:97,spawn:Object.freeze({"x":87,"y":52}),heroName:"Kinnaalur"}),
    Object.freeze({map:339,mapName:"Gadzia Kotlina",name:"Rdzawy wyziew",level:97,spawn:Object.freeze({"x":16,"y":48}),heroName:"Kinnaalur"}),
  ]);
  const REGISTRY_KEY = `ABBY_E1_V0351_PROFILES:${location.hostname}`;
  const SELECTED_KEY = `ABBY_E1_V0351_SELECTED:${location.hostname}`;
  const OSADA_GROUP_ID = "__osada_mulusow_3_e1__";
  const PAGORKI_GROUP_ID = "__dzikie_pagorki_3_e1__";
  const builtInGroup = id => id===OSADA_GROUP_ID||id===PAGORKI_GROUP_ID;
  const groupMap = (id=activePresetId) => id===PAGORKI_GROUP_ID?1267:1285;
  const groupName = (id=activePresetId) => id===PAGORKI_GROUP_ID?"Dzikie Pagórki":"Osada Mulusów";
  const OSADA_NAMES = Object.freeze(["Zulu Furla","Mula Furla","Nuna Furla"]);
  const PRESETS_KEY = `ABBY_E1_V036_PRESETS:${location.hostname}`;
  function profileId(p){
    return [p.map,p.name.toLowerCase(),p.level,p.spawn.x,p.spawn.y,
      p.heroName.toLowerCase()].join('|');
  }
  function validateProfile(p){
    const ints=[p?.map,p?.level,p?.spawn?.x,p?.spawn?.y];
    const strs=[p?.name,p?.mapName,p?.heroName];
    return ints.every(Number.isSafeInteger)&&p.map>0&&p.level>0&&p.level<=1000&&
      p.spawn.x>=0&&p.spawn.x<=2000&&p.spawn.y>=0&&p.spawn.y<=2000&&
      strs.every(s=>typeof s==='string'&&s.trim().length>0&&s.length<=90);
  }
  function cleanProfile(p){
    if(!validateProfile(p))throw Error('Invalid E1 profile');
    return {map:p.map,mapName:p.mapName.trim(),name:p.name.trim(),level:p.level,
      spawn:{x:p.spawn.x,y:p.spawn.y},heroName:p.heroName.trim()};
  }
  function loadProfiles(){
    const defaults=DEFAULT_PROFILES.map(cleanProfile);
    try{
      const raw=localStorage.getItem(REGISTRY_KEY);
      if(raw===null)return defaults;
      const saved=JSON.parse(raw);
      // Registry historically contains the built-in entries plus custom additions.
      // A larger default roster must not invalidate legitimate saved profiles on F5.
      if(!Array.isArray(saved)||saved.length>DEFAULT_PROFILES.length+30)throw Error('Bad profile registry');
      const ids=new Set(defaults.map(profileId));
      for(const p of saved){
        const valid=cleanProfile(p),id=profileId(valid);
        if(!ids.has(id)){defaults.push(valid);ids.add(id);}
      }
    }catch(error){console.warn('[ABBY E1 v0.3.8] Profile registry unreadable; showing built-in profiles',error);}
    return defaults;
  }
  let profiles=loadProfiles();
  let selectedProfileId=null;
  try{selectedProfileId=localStorage.getItem(SELECTED_KEY);}catch(error){
    console.warn('[ABBY E1 v0.3.8] Selected-profile storage unreadable',error);
  }
  let profile=profiles.find(p=>profileId(p)===selectedProfileId)||profiles[0];
  let CFG=Object.freeze({...BASE,...profile,spawn:Object.freeze({...profile.spawn})});
  // PRESET DATA ONLY. Profiles are locations, not an obligation to visit every map.
  // A single preset selects one location. Circuit actions require manual Start in Osada.
  function loadPresets(){
    try{
      const raw=localStorage.getItem(PRESETS_KEY);
      if(raw===null)return [];
      const entries=JSON.parse(raw);
      if(!Array.isArray(entries)||entries.length>24)throw Error('Invalid presets list');
      const known=new Set(profiles.map(profileId)),ids=new Set();
      return entries.map(p=>{
        if(!p||p.schema!==1||typeof p.id!=='string'||!/^[a-z0-9_-]{1,60}$/i.test(p.id)||ids.has(p.id)||
          typeof p.name!=='string'||!p.name.trim()||p.name.length>60||
          !['single','circuit'].includes(p.mode)||!Array.isArray(p.locations)||p.locations.length>12||
          (p.mode==='single'&&p.locations.length!==1)||
          (p.mode==='circuit'&&p.locations.length<2)||
          new Set(p.locations).size!==p.locations.length||
          !p.locations.every(v=>typeof v==='string'&&known.has(v)))throw Error('Invalid preset record');
        ids.add(p.id);
        return {schema:1,id:p.id,name:p.name.trim(),mode:p.mode,locations:[...p.locations]};
      });
    }catch(err){console.warn('[ABBY v0.3.8] Presets unreadable; not editing them automatically',err);return [];}
  }
  let presets=loadPresets();
  let draftStops=[];
  let activePresetId=builtInGroup(selectedProfileId)?selectedProfileId:null;
  let planningMode=builtInGroup(selectedProfileId)?'circuit':'single';
  let circuitReadOnly={targetId:null,selectedAt:0,reason:'not inspected',warning:null};
  // Persist selection + run intent only. Never persist/restore an active movement road.
  const circuit={active:false,presetId:null,stopId:null,visitStart:0,
    stage:'OFF',road:null,goal:null,from:null,lastAt:0,lastPosition:null,campAnchor:null,legAt:0,
    visits:0,legs:0,arrivals:0,errors:0,rotationAt:0,boundHeroName:null,
    routeRetries:0,lagPausedAt:0,afkMove:null};
  const CIRCUIT_STALL_MS=7000, CIRCUIT_LEG_MS=35000;
  const OSADA_TIMER_LABELS=Object.freeze({
    'Zulu Furla':'[E] Zulu Furla','Mula Furla':'[E] Mula Furla','Nuna Furla':'[E] Nuna Furla'
  });
  function readTimerSeconds(name){
    const label=OSADA_TIMER_LABELS[name];if(!label)return null;
    try{
      const rows=[...document.querySelectorAll('.elite-timer-wnd .npc-list .row')];
      const row=rows.find(r=>r.querySelector('.name-val')?.textContent?.trim()===label);
      const value=row?.querySelector('.time-val')?.textContent?.trim()||'';
      if(!/^\d+:\d{2}:\d{2}$/.test(value))return null;
      const [h,m,s]=value.split(':').map(Number);
      if(m>59||s>59||h>999)return null;
      return h*3600+m*60+s;
    }catch{return null;}
  }
  // Built-in Osada group is one hunting choice, NOT three independent dropdown entries.
  // The three underlying profiles remain available only to the internal circuit engine.
  function builtInGroupPreset(id){
    if(!builtInGroup(id))return null;
    const map=groupMap(id);
    const stops=OSADA_NAMES.map(name=>profiles.find(p=>p.map===map&&p.name===name));
    if(stops.some(p=>!p))return null;
    return {schema:1,id,name:groupName(id)+' — 3 E1',mode:'circuit',locations:stops.map(profileId)};
  }
  function osadaGroupPreset(){return builtInGroupPreset(OSADA_GROUP_ID);}
  function currentCircuitPreset(){
    return builtInGroup(activePresetId)?builtInGroupPreset(activePresetId):
      presets.find(p=>p.id===activePresetId)||null;
  }
  function inspectCircuit(){
    const preset=currentCircuitPreset();
    if(planningMode!=='circuit'||!preset||preset.mode!=='circuit')
      return {enabled:false,actionAllowed:false,reason:'No circuit selected'};
    const stops=preset.locations.map(id=>profiles.find(p=>profileId(p)===id));
    const maps=[...new Set(stops.map(p=>p.map))];
    const supported=maps.length===1&&builtInGroup(activePresetId)&&maps[0]===groupMap()&&stops.every(p=>p.name in OSADA_TIMER_LABELS);
    const map=mapId(),currentPos=pos();
    const liveNpcRows=npcList();
    const rows=stops.map(p=>{
      const matches=liveNpcRows.filter(n=>npcName(n).toLowerCase()===p.name.toLowerCase()&&
        Number(n?.d?.type)===2&&same(npcPos(n),p.spawn));
      const liveLevels=[...new Set(matches.map(n=>Number(n.d.lvl)).filter(Number.isFinite))];
      const identityValid=matches.length===1&&liveLevels[0]===p.level&&npcId(matches[0])!==null;
      return {id:profileId(p),name:p.name,map:p.map,spawn:{...p.spawn},configuredLevel:p.level,
        visible:matches.length===1,identityValid,liveLevels,
        timerSeconds:readTimerSeconds(p.name),
        distance:Number.isFinite(currentPos.x)&&Number.isFinite(currentPos.y)?
          Math.abs(currentPos.x-p.spawn.x)+Math.abs(currentPos.y-p.spawn.y):null};
    });
    const warning=!supported?'Preview only: route crosses maps or includes unsupported E1':
      map!==groupMap()?'Preview only: travel manually to '+groupName()+' (map '+groupMap()+')':
      !String(E()?.hero?.d?.nick||'').trim()?'Hero identity not available':
      (circuit.boundHeroName&&String(E()?.hero?.d?.nick||'').trim().toLowerCase()!==circuit.boundHeroName.toLowerCase())?'Hero changed during circuit':
      rows.some(r=>r.liveLevels.length&&!r.identityValid)?'LIVE LEVEL / IDENTITY MISMATCH: verify target profile':'none';
    if(warning!=='none'){
      circuitReadOnly={targetId:null,selectedAt:0,reason:'blocked',warning};
      return {enabled:true,actionAllowed:false,warning,stops:rows,next:null};
    }
    // Osada's historical preference: present visible -> earliest available Minutnik -> fallback.
    // Resolve ties by the user's exact stop order, not an inferred route.
    const visible=rows.filter(r=>r.identityValid);
    const timed=rows.filter(r=>Number.isFinite(r.timerSeconds));
    const previewCurrentId=circuit.active?circuit.stopId:circuitReadOnly.targetId;
    const old=rows.find(r=>r.id===previewCurrentId);
    let next=null,reason='';
    if(visible.length){next=visible.find(r=>r.id===previewCurrentId)||
        visible.slice().sort((a,b)=>(a.distance??Infinity)-(b.distance??Infinity))[0];reason='visible';}
    else if(timed.length){timed.sort((a,b)=>a.timerSeconds-b.timerSeconds);
      next=old&&Number.isFinite(old.timerSeconds)&&old.timerSeconds<=timed[0].timerSeconds+2?old:timed[0];
      reason='minutnik';}
    else {
      // Match old Osada: keep current target when Minutnik has no useful row.
      // Otherwise choose the nearest candidate, not a timer-based forced rotation.
      next=old||rows.slice().sort((a,b)=>(a.distance??Infinity)-(b.distance??Infinity))[0];
      reason='fallback current/nearest';
    }
    if(next?.id!==circuitReadOnly.targetId){circuitReadOnly.targetId=next?.id??null;
      circuitReadOnly.selectedAt=now();}
    circuitReadOnly.reason=reason;circuitReadOnly.warning=null;
    return {enabled:true,actionAllowed:false,warning:null,stops:rows,
      next:next?{id:next.id,name:next.name,map:next.map,spawn:next.spawn,
        reason,levelMatch:next.identityValid||!next.visible}:null};
  }
  const canEditPlan=()=>!circuit.active&&!state.running&&!state.verificationResumeArmed&&!state.pending&&
    !state.movement&&!activeBattle().active;
  function savePresets(next){
    try{localStorage.setItem(PRESETS_KEY,JSON.stringify(next));presets=next;return true;}
    catch{state.message='Could not save presets; old list preserved';render();return false;}
  }
  function saveNamedPreset(name,mode,locations){
    if(!canEditPlan())return false;
    const known=new Set(profiles.map(profileId));
    if(typeof name!=='string'||!name.trim()||name.length>60||
      !['single','circuit'].includes(mode)||!Array.isArray(locations)||
      locations.length>(mode==='single'?1:12)||
      locations.length<(mode==='single'?1:2)||new Set(locations).size!==locations.length||
      !locations.every(id=>known.has(id))||presets.length>=24)return false;
    // Incremental numeric IDs; no external randomness needed.
    const used=new Set(presets.map(p=>p.id));let n=1;
    while(used.has(`preset-${n}`))n++;
    const p={schema:1,id:`preset-${n}`,name:name.trim(),mode,locations:[...locations]};
    if(!savePresets([...presets,p]))return false;
    log('PRESET_SAVED',{id:p.id,name:p.name,mode,stops:p.locations.length});
    state.message=`Saved ${mode} preset: ${p.name}`;refreshPresets();render();return p.id;
  }
  function addDraftStop(id=profileId(CFG)){
    if(!canEditPlan())return false;
    if(!profiles.some(p=>profileId(p)===id)||draftStops.includes(id)||draftStops.length>=12)return false;
    draftStops.push(id);state.message=`Route draft: ${draftStops.length} explicit location(s)`;
    render();return true;
  }
  function removeDraftStop(){
    if(!canEditPlan())return false;
    draftStops.pop();state.message=`Route draft: ${draftStops.length} location(s)`;render();return true;
  }
  function clearDraft(){if(!canEditPlan())return false;draftStops=[];render();return true;}
  function saveSinglePreset(name){return saveNamedPreset(name,'single',[profileId(CFG)]);}
  function saveCircuitPreset(name){return saveNamedPreset(name,'circuit',draftStops);}
  function activatePreset(id){
    restoreCharacterPreference();
    if(!canEditPlan())return false;
    const p=presets.find(v=>v.id===id);
    if(!p){state.message='Preset unavailable';render();return false;}
    if(p.mode==='single'){
      if(!selectProfile(p.locations[0]))return false;
      planningMode='single';
      circuit.active=false;
    }else{
      planningMode='circuit';
      circuitReadOnly={targetId:null,selectedAt:0,reason:'not inspected',warning:null};
      circuit.active=false;circuit.stage='OFF';
      state.running=false;
      state.phase='OFF';
    }
    activePresetId=p.id;
    state.message=p.mode==='circuit'?
      `Circuit selected: ${p.name}. On Osada Mulusów, press Start for supervised travel.`:
      `Single-location preset: ${p.name}; Start is allowed on the correct map`;
    log('PRESET_SELECTED',{id:p.id,mode:p.mode,stops:p.locations.length});
    refreshPresets();render();return true;
  }
  function deletePreset(id){
    if(!canEditPlan()||!presets.some(p=>p.id===id))return false;
    if(!savePresets(presets.filter(p=>p.id!==id)))return false;
    if(activePresetId===id){activePresetId=null;planningMode='single';circuit.active=false;}
    log('PRESET_DELETED',{id});refreshPresets();render();return true;
  }
  function planning(){
    const lookup=id=>{
      const p=profiles.find(p=>profileId(p)===id);
      return p?{id,map:p.map,mapName:p.mapName,name:p.name,level:p.level,spawn:{...p.spawn}}:null;
    };
    const preset=currentCircuitPreset();
    return {mode:planningMode,activePreset:activePresetId,
      circuitExecutionEnabled:true,automaticTravelEnabled:true,
      draft:draftStops.map(lookup),selectedStops:preset?preset.locations.map(lookup):[],
      presets:presets.map(p=>({...p,locations:p.locations.map(lookup)}))};
  }
  // No unselected spawn guessing, cross-map travel, item services, or CAPTCHA solving.
  const E = () => PAGE.Engine;
  const now = () => Date.now();
  const rand = (a,b) => a + Math.floor(Math.random()*(b-a+1));
  const integer = Number.isSafeInteger;
  const pos = () => ({x:Number(E()?.hero?.d?.x),y:Number(E()?.hero?.d?.y)});
  const same = (a,b) => !!a && !!b && a.x===b.x && a.y===b.y;
  const distance = (a,b) => Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
  const cardinal = (a,b) => !!a && !!b && [a.x,a.y,b.x,b.y].every(integer) &&
    Math.abs(a.x-b.x)+Math.abs(a.y-b.y)===1;
  const heroId = () => String(E()?.hero?.d?.id ?? '');
  const mapId = () => Number(E()?.map?.d?.id);
  const identityKey = () => `${location.hostname}:${heroId()}:${profileId(CFG)}`;
  const campKey = () => `ABBY_E1_V0351_CAMP:${identityKey()}`;
  const pendingKey = () => `ABBY_E1_V0351_PENDING:${identityKey()}`;
  const snapshot = o => JSON.parse(JSON.stringify(o));
  const state = {
    running:false, phase:'OFF', message:'Optional: configure two approved tiles; then Start',
    hero:'', map:null, home:null, away:null, afkMovement:false,
    pending:null, checkpointUnreadable:false, lastAttemptedId:null,
    observedId:null, readyAt:0, tile:'', tileSince:0, absentSince:0,
    movement:null, afkWarning:false, afkSeconds:null, afkAlertLogged:false,
    cooldownUntil:0, autoFightCalled:false, exitCalled:false,
    attacks:0, confirmedFights:0, targetDeathsInOwnFight:0,
    autoFights:0, movements:0, afkRecoveries:0, afkFailures:0,
    lotteryNotices:0, completedAppearances:0, retryRequests:0,
    lastCycleReason:'none',
    verificationResumeArmed:false, verificationClearSince:0,
    verificationPauses:0, verificationResumes:0, verificationRelogClears:0,
    movementRetries:0, recoveryReloads:0, autoStarts:0, manualTakeovers:0, boundHeroNick:null
  };
  const events=[];
  // v.57: important events are also kept in localStorage per character so a reload (F5) no longer wipes the history.
  const EVT_SKIP=/^(PVP_ADMIT|CIRCUIT_WAIT_DETAIL|NPC_ID_IN_BATTLE|TARGET_DIED_IN_BATTLE|OWN_FIGHT_ANNOUNCED|ATTACK_SETTLED|CIRCUIT_PATH|CIRCUIT_TARGET|CIRCUIT_TARGET_RESELECTED)$/;
  const evtKey=()=>{try{const id=String(E()?.hero?.d?.id??'');return /^\d+$/.test(id)?'ABBY_E1_EVT:'+location.hostname+':'+id:'';}catch{return '';}};
  function evtPersist(item){
    if(EVT_SKIP.test(item.type))return;
    try{
      const key=evtKey();if(!key)return;
      let arr=[];try{arr=JSON.parse(localStorage.getItem(key)||'[]');}catch{}
      if(!Array.isArray(arr))arr=[];
      let d='';try{d=JSON.stringify(item.details);}catch{}
      arr.push({t:item.time,type:item.type,d:d.slice(0,240)});
      if(arr.length>80)arr=arr.slice(-80);
      localStorage.setItem(key,JSON.stringify(arr));
    }catch{}
  }
  function evtRead(){try{const arr=JSON.parse(localStorage.getItem(evtKey())||'[]');return Array.isArray(arr)?arr:[];}catch{return [];}}
  const log=(type,details={})=>{
    events.push({time:new Date().toISOString(),type,details});
    evtPersist(events[events.length-1]);
    if(events.length>250)events.shift();
  };
  let destroyed=false,timer=null,renderTimer=null,observer=null;
  const CHAR_PREFIX=`ABBY_E1_V0311_CHARACTER:${location.hostname}:`;
  const RELOAD_PREFIX=`ABBY_E1_V0311_RECOVERY:${location.hostname}:`;
  let loadedForHero='',runIntent=false,manualStopped=false,characterStorageGood=true,explicitCharacterStop=false;
  let recoveryToken=null,notificationsStatus='Shared Discord notifier not connected';
  let manualInputUntil=0,manualInputStart=null,singleMovementRoad=null;
  const MANUAL_INPUT_GRACE_MS=1400, MANUAL_YIELD_QUIET_MS=5000;
  let loadedPreferenceScope='',selectionKnown=false,legacyPreferenceSource=null,lastObservedDead=false,preferenceRefreshRequired=false,lastPreferenceReloadAt=-Infinity,lastDeathVerifyAt=-Infinity;
  let accountStopWriteUncertain=false,lastStopRecord=null,recoverablePause=false,autonomyWaitReason=null;
  const legacyCharKey=id=>CHAR_PREFIX+id;
  function preferenceScope(){return standaloneSessionKey();}
  function readCharacterPreference(id){
    const account=String(E()?.hero?.d?.account??''),character=String(id);if(!/^[1-9]\d*$/.test(account)||!/^\d+$/.test(character))throw Error('Character identity unknown');
    const key=charKey(character),owned=localStorage.getItem(key);
    if(owned!==null){const p=JSON.parse(owned);if(p?.account!==account||p?.world!==location.hostname||p?.character!==character)throw Error('Preference scope mismatch');return owned;}
    const raw=localStorage.getItem(legacyCharKey(character));if(raw===null)return null;const p=JSON.parse(raw);
    if(!p||p.schema!==1||typeof p.selection!=='string'||typeof p.runIntent!=='boolean'||p.explicitStop!==undefined&&typeof p.explicitStop!=='boolean')throw Error('Legacy preference unreadable');
    if(p.account!==undefined&&p.account!==account||p.world!==undefined&&p.world!==location.hostname)return null;
    if(p.character!==undefined&&p.character!==character)throw Error('Legacy character mismatch');
    if(character!==heroId())return raw; // Read destination Stop conservatively; only claim the live character.
    const bound={...p,account,world:location.hostname,character},scoped={...bound,legacySource:raw};
    const tagged=JSON.stringify(bound),copy=JSON.stringify(scoped);
    localStorage.setItem(legacyCharKey(character),tagged);if(localStorage.getItem(legacyCharKey(character))!==tagged)throw Error('Legacy scope claim uncertain');
    localStorage.setItem(key,copy);if(localStorage.getItem(key)!==copy)throw Error('Scoped preference import uncertain');return copy;
  }
  function accountRunPolicy(repair=false,account=String(E()?.hero?.d?.account??'')){
    if(!/^[1-9]\d*$/.test(account))return {known:false,reason:'ACCOUNT_IDENTITY_UNKNOWN'};
    if(accountStopWriteUncertain&&!repair)return {known:false,reason:'ACCOUNT_STOP_WRITE_UNCERTAIN'};
    try{const raw=localStorage.getItem(SCHED_KEY),row=raw===null?null:JSON.parse(raw);if(raw!==null&&(!row||typeof row!=='object'||Array.isArray(row)||row.schema!==1))throw Error();
      const map=row&&Object.hasOwn(row,'accountStops')?row.accountStops:{};if(!map||typeof map!=='object'||Array.isArray(map))throw Error();const present=Object.hasOwn(map,account),entry=present?map[account]:null;
      if(present&&(!entry||typeof entry!=='object'||typeof entry.stopped!=='boolean'||entry.account!==account||entry.world!==location.hostname||!Number.isFinite(entry.at)))throw Error();
      return {known:true,stopped:entry?.stopped===true,entry,map};
    }catch{return {known:false,reason:'ACCOUNT_STOP_STORAGE_UNKNOWN'};}
  }
  function writeAccountStop(stopped,relayWasEnabled=false){
    let account=String(E()?.hero?.d?.account??'');if(stopped&&!/^[1-9]\d*$/.test(account))try{const previous=JSON.parse(loadedPreferenceScope||standaloneSessionIdentity||'null');if(previous?.[2]===location.hostname)account=previous[0];}catch{}
    const policy=accountRunPolicy(true,account);if(!policy.known){accountStopWriteUncertain=true;return false;}
    const at=now(),relayIntent=policy.entry?.stopped===true?policy.entry.relayWasEnabled===true:relayWasEnabled;
    sched.accountStops={...policy.map,[account]:{account,world:location.hostname,stopped,at,relayWasEnabled:relayIntent,lastManualStop:stopped?{at,character:heroId(),reason:'Explicit E1 Stop'}:policy.entry?.lastManualStop||null}};
    if(!stopped&&policy.entry?.stopped===true&&relayIntent){sched.enabled=true;sched.manualStop=false;sched.stopCause=null;}
    if(!stopped&&sched.lastHunterStop?.account===account){sched.lastHunterStop={...sched.lastHunterStop,resolvedAt:at};lastStopRecord={...sched.lastHunterStop};}
    if(!schedPersist()){accountStopWriteUncertain=true;return false;}accountStopWriteUncertain=false;return true;
  }
  function noteHunterStop(kind,reason,persist=true){
    let account=String(E()?.hero?.d?.account??''),character=heroId();if(!/^[1-9]\d*$/.test(account)||!/^\d+$/.test(character))try{const previous=JSON.parse(loadedPreferenceScope||'null');if(previous?.[2]===location.hostname){account=previous[0];character=previous[1];}}catch{}
    const text=String(reason).slice(0,180);
    recoverablePause=kind==='RECOVERABLE';
    if(lastStopRecord?.account===account&&lastStopRecord.character===character&&lastStopRecord.kind===kind&&lastStopRecord.reason===text&&!lastStopRecord.resolvedAt)return;
    lastStopRecord={account,character,world:location.hostname,at:now(),kind,reason:text};
    if(typeof sched!=='undefined'){sched.lastHunterStop={...lastStopRecord};if(persist&&accountRunPolicy().known)schedPersist();}
  }
  function recoverableHold(message){
    const text=String(message).replace(/^Circuit HOLD: /,'');
    return /^(Wrong map:|Map or character changed|Character changed \/ dead|Dead;|Character died|Inventory full|Another ABBY bot|Another hunting bot|Full bag or competing bot|Manually travel to |Battle\/lock open;|Native movement\/game not settled;|User interaction is still settling;|Manual repositioning detected:|AFK recovery requires both clear camp tiles|Could not save|Cannot save|Movement road replaced or lost|Movement interrupted by battle\/verification\/lock|Native path not confirmed|Native path call failed|Route ownership lost|Old native road did not settle|Retry native path unavailable|Native route retry failed|Map changed during travel|Character left the selected spawn ring|Automatic F5 disabled in standalone review|Recovery refresh blocked|Recovery failed after refresh)/.test(text);
  }
  function resolveHunterStop(){if(lastStopRecord&&!lastStopRecord.resolvedAt&&lastStopRecord.account===String(E()?.hero?.d?.account)){lastStopRecord={...lastStopRecord,resolvedAt:now()};sched.lastHunterStop={...lastStopRecord};if(accountRunPolicy().known)schedPersist();}recoverablePause=false;}
  function autoResumeBlocker(){
    try{const e=E(),h=e?.hero,hp=h?.d?.warrior_stats?.hp??h?.d?.hp;
      if(!selectionKnown||!characterStorageGood)return 'CHARACTER_CONFIGURATION_UNKNOWN';
      if(e?.allInit!==true||e?.dead!==false||!Number.isFinite(Number(hp))||Number(hp)<=0)return 'NATIVE_HEALTH_OR_READINESS';
      if(!sameIdentity()||!checkHeroName()||(planningMode==='single'?mapId()!==CFG.map:mapId()!==groupMap()))return 'CHARACTER_PROFILE_OR_MAP';
      if(puzzleActive())return 'ZAGADKA';
      if(typeof e.battle?.getShow!=='function'||typeof e.battle?.getEndBattle!=='function'||typeof e.battle.getShow()!=='boolean'||typeof e.battle.getEndBattle()!=='boolean'||!e.battle.warriorsList||typeof e.battle.warriorsList!=='object'||Array.isArray(e.battle.warriorsList))return 'BATTLE_STATE_UNKNOWN';
      if(activeBattle().active||Object.keys(e.battle.warriorsList).length)return 'BATTLE_ACTIVE';
      if(typeof e.lock?.check!=='function'||e.lock.check()!==false||e.logOff||e.trade!==false||h.d.trade)return 'NATIVE_LOCK_LOGOUT_OR_TRADE';
      if(otherBotActive())return 'COMPETING_CONTROLLER';
      const free=bagFree();if(!Number.isInteger(free)||free<=0)return 'INVENTORY_FULL_OR_UNKNOWN';
      if(typeof h.autoPath?.count!=='function'||h.autoPath.count()!==0||typeof e.inputParser?.getMoveDirection!=='function'||![null,false,0].includes(e.inputParser.getMoveDirection())||typeof h.getRefFollowObj!=='function'||![undefined,null,false].includes(h.getRefFollowObj()))return 'MOVEMENT_OR_UNKNOWN_READER';
      if(!Array.isArray(e.stepsToSend?.steps)||e.stepsToSend.steps.length||h.rx!==pos().x||h.ry!==pos().y||manualInputUntil>now())return 'MOVEMENT_UNSETTLED';
      if(state.checkpointUnreadable)return 'CHECKPOINT_UNREADABLE';
      const pvp=standalonePvp.report();if(pvp.effectsInstalled||pvp.encounter?.inFlightUncancelable||pvp.phase==='HOLD'&&pvp.encounter)return 'PVP_UNRESOLVED';
      return null;
    }catch{return 'NATIVE_OBSERVATION_UNKNOWN';}
  }
  function standaloneSchedulerSessionReady(){
    if(orphanedPvpRecovery(preferenceScope())){
      standaloneSessionAuthorized=false;state.running=false;state.verificationResumeArmed=false;
      autonomyWaitReason='Owned PvP closure unverified after reload or storage change';
      state.phase='PVP_REVIEW';state.message='PvP closure unverified. Check the native battle and Copy debug; keep Stop until reviewed.';
      pvpMessage=state.message;lastFinishedBattleCleanup={status:'HOLD_PVP_CLEANUP_OWNERSHIP_LOST',at:now()};return false;
    }
    if(finishedBattleCleanupTick())return false;
    if(pvpRelayOwner)pvpRelayHeld();
    const binding=preferenceScope();if(!binding){if(state.running)noteHunterStop('RECOVERABLE','Native identity temporarily unavailable');state.running=false;preferenceRefreshRequired=true;if(selectionKnown){selectionKnown=false;refreshProfileSelect();}standaloneSessionAuthorized=false;autonomyWaitReason='IDENTITY_UNKNOWN';return false;}
    const changed=loadedPreferenceScope!==binding,dead=schedHeroDead(),respawn=lastObservedDead&&!dead,mapChanged=state.map!==mapId();
    if(changed&&E()?.allInit!==true){standalonePvp.interrupt('IDENTITY_CHANGED');state.running=false;selectionKnown=false;refreshProfileSelect();standaloneSessionAuthorized=false;return false;}
    if(changed||respawn||mapChanged||preferenceRefreshRequired||!characterStorageGood&&now()-lastPreferenceReloadAt>=1000){
      preferenceRefreshRequired=false;lastPreferenceReloadAt=now();
      if(changed)standalonePvp.stop();
      else if(!standalonePvp.retainDefeatCleanup?.())standalonePvp.interrupt('IDENTITY_CHANGED');
      state.running=false;state.verificationResumeArmed=false;
      if(changed){circuit.active=false;circuit.stage='OFF';circuit.road=null;circuit.goal=null;circuit.afkMove=null;selectionKnown=false;}
      restoreCharacterPreference(true);
      if(sched.lastHunterStop?.account===String(E().hero.d.account)){lastStopRecord={...sched.lastHunterStop};recoverablePause=lastStopRecord.kind==='RECOVERABLE';}
      if(lastStopRecord?.character===heroId()&&lastStopRecord.kind==='FAILURE'&&!lastStopRecord.resolvedAt)state.phase='PAUSED';
      refreshProfileSelect();
    }
    lastObservedDead=dead;
    const policy=accountRunPolicy();if(policy.known)sched.accountStops=policy.map;
    if(policy.known&&!policy.entry&&explicitCharacterStop){writeAccountStop(true);manualStopped=true;standaloneSessionAuthorized=false;state.running=false;autonomyWaitReason='MANUAL_STOP';return false;}
    if(!policy.known||policy.stopped||explicitCharacterStop||!selectionKnown||!characterStorageGood){
      if(policy.stopped||explicitCharacterStop)manualStopped=true;
      standaloneSessionAuthorized=false;state.running=false;state.verificationResumeArmed=false;autonomyWaitReason=!policy.known?policy.reason:policy.stopped||explicitCharacterStop?'MANUAL_STOP':'CHARACTER_CONFIGURATION_UNKNOWN';return false;
    }
    const transition=sched.switching||sched.failedSwitch;
    if(transition&&(typeof transition.account!=='string'||transition.account!==String(E().hero.d.account))){standaloneSessionAuthorized=false;state.running=false;autonomyWaitReason='RELOG_ACCOUNT_SCOPE_UNKNOWN';return false;}
    if(transition){
      const current=heroId();
      if(String(transition.toId)===current){
        if(!authorizeRelayArrival(binding)){standaloneSessionAuthorized=false;state.running=false;autonomyWaitReason='RELOG_DESTINATION_UNVERIFIED';return false;}
      }else if(String(transition.fromId)!==current){standaloneSessionAuthorized=false;state.running=false;autonomyWaitReason='RELOG_CHARACTER_MISMATCH';return false;}
    }
    standaloneSessionIdentity=binding;standaloneSessionAuthorized=true;autonomyWaitReason=null;
    if(dead){if(!standalonePvp.retainDefeatCleanup?.())standalonePvp.interrupt('DEATH_HOLD');state.running=false;state.verificationResumeArmed=false;if(state.pending)state.pending.restored=true;noteHunterStop('RECOVERABLE','Confirmed death; waiting for verified respawn');state.phase='PAUSED';}
    if(!dead&&schedDeathBlocked(heroId())&&!schedHandoffPending()&&autoResumeBlocker()===null){
      if(state.pending){state.pending.restored=true;pendingTick();}
      if(!state.pending&&now()-lastDeathVerifyAt>=1000){lastDeathVerifyAt=now();schedVerifyRecoveredCurrent(true);}
    }
    if(sched.stopCause==='unregistered-character'&&!sched.enabled&&sched.manualStop&&Object.values(sched.targets).some(t=>String(t.heroId)===heroId()&&t.world===schedWorld()&&t.map===mapId()&&t.profileId===profileId(CFG))&&autoResumeBlocker()===null){sched.enabled=true;sched.manualStop=false;sched.stopCause=null;sched.error='';sched.lastReason='Registered character restored; relay resumed';schedRecoverySave();}
    return true;
  }

  const charKey=id=>CHAR_PREFIX+String(E()?.hero?.d?.account??'')+':'+id;
  const reloadKey=id=>RELOAD_PREFIX+id;
  function recoveryInfo(){return {runIntent,manualStopped,recoveryToken:recoveryToken?{...recoveryToken}:null,characterStorageGood};}
  function saveCharacterPreference(intent=runIntent){
    if(!selectionKnown||loadedPreferenceScope!==preferenceScope())return false;
    const id=heroId();if(!/^\d+$/.test(id))return false;
    const selection=planningMode==='circuit'&&builtInGroup(activePresetId)?activePresetId:profileId(CFG);
    const row={schema:1,account:String(E()?.hero?.d?.account??''),world:location.hostname,character:id,selection,runIntent:!!intent,explicitStop:explicitCharacterStop,...(legacyPreferenceSource?{legacySource:legacyPreferenceSource}:{})};
    selectionKnown=true;
    try{localStorage.setItem(charKey(id),JSON.stringify(row));
      if(localStorage.getItem(charKey(id))!==JSON.stringify(row))throw Error('Readback mismatch');
      runIntent=!!intent;characterStorageGood=true;return true;
    }catch{characterStorageGood=false;log('CHARACTER_SETTINGS_SAVE_FAILED');return false;}
  }
  function restoreCharacterPreference(force=false){
    const id=heroId(),scope=preferenceScope();if(!scope||!/^\d+$/.test(id)||!force&&loadedPreferenceScope===scope)return;
    if(state.running||state.verificationResumeArmed)return;
    const characterChanged=!!loadedPreferenceScope&&loadedPreferenceScope!==scope;
    if(characterChanged){
      // Never transfer a previous character's active circuit, movement or combat intent.
      circuit.active=false;circuit.stage='OFF';circuit.road=null;circuit.goal=null;circuit.afkMove=null;
      state.running=false;state.phase='OFF';state.pending=null;state.movement=null;
    }
    loadedForHero=id;loadedPreferenceScope=scope;selectionKnown=false;legacyPreferenceSource=null;manualStopped=false;runIntent=false;explicitCharacterStop=false;state.boundHeroNick=null;
    try{
      const raw=readCharacterPreference(id);
      if(raw){
        const pref=JSON.parse(raw);
        if(pref?.schema!==1||typeof pref.selection!=='string'||typeof pref.runIntent!=='boolean')throw Error('Bad character preferences');
        if(builtInGroup(pref.selection)){
          activePresetId=pref.selection;planningMode='circuit';circuit.boundHeroName=null;
        }else{
          const p=profiles.find(x=>profileId(x)===pref.selection);
          if(!p)throw Error('Saved profile unavailable');
          activePresetId=null;planningMode='single';profile=p;CFG=Object.freeze({...BASE,...p,spawn:Object.freeze({...p.spawn})});
        }
        legacyPreferenceSource=typeof pref.legacySource==='string'?pref.legacySource:null;selectionKnown=true;
        const policy=accountRunPolicy();if(!policy.known)throw Error('Account Stop state unknown');
        if(pref.explicitStop!==undefined&&typeof pref.explicitStop!=='boolean')throw Error('Unknown Stop flag');
        if(pref.explicitStop===undefined&&pref.runIntent===false&&!policy.entry)throw Error('LEGACY_OFF_NEEDS_START');
        const arrival=sched.switching||sched.failedSwitch;
        characterStorageGood=true;explicitCharacterStop=pref.explicitStop===true&&(policy.entry?.stopped!==false||String(arrival?.toId)===id);
        runIntent=!explicitCharacterStop;
        if(runIntent!==pref.runIntent||explicitCharacterStop!==pref.explicitStop){if(!saveCharacterPreference(runIntent))throw Error('Intent readback failed');}
        // An enabled relay is an affirmative request to hunt on registered targets.
        // Old records only had runIntent, not explicitStop: allow scheduled activation.
        // A post-upgrade explicit Stop remains authoritative across relogs.
        if(!runIntent&&!explicitCharacterStop&&schedulerOwnsDestination(id)){
          runIntent=true;
          if(!saveCharacterPreference(true)){runIntent=false;characterStorageGood=false;}
          else log('SCHEDULER_ACTIVATED_DESTINATION',{hero:id});
        }
      }
      if(!raw){
        // ON is the default for a new character; only an actual Stop persists OFF.
        // Do not invent an E1 on an unrelated map or auto-travel to a different map.
        if(mapId()===1285||mapId()===1267){activePresetId=mapId()===1267?PAGORKI_GROUP_ID:OSADA_GROUP_ID;planningMode='circuit';}
        else {
          const nick=String(E()?.hero?.d?.nick||'').toLowerCase();
          const onMap=profiles.filter(p=>p.map===mapId());
          const match=onMap.length===1?onMap[0]:null; // Ambiguous same-map E1s require explicit selection
          activePresetId=null;planningMode='single';
          profile=match||profiles[0];CFG=Object.freeze({...BASE,...profile,spawn:Object.freeze({...profile.spawn})});
        }
        runIntent=true;explicitCharacterStop=false;selectionKnown=planningMode==='circuit'&&builtInGroup(activePresetId)||profiles.filter(p=>p.map===mapId()).length===1;
        // Record an explicit initial selection only when it matches the live map.
        // If no selection matches, stay armed but do not hunt until the user selects an E1.
        if(selectionKnown&&(mapId()===1285||mapId()===1267||mapId()===CFG.map))saveCharacterPreference(true);
        if(!selectionKnown)state.message='Choose the current character E1; no saved/unambiguous selection';
        log('DEFAULT_ON_NEW_CHARACTER',{hero:id,map:mapId(),selected:planningMode==='circuit'?activePresetId:CFG.name});
      }
    }catch{characterStorageGood=false;runIntent=false;noteHunterStop('RECOVERABLE','Character preference unavailable, invalid or legacy OFF unresolved');state.message='Saved character selection unreadable or legacy OFF unresolved; choose E1 and Start manually';
      log('CHARACTER_SETTINGS_UNREADABLE',{hero:id});}
    state.hero='';state.map=null;loadIdentity();
    if(characterChanged)state.phase='OFF';
    try{
      const tokenRaw=sessionStorage.getItem(reloadKey(id));
      if(tokenRaw){
        const tok=JSON.parse(tokenRaw);
        if(tok?.schema===1&&tok.hero===id&&Number.isFinite(tok.at)&&now()-tok.at<10*60*1000){
          recoveryToken=tok;log('RECOVERY_PAGE_RELOADED',{hero:id,selection:tok.selection});
        }else sessionStorage.removeItem(reloadKey(id));
      }
    }catch{log('RECOVERY_MARKER_UNREADABLE');runIntent=false;characterStorageGood=false;}
    refreshProfileSelect();render();
  }
  function issueAttention(reason){
    notificationsStatus='Attention required: '+String(reason).slice(0,180);
    log('ATTENTION_REQUIRED',{reason:String(reason).slice(0,180)});
    // ABBY Shared Discord v0.1.5 polls a read-only snapshot. Never claim delivery here.
  }
  function requestRecoveryReload(reason){
    return circuitHold('Automatic F5 disabled in standalone review: '+reason);
    /* Preserved legacy recovery implementation is unreachable in this candidate. */
    if(!state.running||manualStopped||puzzleActive()||activeBattle().active||state.pending||!sameIdentity()||
       E()?.allInit!==true||E()?.tickSuccess!==true||E()?.lock?.check?.()||!characterStorageGood)
      return circuitHold('Recovery refresh blocked by unsettled game state: '+reason);
    if(recoveryToken)return circuitHold('Recovery failed after refresh; no more F5. '+reason);
    const h=E()?.hero,p=pos();
    if(!Array.isArray(E()?.stepsToSend?.steps)||E().stepsToSend.steps.length||h?.rx!==p.x||h?.ry!==p.y)
      return circuitHold('Recovery refresh blocked: native character movement not settled');
    if(circuit.road){
      if(h.autoPath!==circuit.road||typeof circuit.road.clear!=='function')
        return circuitHold('Cannot refresh with an unowned native movement');
      try{circuit.road.clear();if(h.autoPath.count?.()!==0)throw Error('Native road not cleared');}
      catch{return circuitHold('Cannot safely clear owned native road before refresh');}
    }
    if(!saveCharacterPreference(true))return circuitHold('Cannot save character before recovery refresh');
    const token={schema:1,hero:heroId(),selection:activePresetId,at:now(),reason:String(reason).slice(0,160)};
    try{sessionStorage.setItem(reloadKey(heroId()),JSON.stringify(token));
      if(sessionStorage.getItem(reloadKey(heroId()))!==JSON.stringify(token))throw Error('Marker not retained');}
    catch{return circuitHold('Recovery refresh blocked: could not record bounded F5');}
    recoveryToken=token;state.recoveryReloads++;log('RECOVERY_F5_REQUESTED',{reason});
    state.running=false;circuit.active=false;circuit.road=null;circuit.afkMove=null;
    state.phase='RELOADING';state.message='Two route retries failed; refreshing once';
    try{location.reload();}catch(err){circuitHold('Browser refresh failed: '+String(err?.message||err));}
    return false;
  }
  function confirmRecoveredRoute(){
    // A completed native arrival after the recovery F5 proves this route progressed.
    // Only then may a later, independent stall receive a fresh bounded reload budget.
    if(!recoveryToken)return;
    try{sessionStorage.removeItem(reloadKey(heroId()));}
    catch{log('RECOVERY_MARKER_CLEAR_FAILED');return;}
    recoveryToken=null;log('RECOVERY_ROUTE_CONFIRMED');
  }
  // Track verified finished battles before considering startup.
  let finishedBattleEpoch=null,lastFinishedBattleCleanup=null;
  function finishedBattleResumeReady(){
    try{const e=E(),h=e?.hero,hp=h?.d?.warrior_stats?.hp??h?.d?.hp;
      if(!characterStorageGood||!standaloneSessionAuthorized||standaloneSessionIdentity!==standaloneSessionKey()||!runIntent||manualStopped||explicitCharacterStop)return false;
      const p=JSON.parse(localStorage.getItem(charKey(heroId()))||'null'),selected=planningMode==='circuit'&&builtInGroup(activePresetId)?activePresetId:profileId(CFG);
      if(p?.schema!==1||p.selection!==selected||p.runIntent!==true||p.explicitStop!==false)return false;
      const raw=localStorage.getItem(pendingKey());if(raw!==null){const checkpoint=JSON.parse(raw);if(!state.pending||checkpoint?.schema!==2||checkpoint.hero!==heroId()||checkpoint.map!==CFG.map||checkpoint.name!==CFG.name||checkpoint.id!==state.pending.id)return false;}else if(state.pending)return false;
      if(e?.allInit!==true||e.dead!==false||!Number.isFinite(Number(hp))||Number(hp)<=0||!sameIdentity()||!checkHeroName()||mapId()!==(planningMode==='single'?CFG.map:groupMap()))return false;
      if(puzzleActive()||activeBattle().active||!e.battle?.warriorsList||Object.keys(e.battle.warriorsList).length||typeof e.lock?.check!=='function'||e.lock.check()!==false||e.logOff||e.trade!==false||h.d.trade||otherBotActive()||state.checkpointUnreadable||state.verificationResumeArmed)return false;
      const movement=ABBYE1PvpMovementEvidence({engine:e,stateMovement:state.movement,singleRoad:singleMovementRoad,circuitRoad:circuit.road,manualInputUntil,time:now()});if(movement.movement!==false)return false;
      const free=bagFree();if(!Number.isInteger(free)||free<=0)return false;
      const r=standalonePvp.report();if(r.effectsInstalled||r.encounter?.inFlightUncancelable)return false;
      return true;
    }catch{return false;}
  }
  function finishedBattleCleanupTick(){
    try{if(destroyed)return false;const e=E(),b=e?.battle,id=heroId(),binding=standaloneSessionKey(),hp=e?.hero?.d?.warrior_stats?.hp??e?.hero?.d?.hp;
      if(!binding||!b)return false;
      const ownedDefeat=standalonePvp.retainDefeatCleanup?.()===true;
      const pvp=standalonePvp.report();
      if(ownedDefeat&&pvp.phase!=='COMPLETE')schedObserveDeath(pvp.encounter?.defeatCrossMap===true,true);
      if(ownedDefeat&&pvp.encounter?.closedByCleanup&&!settlePvpDeathCleanup(id))return true;
      if(!ownedDefeat&&sched.deathBlocked[id]?.pvpCleanupPending){
        pvpMessage='Blocked · previous PvP cleanup is unverified in this session';
        lastFinishedBattleCleanup={status:'HOLD_PVP_CLEANUP_OWNERSHIP_LOST',at:now()};
        return true;
      }
      const previous=finishedBattleEpoch;
      if(previous?.attempted&&!previous.closed&&previous.binding===binding&&previous.battle===b&&b.show===false&&ABBY_PVP_COMPAT.matches('getShow',b.getShow)&&b.getShow()===false&&Object.keys(b.warriorsList||{}).length===0){
        const port=standalonePvp.report();
        if(port.encounter?.correlated){
          if(standalonePvp.closeCompletedBattle?.()?.status!=='CLOSED_ONCE')return true;
          if(pvpRelayOwner?.port===standalonePvp&&!settleOwnedPvp(pvpRelayOwner))return true;
        }
        if(ownedDefeat&&!settlePvpDeathCleanup(id))return true;
        previous.closed=true;lastFinishedBattleCleanup={...lastFinishedBattleCleanup,status:'CLOSED_ONCE',nativeCloseConfirmed:true,at:now()};
      }
      if(previous?.attempted&&!previous.closed&&previous.binding===binding&&previous.battle===b){if(e.dead===true||Number(hp)===0)schedObserveDeath();if(now()-previous.at>15000){lastFinishedBattleCleanup={...lastFinishedBattleCleanup,status:'HOLD_NATIVE_EXIT_ACK_TIMEOUT_NO_RETRY'};if(state.running){state.phase='BATTLE_CLOSE_HOLD';state.message='Native battle close acknowledgment missing; no retry; Copy debug';}}return true;}
      if(previous?.closed&&previous.binding===binding){
        previous.deathSeen=previous.deathSeen||e.dead===true||Number(hp)===0;
        if(previous.deathSeen&&state.running&&e.dead===false&&Number(hp)>0)previous.recoveryDone=true;
        if(previous.deathSeen&&!previous.recoveryDone&&finishedBattleResumeReady()){
          if(state.pending){state.pending.restored=true;pendingTick();return false;}
          if(!previous.requireDeathVerification&&schedDeathBlocked(id)&&now()-(previous.lastVerifyAt||0)>=1000){previous.lastVerifyAt=now();schedVerifyRecoveredCurrent(true);}
          if(!schedDeathBlocked(id)&&state.phase==='PAUSED'&&['Character changed / dead; manual recovery','Character died; excluded from relay until verified','Circuit HOLD: Character changed / dead','Circuit HOLD: Character died'].includes(state.message)){state.phase='OFF';state.message='Verified respawn after finished battle; resuming saved ON intent';}
          lastFinishedBattleCleanup={...lastFinishedBattleCleanup,recovery:'VERIFIED_READY_EXISTING_RESUME'};
        }
        if(standalonePvp.report().encounter?.inFlightUncancelable&&e.dead===false)return true;
      }
      if(b.show===false){
        const encounter=standalonePvp.report().encounter;
        if((encounter?.nativeCombinedClose||encounter?.finishObserved&&encounter.closeObserved)&&!encounter.closedByCleanup){
          const result=standalonePvp.closeCompletedBattle?.();
          if(result?.status!=='CLOSED_ONCE')return true;
          if(pvpRelayOwner?.port===standalonePvp&&!settleOwnedPvp(pvpRelayOwner))return true;
          if(ownedDefeat&&!settlePvpDeathCleanup(id))return true;
          const deathSeen=ownedDefeat||e.dead===true||Number(hp)===0;
          finishedBattleEpoch={battle:b,binding,at:now(),attempted:false,closed:true,deathSeen};
          lastFinishedBattleCleanup={status:'CLOSED_ONCE',nativeCloseConfirmed:true,at:now(),deathObserved:deathSeen,nativeExitCalls:0,recovery:deathSeen?'WAIT_VERIFIED_RESPAWN':'EXISTING_HUNTING_FLOW'};
          return true;
        }
      }
      if(b.show!==true||b.endBattle!==true)return false;
      if(e.allInit!==true||e.tickSuccess!==true||!ABBY_PVP_COMPAT.matches('getShow',b.getShow)||!ABBY_PVP_COMPAT.matches('getEnd',b.getEndBattle)||b.getShow()!==true||b.getEndBattle()!==true)return false;
      const row=b.warriorsList?.[id];if(!row||String(row.id)!==id||row.npc===true||row.npc===1)return false;
      if(previous?.battle===b&&previous.row===row&&previous.binding===binding&&previous.attempted)return true;
      const epoch={battle:b,row,binding,at:now(),attempted:false,closed:false,deathSeen:e.dead===true||Number(hp)===0};finishedBattleEpoch=epoch;
      const port=standalonePvp.report();let result;
      if(port.encounter?.correlated===true){result=standalonePvp.closeCompletedBattle?.();if(!['EXIT_REQUESTED_ONCE','CLOSED_ONCE'].includes(result?.status)){lastFinishedBattleCleanup={status:result?.status||'PVP_CLOSE_UNVERIFIED',at:now()};return false;}}
      else{
        if(port.encounter||!ABBY_PVP_COMPAT.matches('close',b.close)||!ABBY_PVP_COMPAT.matches('leave',b.leaveBattle)){lastFinishedBattleCleanup={status:'HOLD_UNVERIFIED_CLOSE_OR_ENCOUNTER',at:now()};return false;}
        if(port.enabled)standalonePvp.interrupt('VERIFIED_FINISHED_WINDOW_CLEANUP');
        epoch.attempted=true;Reflect.apply(b.leaveBattle,b,[]);
      }
      if(result?.crossMap){
        epoch.deathSeen=true;
        epoch.requireDeathVerification=true;
        schedObserveDeath(true);
      }
      epoch.attempted=true;epoch.closed=b.show===false&&b.getShow()===false&&Object.keys(b.warriorsList||{}).length===0;
      if(epoch.closed&&ownedDefeat&&
         (standalonePvp.closeCompletedBattle?.()?.status!=='CLOSED_ONCE'||!settlePvpDeathCleanup(id)))epoch.closed=false;
      lastFinishedBattleCleanup={status:epoch.closed?'CLOSED_ONCE':'EXIT_REQUESTED_ONCE_WAIT_NATIVE_ACK',at:now(),deathObserved:epoch.deathSeen,nativeExitCalls:1,recovery:epoch.deathSeen?'WAIT_VERIFIED_RESPAWN':'EXISTING_HUNTING_FLOW'};
      if(state.running){state.phase='BATTLE_CLOSE_WAIT';state.message='Waiting for native finished-battle close acknowledgment';}
      return true;
    }catch(error){if(finishedBattleEpoch)finishedBattleEpoch.attempted=true;lastFinishedBattleCleanup={status:'CLOSE_FAILED_NO_RETRY',reason:String(error?.message||error).slice(0,140),at:now()};return true;}
  }

  function authorizeRelayArrival(binding){
    const late=!sched.switching&&sched.stopCause==='switch-timeout';
    const sw=sched.switching||(late?sched.failedSwitch:null),t=now(),e=E();
    if(!binding||!sw||sched.stopCause==='manual'||(!late&&(!sched.enabled||sched.manualStop||sched.stopCause!==null))||
       (late&&(!sched.manualStop||sched.enabled))||sched.error&&sched.stopCause==='storage-error')return false;
    if(typeof sw.account!=='string'||sw.account!==String(e?.hero?.d?.account)||
       !/^\d+$/.test(String(sw.toId))||String(sw.fromId)===String(sw.toId)||
       String(sw.toId)!==heroId()||sw.world!==schedWorld()||!Number.isFinite(sw.at)||t<sw.at||t-sw.at>SCHED_LATE_ARRIVAL_MS||
       typeof sw.targetKey!=='string'||typeof sw.toProfileId!=='string'||!Number.isSafeInteger(sw.toMap)||
       !schedSwitchMatches(sw)||mapId()!==sw.toMap||schedDeathBlocked(heroId()))return false;
    const target=sched.targets[sw.targetKey];
    if(!target||String(target.heroId)!==heroId()||target.world!==sw.world||target.map!==sw.toMap||target.profileId!==sw.toProfileId||
       !profiles.some(p=>profileId(p)===sw.toProfileId&&p.map===sw.toMap))return false;
    if(!runIntent||autoResumeBlocker()!==null)return false;
    try{
      const saved=localStorage.getItem(SCHED_KEY);if(!saved)return false;
      const row=JSON.parse(saved),receipt=late?row.failedSwitch:row.switching;
      if(row.schema!==1||row.stopCause==='manual'||(!late&&(!row.enabled||row.manualStop||row.stopCause!==null))||
         (late&&(row.enabled||!row.manualStop||row.stopCause!=='switch-timeout'))||
         !receipt||['fromId','toId','world','at','account','targetKey','toProfileId','toMap'].some(k=>receipt[k]!==sw[k])||
         !row.deathBlocked||Array.isArray(row.deathBlocked)||row.deathBlocked[heroId()])return false;
      const registered=row.targets?.[sw.targetKey];if(!registered||registered.heroId!==target.heroId||registered.profileId!==sw.toProfileId||registered.map!==sw.toMap||registered.world!==sw.world)return false;
      const raw=localStorage.getItem(charKey(heroId()));
      if(raw){const pref=JSON.parse(raw);if(pref.schema!==1||pref.selection!==sw.toProfileId||typeof pref.runIntent!=='boolean'||pref.explicitStop===true||pref.explicitStop!==undefined&&typeof pref.explicitStop!=='boolean')return false;}
      else {const onMap=profiles.filter(p=>p.map===sw.toMap);if(onMap.length!==1||profileId(onMap[0])!==sw.toProfileId)return false;}
      if(puzzleActive()||activeBattle().active||otherBotActive()||manualStopped||explicitCharacterStop||
         manualInputUntil>t||e?.lock?.check?.()||e?.hero?.d?.trade||e?.trade||e?.dead||
         !Array.isArray(e?.stepsToSend?.steps)||e.stepsToSend.steps.length||
         e?.inputParser?.getMoveDirection?.()||e?.hero?.getRefFollowObj?.()||e?.hero?.autoPath?.count?.()!==0||
         e.hero.rx!==pos().x||e.hero.ry!==pos().y)return false;
      standalonePvp.stop();const pvp=standalonePvp.report();if(pvp.effectsInstalled||pvp.encounter?.inFlightUncancelable)return false;
      // Source movement/checkpoint storage is retained; legacy loader restores the destination.
      state.running=false;state.verificationResumeArmed=false;
      if(!schedConfirmSwitch(sw,t,late)){
        if(late)sched.failedSwitch=sw;else sched.switching=sw;
        return false;
      }
      restoreCharacterPreference();
      if(!characterStorageGood||explicitCharacterStop||manualStopped||!runIntent||planningMode!=='single'||
         profileId(CFG)!==sw.toProfileId||CFG.map!==sw.toMap||state.checkpointUnreadable||!checkHeroName())return false;
      const check=JSON.parse(localStorage.getItem(charKey(heroId()))||'null');
      if(standaloneSessionKey()!==binding||!sched.enabled||sched.manualStop||sched.stopCause==='manual'||
         manualStopped||explicitCharacterStop||check?.explicitStop===true||check?.runIntent!==true||check?.selection!==sw.toProfileId)return false;
      state.phase='OFF';standaloneSessionIdentity=binding;standaloneSessionAuthorized=true;
      log('SCHEDULER_PAGE_AUTHORIZED',{hero:heroId(),profile:sw.toProfileId,late});return true;
    }catch{return false;}
  }

  // v.47: a character that was never Started (or whose Start was not saved) turns the hunter on by itself
  // once it stands on the selected E1 map near the spawn. An explicit Stop is respected: it persists
  // explicitStop/manualStopped, so this never fires after the user pressed Stop.
  let nearSpawnArmAt=0;
  function nearSpawnArm(){
    try{
      if(planningMode!=='single'||!selectionKnown||!characterStorageGood||manualStopped||explicitCharacterStop||
         state.running||state.verificationResumeArmed||state.pending||rtActive())return false;
      if(now()-nearSpawnArmAt<5000)return false;
      if(mapId()!==CFG.map||!checkHeroName()||E()?.allInit!==true)return false;
      const p=pos();if(![p.x,p.y].every(integer)||distance(p,CFG.spawn)>10)return false;
      if(autoResumeBlocker()!==null)return false;
      const policy=accountRunPolicy();if(!policy.known||policy.stopped)return false;
      nearSpawnArmAt=now();
      const binding=standaloneSessionKey();if(!binding)return false;
      if(!pvpRetireForE1Start()||!writeAccountStop(false))return false;
      restoreCharacterPreference(true);
      if(manualStopped||explicitCharacterStop)return false;
      standaloneSessionIdentity=binding;standaloneSessionAuthorized=true;
      log('NEAR_SPAWN_AUTOSTART',{map:mapId(),at:p,spawn:CFG.spawn});
      start(false);
      return state.running||state.verificationResumeArmed;
    }catch(error){log('NEAR_SPAWN_AUTOSTART_ERROR',{error:String(error?.message??error)});return false;}
  }
  function tryAutoStart(){
    if(!/^\d+$/.test(heroId()))return;
    if(rtActive())return;
    restoreCharacterPreference();
    // Death exclusions are persistent and override destination auto-start.
    if(schedDeathBlocked(heroId()))return;
    if(!runIntent&&nearSpawnArm())return;
    if(!runIntent||manualStopped||state.running||state.verificationResumeArmed||!characterStorageGood)return;
    autonomyWaitReason=autoResumeBlocker();if(autonomyWaitReason)return;
    if(state.phase==='PAUSED'&&recoverablePause){state.phase='OFF';if(lastStopRecord){lastStopRecord.resolvedAt=now();sched.lastHunterStop={...lastStopRecord};schedPersist();}}
    if(state.phase==='PAUSED'||state.phase==='RELOADING')return;
    if(state.phase==='MANUAL'&&now()<manualInputUntil)return;
    if(planningMode==='circuit'&&!builtInGroup(activePresetId))return;
    if(planningMode==='circuit'&&mapId()!==groupMap())return;
    if(planningMode==='single'&&(mapId()!==CFG.map||!checkHeroName()))return;
    if(E()?.allInit!==true||E()?.dead||
       !E()?.hero?.d||otherBotActive()||manualInputUntil>now()||
       activeBattle().active||E()?.hero?.d?.trade)return;
    if(!puzzleActive()&&E()?.lock?.check?.())return;
    if(E()?.inputParser?.getMoveDirection?.()||E()?.hero?.getRefFollowObj?.()||
       Number(E()?.hero?.autoPath?.count?.())>0||
       !Array.isArray(E()?.stepsToSend?.steps)||E().stepsToSend.steps.length||
       E()?.hero?.rx!==pos().x||E()?.hero?.ry!==pos().y)return;
    const before=state.running;
    if(planningMode==='circuit')startCircuit(true);else start(true);
    if(!before&&(state.running||state.verificationResumeArmed)){
      state.autoStarts++;log('AUTO_STARTED',{selection:planningMode==='circuit'?activePresetId:profileId(CFG)});
    }
  }

  let rtTabBtn=null,rtTabPanel=null,root=null,status=null,afkButton=null,homeButton=null,awayButton=null,reviewButton=null,pvpReviewButton=null,profileSelect=null,presetSelect=null,routeStatus=null,reviewArmed=false,lastText='';
  // Purely visual state. Does not participate in hunter or relay decisions.
  const UI_COLLAPSE_KEY='ABBY_E1_UNIVERSAL_UI_COLLAPSED_V1:'+location.hostname;
  let uiCollapsed=true,uiToggle=null,uiSchedulerPanel=null,uiSchedulerRender=null;
  try{uiCollapsed=localStorage.getItem(UI_COLLAPSE_KEY)!=='false';}catch{}
  function setUiCollapsed(value){
    uiCollapsed=!!value;
    if(root)root.style.display=uiCollapsed?'none':'';
    if(uiSchedulerPanel)uiSchedulerPanel.style.display=uiCollapsed?'none':'';
    if(uiToggle){uiToggle.textContent=uiCollapsed?'›':'‹';uiToggle.setAttribute('aria-label',uiCollapsed?'Expand ABBY panels':'Collapse ABBY panels');}
    try{localStorage.setItem(UI_COLLAPSE_KEY,String(uiCollapsed));}catch{}
    if(!uiCollapsed){render();uiSchedulerRender?.();}
  }


  function npcList(){
    const list=E()?.npcs?.getDrawableList?.();
    return list && typeof list[Symbol.iterator]==='function'?[...list].filter(Boolean):[];
  }
  const npcPos=n=>({x:Number(n?.getX?.()??n?.d?.x),y:Number(n?.getY?.()??n?.d?.y)});
  const npcId=n=>{
    const id=String(n?.getId?.()??n?.d?.id??'');
    return /^\d+$/.test(id)&&Number(id)>0?id:null;
  };
  const npcName=n=>String(n?.getNick?.()??n?.d?.nick??'').trim();
  function findTarget(){
    const matches=npcList().filter(n=>{
      const p=npcPos(n);
      return npcName(n).toLowerCase()===CFG.name.toLowerCase() &&
        Number(n?.d?.lvl)===CFG.level && Number(n?.d?.type)===2 &&
        same(p,CFG.spawn) && npcId(n)!==null;
    });
    // Multiple conflicting matches means we must not choose an arbitrary NPC.
    return matches.length===1?matches[0]:null;
  }
  function adjacent(n){
    if(!n)return false;
    const p=pos(),q=npcPos(n);
    if(![p.x,p.y,q.x,q.y].every(integer) || distance(p,q)!==1)return false;
    try {return typeof n.getFar==='function'&&n.getFar()===false;}
    catch{return false;}
  }
  function bagFree(){
    let total=0,seen=false;
    for(let i=0;i<3;i++){
      const bag=E()?.bags?.[i];if(!bag)continue;
      const size=Number(bag[0]),used=Number(bag[1]);
      if(!integer(size)||!integer(used)||used<0||used>size)return null;
      total+=size-used;seen=true;
    }
    return seen?total:null;
  }
  function puzzleActive(){
    try{
      if(E()?.lock?.list?.some(k=>/captcha/i.test(String(k))))return true;
      for(const n of document.querySelectorAll('.captcha-window'))if(visible(n))return true;
      return false;
    }catch{return true;}
  }
  function visible(node){
    if(!node?.isConnected)return false;
    for(let n=node;n?.nodeType===1;n=n.parentElement){
      if(n.hidden||n.inert||n.getAttribute?.('aria-hidden')==='true')return false;
      const style=getComputedStyle(n);
      if(!style||style.display==='none'||style.visibility==='hidden'||style.visibility==='collapse'||Number(style.opacity)===0)return false;
    }
    return [...(node.getClientRects?.()??[])].some(r=>r.width>0&&r.height>0);
  }
  function afkNotification(){
    try{
      // The completed stasis state is a separate overlay from the countdown.
      // Prioritize it if both exist; never treat a disappearing countdown as recovery.
      for(const node of document.querySelectorAll('.stasis-overlay__title')){
        if(!visible(node))continue;
        const text=String(node.textContent??'').replace(/\s+/g,' ').trim();
        if(/STAN NIEAKTYWNOŚCI/i.test(text))
          return {visible:true,seconds:null};
      }
      // Preserve the existing countdown detector and its safety threshold.
      for(const node of document.querySelectorAll('.stasis-incoming-overlay__text')){
        if(!visible(node))continue;
        const text=String(node.textContent??'').replace(/\s+/g,' ');
        if(!/wejdziesz w stan nieaktywności/i.test(text) || !/Wykonaj ruch/i.test(text))continue;
        const count=text.match(/Za\s*(\d+)\s*s/i);
        return {visible:true,seconds:count?Number(count[1]):null};
      }
    }catch{return {visible:true,seconds:null,error:true};} // Unknown visibility is unsafe.
    return {visible:false,seconds:null};
  }
  // v0.3.17.107: ABBY E2 Grupa (night E2 hunting). While it runs, E1 steps aside completely (hunter, PvP, Return,
  // relog scheduler, mail, alerts) and resumes by itself once E2 has stopped and walked back to this E1 map.
  function e2Active(){try{return PAGE.ABBY_E2_GROUP_V010?.state?.running===true;}catch{return false;}}
  function otherBotActive(){
    if(e2Active())return true;
    for(const key of ['ABBY_E1_UNIVERSAL_V0351','ABBY_E1_UNIVERSAL_V034','ABBY_E1_UNIVERSAL_V033','ABBY_E1_KARHU_V032','ABBY_E1_KARHU_V031','ABBY_E1_KARHU_TEST','ABBY_KARHU','ABBY_ASTRATUS','ABBY_E1_UNIVERSAL','ABBY_E1',
                      'ABBY_ANT_QUEEN','ABBY_OSADA','ABBY_E1_UNIVERSAL_V036','ABBY_E1_UNIVERSAL_V037','ABBY_E1_UNIVERSAL_V0310','ABBY_PAGORKI','ABBY_FARM']){
      const api=PAGE[key];if(!api)continue;
      try{if(api?.debug?.()?.state?.running===true||api?.state?.running===true)return true;}
      catch{return true;}
    }
    return false;
  }
  function activeBattle(){
    const b=E()?.battle;
    try{
      const shown=b?.getShow?.()===true||b?.isBattleShow?.()===true;
      const ended=b?.endBattleForMe===true||b?.getEndBattle?.()===true;
      const ws=Object.values(b?.warriorsList||{}).filter(Boolean);
      return {active:shown||(ws.length>=2&&!ended),ended};
    }catch{return {active:true,ended:false};}
  }
  function checkHeroName(){
    const nick=E()?.hero?.d?.nick;
    // The profile describes an E1 spawn, not a permanent character-name restriction.
    // A loaded character ID is the identity boundary for preferences and actions.
    const actual=String(nick??'').trim();
    return !!actual&&loadedForHero===heroId()&&
      (!state.boundHeroNick||actual===state.boundHeroNick);
  }
  function sameIdentity(){return state.hero===heroId()&&state.map===mapId();}
  function loadIdentity(){
    state.hero=heroId();state.map=mapId();state.home=null;state.away=null;state.afkMovement=false;
    state.pending=null;state.checkpointUnreadable=false;state.lastAttemptedId=null;
    state.movement=null;singleMovementRoad=null;state.absentSince=0;state.observedId=null;state.tile='';state.tileSince=0;
    reviewArmed=false;
    try{
      const raw=localStorage.getItem(campKey());
      if(raw){
        const data=JSON.parse(raw);
        if(data.schema!==1||data.hero!==state.hero||data.map!==CFG.map||
          ![data.home?.x,data.home?.y].every(integer)||distance(data.home,CFG.spawn)!==1||
          (data.away&&(!cardinal(data.home,data.away)||distance(data.away,CFG.spawn)!==1)))
          throw Error('Bad camp checkpoint');
        state.home=data.home;state.away=data.away||null;
        state.afkMovement=planningMode==='single'&&!!state.away;
      }
    }catch{state.afkMovement=false;state.home=null;state.away=null;log('INVALID_CAMP_DATA');}
    try{
      const raw=localStorage.getItem(pendingKey());
      if(raw){
        const p=JSON.parse(raw);
        if(p.schema!==2||p.hero!==state.hero||p.map!==CFG.map||
          p.name!==CFG.name||!/^[0-9]+$/.test(String(p.id))||!integer(p.at)||
          !integer(p.attempts)||p.attempts<1||p.attempts>CFG.maxRequestsPerAppearance)
          throw Error('Bad pending record');
        state.pending={...p,restored:true,missingSince:0};state.lastAttemptedId=p.id;
      }
    }catch{state.checkpointUnreadable=true;log('UNREADABLE_PENDING');}
  }
  function persistCamp(){
    try{localStorage.setItem(campKey(),JSON.stringify({schema:1,hero:state.hero,map:CFG.map,
      home:state.home,away:state.away,afkMovement:state.afkMovement}));return true;
    }catch{hold('Could not save camp preferences');return false;}
  }
  function savePending(){
    try{
      if(!sameIdentity())throw Error('Hero/map changed');
      if(state.pending)localStorage.setItem(pendingKey(),JSON.stringify(state.pending));
      else localStorage.removeItem(pendingKey());
      return true;
    }catch{hold('Attack checkpoint storage failed');return false;}
  }
  function clearPending(reason){
    const prev=state.pending;state.pending=null;
    if(!savePending()){state.pending=prev;return false;}
    state.cooldownUntil=now()+CFG.cooldownMs;
    state.lastAttemptedId=prev?.id??state.lastAttemptedId;
    state.lastCycleReason=reason;
    log('ATTACK_SETTLED',{reason,id:prev?.id,attempts:prev?.attempts});return true;
  }
  // Verification auto-resumes; explicit Stop alone persists OFF. Serious safety
  // holds still require review; no CAPTCHA is solved or clicked by ABBY.
  function suspendForVerification(){
    if(state.verificationResumeArmed)return;
    if(!state.running)return;
    state.running=false;
    state.verificationResumeArmed=true;
    state.verificationClearSince=0;
    state.verificationPauses++;
    if(planningMode==='circuit'&&circuit.road&&!circuit.lagPausedAt)
      circuit.lagPausedAt=now();
    state.phase='VERIFICATION';
    state.message='Verification open: finish it manually; ABBY will resume after it closes';
    // Existing requests remain checkpointed. Do not retry a pre-verification
    // request later, because its outcome could have changed while suspended.
    if(state.pending && !state.pending.restored){
      state.pending.restored=true;state.pending.vint=true;
      if(!savePending())return;
    }
    log('VERIFICATION_PAUSED',{pending:!!state.pending});render();
  }
  function hold(message){
    noteHunterStop(recoverableHold(message)?'RECOVERABLE':'FAILURE',message);
    state.running=false;state.phase='PAUSED';state.message=message;
    // All non-verification holds are MANUAL-only, including errors during resume.
    state.verificationResumeArmed=false;state.verificationClearSince=0;
    state.movement=null;singleMovementRoad=null;reviewArmed=false;
    log('PAUSED',{message});issueAttention(message);render();
  }
  // Manual input is higher priority than ABBY-owned paths. Never cancel a foreign
  // path, synthesize user events, or pretend native queued server steps were undone.
  function ownedNativeRoad(){
    if(circuit.active&&circuit.road)return circuit.road;
    return state.movement?singleMovementRoad:null;
  }
  function manualMovementReason(){
    const e=E(),h=e?.hero;
    if(!h||!state.running)return null;
    try{if(typeof e?.inputParser?.getMoveDirection==='function'&&e.inputParser.getMoveDirection())
      return 'Manual keyboard movement active';}
    catch{return 'Cannot inspect native manual direction';}
    try{if(typeof h.getRefFollowObj==='function'&&h.getRefFollowObj())
      return 'Another native follow action is active';}
    catch{return 'Cannot inspect native follow ownership';}
    const owned=ownedNativeRoad(),path=h.autoPath;
    let length;
    try{length=path?.count?.();}catch{return 'Cannot inspect native path ownership';}
    if(owned&&path!==owned)return 'Native route replaced by external/manual movement';
    if(!owned&&Number(length)>0)return 'An external/manual native route is active';
    if(circuit.active&&circuit.stage==='CAMP'&&circuit.campAnchor&&
       !same(pos(),circuit.campAnchor))return 'Character manually left the E1 camp';
    return null;
  }
  function yieldToManual(reason){
    standalonePvp.interrupt('MANUAL_TAKEOVER');
    if(!state.running&&!state.verificationResumeArmed)return false;
    const road=ownedNativeRoad(),h=E()?.hero;
    // Clear ONLY our currently owned local route before handing over; already
    // submitted native/server steps may still finish. Never touch a foreign road.
    if(road&&h?.autoPath===road&&typeof road.clear==='function'){
      try{road.clear();}catch{log('MANUAL_OWNED_ROUTE_CLEAR_FAILED');}
    }
    circuit.active=false;circuit.stage='MANUAL';circuit.road=null;circuit.goal=null;circuit.afkMove=null;
    state.running=false;state.verificationResumeArmed=false;state.verificationClearSince=0;
    state.movement=null;singleMovementRoad=null;state.phase='MANUAL';state.manualTakeovers++;
    state.message='Manual movement takes priority; ABBY remains ON and resumes after movement is settled.';
    // Do not write OFF on a map click or movement key. Only Stop is an OFF action.
    manualStopped=false;manualInputUntil=now()+MANUAL_YIELD_QUIET_MS;manualInputStart=null;
    const saved=saveCharacterPreference(true);
    log('MANUAL_MOVEMENT_PRIORITY',{reason,saved,autoResumeAfterMs:MANUAL_YIELD_QUIET_MS});
    if(!saved)state.message+=' Cannot persist ON preference; inspect browser storage.';
    render();return true;
  }
  function manualInputListener(event){
    if(!event?.isTrusted||(!state.running&&!state.verificationResumeArmed&&
      !(state.phase==='MANUAL'&&runIntent&&!manualStopped)))return;
    const target=event.target;
    if(root?.contains?.(target)||target?.closest?.('#abby-e1-universal-v0314'))return;
    if(target?.closest?.('input, textarea, select, button, a, [contenteditable="true"], [role="button"], .captcha-window, .elite-timer-wnd'))return;
    if(event.type==='keydown'){
      if(/^(ArrowUp|ArrowDown|ArrowLeft|ArrowRight|KeyW|KeyA|KeyS|KeyD)$/i.test(event.code||'')){
        if(state.phase==='MANUAL')manualInputUntil=now()+MANUAL_YIELD_QUIET_MS;
        else yieldToManual('Physical movement key pressed');
      }
      return;
    }
    if(event.type!=='pointerdown'||(event.button!==0&&event.button!==2))return;
    // Block decisions immediately, then look for actual native evidence of manual
    // movement. Opening another panel must not be mistaken for manual navigation.
    const mapSurface=!!target?.closest?.('#map, #ground, #game-map, canvas, .minimap, .mini-map, .map-canvas');
    if(state.phase==='MANUAL'){
      if(mapSurface)manualInputUntil=now()+MANUAL_YIELD_QUIET_MS;
      return;
    }
    manualInputUntil=now()+MANUAL_INPUT_GRACE_MS;
    manualInputStart=pos();
    if(mapSurface)yieldToManual('Manual game-map pointer movement');
  }
  function manualPriorityTick(){
    if(!state.running)return false;
    const reason=manualMovementReason();
    if(reason){yieldToManual(reason);return true;}
    if(manualInputUntil>now()){
      state.phase='MANUAL_INPUT_WAIT';state.message='Waiting for possible manual navigation to settle';
      render();return true;
    }
    if(manualInputUntil&&manualInputStart&&!same(pos(),manualInputStart)){
      yieldToManual('Character moved after direct user input');return true;
    }
    manualInputUntil=0;manualInputStart=null;
    return false;
  }
  function resumeVerificationTick(){
    if(!state.verificationResumeArmed||state.running)return;
    if(!sameIdentity()||!checkHeroName()||
       (planningMode==='circuit'?(mapId()!==groupMap()||!circuit.active):mapId()!==CFG.map))
      return hold('Character or map changed during verification; Start manually');
    if(puzzleActive()){
      state.verificationClearSince=0;
      state.phase='VERIFICATION';
      state.message='Verification open: finish it manually; auto-resume armed';
      return;
    }
    if(!state.verificationClearSince){
      state.verificationClearSince=now();
      state.phase='RESUME_CHECK';state.message='Verification closed; confirming game readiness';
      return;
    }
    if(now()-state.verificationClearSince<CFG.verificationClearStableMs)return;
    const e=E(),h=e?.hero;
    // In particular, never resume through a different lock, battle, death,
    // incomplete movement, another controller, or an invalid camp position.
    if(e?.allInit!==true||e?.lock?.check?.()||
       h?.d?.trade||activeBattle().active||
       !Array.isArray(e?.stepsToSend?.steps)||e.stepsToSend.steps.length!==0||
       h?.rx!==Number(h?.d?.x)||h?.ry!==Number(h?.d?.y)||
       (planningMode==='circuit'&&circuit.road?
         h?.autoPath!==circuit.road:
         h?.autoPath?.count?.()!==0)){
      state.phase='RESUME_CHECK';state.message='Verification closed; waiting for native game to become ready';
      return;
    }
    if(e?.dead===true||Number(h?.d?.warrior_stats?.hp??h?.d?.hp)===0)
      return hold('Dead after verification; recover manually');
    if(bagFree()===0)return hold('Inventory full after verification');
    if(otherBotActive())return hold('Another ABBY bot is active; manual Start required');
    if(state.checkpointUnreadable)return hold('Unreadable attack checkpoint after verification');
    if(state.movement && !same(pos(),state.movement.goal))
      return hold('Interrupted movement after verification; inspect manually');
    // No reset of lastAttemptedId or pending: repeated IDs and unfinished
    // encounters retain their normal duplicate safeguards.
    state.running=true;
    state.verificationResumeArmed=false;state.verificationClearSince=0;
    state.verificationResumes++;
    state.cooldownUntil=Math.max(state.cooldownUntil,now()+400);
    state.phase='WAIT';state.message=`Verification finished; automatically resumed watching ${CFG.name}`;
    log('VERIFICATION_AUTO_RESUMED',{pending:!!state.pending});
  }
  function safeTile(p){
    if(!p||![p.x,p.y].every(integer)||distance(p,CFG.spawn)!==1||same(p,CFG.spawn))return false;
    try{if(E()?.map?.col?.check?.(p.x,p.y))return false;}
    catch{return false;}
    const gates=E()?.map?.gateways?.getList?.();
    if(!Array.isArray(gates))return false;
    if(gates.some(g=>Number(g?.d?.x)===p.x&&Number(g?.d?.y)===p.y))return false;
    if(npcList().some(n=>same(npcPos(n),p)))return false;
    return true;
  }
  function validateCamp(){return cardinal(state.home,state.away)&&
    distance(state.home,CFG.spawn)===1&&distance(state.away,CFG.spawn)===1&&
    safeTile(state.home)&&safeTile(state.away);}
  function setHome(){
    if(state.running)return;
    if(mapId()!==CFG.map||!/^[0-9]+$/.test(heroId())||!checkHeroName())return;
    if(!sameIdentity())loadIdentity();
    const p=pos();if(!safeTile(p)){state.message=`Home must be a free tile adjacent to ${CFG.name} spawn (${CFG.spawn.x},${CFG.spawn.y})`;return render();}
    state.home=p;state.away=null;state.afkMovement=false;
    if(persistCamp()){state.message=`Home set; move ONE cardinal tile, still beside ${CFG.name}, then Set Away`;log('HOME_SET',{home:p});}
    render();
  }
  function setAway(){
    if(state.running||!sameIdentity()||!state.home)return;
    const p=pos();if(!cardinal(state.home,p)||!safeTile(p)){
      state.message='Away must be one clear cardinal step from Home AND adjacent to selected E1 spawn';return render();
    }
    state.away=p;state.afkMovement=false;
    if(persistCamp()){state.message='Away set; manually return Home; Enable AFK recovery and Start';log('AWAY_SET',{away:p});}
    render();
  }
  function toggleAfk(){
    if(state.running||!sameIdentity())return;
    if(!validateCamp()){state.message='Configure valid Home and Away first';return render();}
    state.afkMovement=!state.afkMovement;
    if(persistCamp())state.message=state.afkMovement?'AFK recovery ON; return to Home and Start':'AFK recovery OFF';
    render();
  }
  // Circuit execution shares Universal's battle/attack lifecycle; only navigation is new.
  // Never port the old npc.oncontextmenu attack or any Osada mail/auction services.
  function circuitStops(){
    const preset=currentCircuitPreset();
    if(!preset||preset.mode!=='circuit')return null;
    const stops=preset.locations.map(id=>{
      const p=profiles.find(v=>profileId(v)===id);
      return p&&builtInGroup(activePresetId)&&circuit.boundHeroName?
        {...p,heroName:circuit.boundHeroName}:p;
    });
    if(stops.length<2||stops.some(p=>!p||p.map!==groupMap()||!(p.name in OSADA_TIMER_LABELS)||
       p.heroName.toLowerCase()!==stops[0].heroName.toLowerCase()))return null;
    return stops;
  }
  function circuitSafeTile(p,spawn){
    if(!p||![p.x,p.y].every(integer)||distance(p,spawn)!==1||same(p,spawn))return false;
    try{if(E()?.map?.col?.check?.(p.x,p.y)!==0)return false;}catch{return false;}
    const gates=E()?.map?.gateways?.getList?.();
    if(!Array.isArray(gates)||gates.some(g=>Number(g?.d?.x)===p.x&&Number(g?.d?.y)===p.y))return false;
    return !npcList().some(n=>same(npcPos(n),p));
  }
  function circuitReady(){
    const e=E(),h=e?.hero,p=pos();
    return e?.allInit===true&&!e?.dead&&!puzzleActive()&&
      !e?.lock?.check?.()&&!activeBattle().active&&!h?.d?.trade&&!otherBotActive()&&
      Array.isArray(e?.stepsToSend?.steps)&&e.stepsToSend.steps.length===0&&
      same({x:h?.rx,y:h?.ry},p)&&h?.autoPath?.count?.()===0;
  }
  let circuitPendingYoung=false;
  function circuitPendingClear(stops){
    circuitPendingYoung=false;
    // A verified complete fight may have reached the saved death evidence just
    // before F5; clear only that fully-confirmed checkpoint, AFTER native battle ends.
    // Unknown/partial attacks are never cleared or repeated automatically.
    const safeToSettle=E()?.allInit===true&&
      !activeBattle().active&&!puzzleActive()&&!E()?.lock?.check?.();
    for(const p of stops){
      const key=`ABBY_E1_V0351_PENDING:${location.hostname}:${heroId()}:${profileId(p)}`;
      let raw;
      try{raw=localStorage.getItem(key);}catch{return false;}
      if(raw===null)continue;
      if(!safeToSettle)return false;
      try{
        const v=JSON.parse(raw);
        const complete=v?.schema===2&&v.hero===heroId()&&v.map===p.map&&
          v.name===p.name&&/^\d+$/.test(String(v.id))&&
          Number.isSafeInteger(v.at)&&Number.isSafeInteger(v.attempts)&&v.attempts>=1&&
          v.attempts<=BASE.maxRequestsPerAppearance&&
          v.announcement===true&&v.identity===true&&v.death===true&&
          Number.isSafeInteger(v.announcementAt)&&Number.isSafeInteger(v.deathAt)&&
          v.announcementAt>=v.at&&v.deathAt>=v.at&&v.deathAt<=now()&&
          v.at<=now()&&now()-v.at<24*3600*1000;
        if(!complete){
          // v.56: a partial record older than 10 minutes cannot have a request still in flight (a fight takes seconds),
          // so it is stale. Without this the bot stayed stopped forever after an F5 in the middle of an attack.
          const age=Number.isSafeInteger(v?.at)?now()-v.at:null;
          if(age!==null&&age>60*1000){
            localStorage.removeItem(key);
            if(localStorage.getItem(key)!==null)return false;
            log('STALE_PARTIAL_ATTACK_CLEARED',{name:p.name,ageMin:Math.round(age/60000),raw:String(raw).slice(0,240)});
            if(key===pendingKey()){state.pending=null;}
            continue;
          }
          circuitPendingYoung=true;
          if(now()-(circuit.pendingLogAt||0)>30000){circuit.pendingLogAt=now();log('PENDING_NOT_COMPLETE',{name:p.name,ageMs:age,raw:String(raw).slice(0,240)});}
          return false;
        }
        // Don't destroy the only evidence of a successful fight if storage fails.
        localStorage.removeItem(key);
        if(localStorage.getItem(key)!==null)return false;
        log('RESTORED_COMPLETE_FIGHT_SETTLED',{name:p.name,id:v.id});
        if(key===pendingKey()){state.pending=null;state.lastAttemptedId=v.id;}
      }catch{return false;}
    }
    return true;
  }
  // Restored from ABBY E1 Osada PC v0.6.11 selectTarget():
  // visible (current first, else nearest) -> earliest Minutnik
  // (keep current if within +2s) -> keep current -> nearest.
  // Never exclude the previous elite merely because it was visited.
  // Identity checks are stronger than v0.6.11 and intentionally retained.
  function circuitChoose(stops){
    const current=stops.find(p=>profileId(p)===circuit.stopId)||null;
    const rows=npcList(),here=pos();
    const seen=stops.filter(p=>rows.some(n=>npcName(n).toLowerCase()===p.name.toLowerCase()&&
      Number(n?.d?.lvl)===p.level&&Number(n?.d?.type)===2&&same(npcPos(n),p.spawn)&&npcId(n)));
    if(seen.length){
      if(current&&seen.some(p=>profileId(p)===circuit.stopId))return current;
      return seen.slice().sort((a,b)=>distance(here,a.spawn)-distance(here,b.spawn))[0];
    }
    const timed=stops.map(p=>({p,seconds:readTimerSeconds(p.name)}))
      .filter(v=>Number.isFinite(v.seconds));
    if(timed.length){
      timed.sort((a,b)=>a.seconds-b.seconds);
      const present=timed.find(v=>profileId(v.p)===circuit.stopId);
      return present&&present.seconds<=timed[0].seconds+2?present.p:timed[0].p;
    }
    return current||stops.slice().sort((a,b)=>distance(here,a.spawn)-distance(here,b.spawn))[0]||null;
  }
  function circuitActivateStop(p){
    if(state.pending||state.movement||activeBattle().active||circuit.road)return false;
    const id=profileId(p);
    profile=p;CFG=Object.freeze({...BASE,...p,spawn:Object.freeze({...p.spawn})});
    state.hero='';state.map=null;loadIdentity();
    if(state.pending||state.checkpointUnreadable)return circuitHold('Unresolved checkpoint for '+p.name);
    // Circuit AFK movement uses its own temporary adjacent camp step.
    // Never modify the character's single-E1 Home/Away preferences.
    state.afkMovement=false;state.movement=null;
    circuit.stopId=id;circuit.visitStart=0;circuit.goal=null;circuit.road=null;circuit.campAnchor=null;circuit.afkMove=null;
    state.tile='';state.tileSince=0;state.readyAt=0;
    state.cooldownUntil=Math.max(state.cooldownUntil,now()+200);
    log('CIRCUIT_TARGET',{name:p.name,spawn:p.spawn});return true;
  }
  function circuitHold(message){
    circuit.active=false;circuit.errors++;circuit.stage='HOLD';
    // Do not claim to cancel an already queued native movement on the server.
    circuit.road=null;circuit.goal=null;circuit.afkMove=null;
    hold('Circuit HOLD: '+message);return false;
  }
  function startCircuit(automatic=false){
    const accountPolicy=accountRunPolicy();if(!accountPolicy.known||accountPolicy.stopped)return false;
    automatic=automatic===true;
    restoreCharacterPreference();
    if(!automatic){manualStopped=false;explicitCharacterStop=false;manualInputUntil=0;
      if(!saveCharacterPreference(true))return hold('Could not save ON setting for this character');}
    const e=E(),nick=String(e?.hero?.d?.nick||'').trim();
    if(mapId()!==groupMap())return hold('Manually travel to '+groupName()+' ('+groupMap()+') before Start');
    if(!/^\d+$/.test(heroId())||e?.allInit!==true||!nick)
       return hold('Game or character not ready for Osada');
    // For the built-in Osada group, bind to the selected game's actual character
    // and then protect that exact hero ID/name throughout the session.
    if(builtInGroup(activePresetId))circuit.boundHeroName=nick;
    const stops=circuitStops();
    if(!stops)return hold('Osada 3-E1 group profiles unavailable');
    if(!builtInGroup(activePresetId)&&nick.toLowerCase()!==stops[0].heroName.toLowerCase())
       return hold('Selected hero does not match the custom circuit');
    if(bagFree()===0||e?.dead===true)return hold('Inventory full or character dead');
    if(otherBotActive())return hold('Another hunting bot is running');
    const verification=puzzleActive();
    if(activeBattle().active||(!verification&&e?.lock?.check?.()))
      return hold('Battle/lock open; finish manually before starting circuit');
    if(!verification&&!circuitReady())return hold('Native movement/game not settled; finish manual movement first');
    if(!state.checkpointUnreadable&&!circuitPendingClear(stops)&&circuitPendingYoung&&automatic)return; // v.73: a fresh attack record under 60 s old is just lag; retry shortly instead of stopping
    if(state.checkpointUnreadable||!circuitPendingClear(stops)||state.pending)
      return hold('Unresolved saved E1 attack; manually review first');
    if(!verification&&manualInputUntil>now())return hold('User interaction is still settling; press Start after manual movement');
    state.hero=heroId();state.map=mapId();state.boundHeroNick=nick;
    circuit.active=true;circuit.presetId=activePresetId;circuit.stage='SELECT';
    circuit.goal=null;circuit.road=null;circuit.stopId=null;circuit.visitStart=0;circuit.campAnchor=null;circuit.afkMove=null;
    circuit.lastPosition=null;circuit.legAt=0;circuit.routeRetries=0;circuit.lagPausedAt=0;
    state.running=true;state.verificationResumeArmed=false;state.phase='CIRCUIT';
    if(!automatic&&!saveCharacterPreference(true))return circuitHold('Cannot save auto-start setting for this character');
    resolveHunterStop();log('CIRCUIT_STARTED',{stops:stops.map(p=>p.name)});
    if(verification){suspendForVerification();return;}
    circuitTick();
  }
  function circuitMoveTo(p){
    if(!circuitReady())return false;
    const here=pos(),opts=[];
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
      if(dx===0&&dy===0)continue;
      const q={x:p.spawn.x+dx,y:p.spawn.y+dy};
      if(circuitSafeTile(q,p.spawn))opts.push(q);
    }
    opts.sort((a,b)=>(Math.abs(a.x-here.x)+Math.abs(a.y-here.y))-
      (Math.abs(b.x-here.x)+Math.abs(b.y-here.y)));
    if(!opts.length)return circuitHold('No safe adjacent destination for '+p.name);
    const goal=opts[0],h=E().hero,prev=h.autoPath;
    if(same(here,goal)){circuit.visitStart=now();circuit.stage='CAMP';circuit.campAnchor={...here};circuit.arrivals++;
      log('CIRCUIT_ARRIVED',{name:p.name,goal,alreadyThere:true});confirmRecoveredRoute();return true;}
    if(typeof h.autoGoTo!=='function')return circuitHold('Native autoGoTo unavailable');
    // One bounded destination per leg; no retry or external path cancellation.
    try{h.autoGoTo(goal,false);}catch(err){return circuitHold('Native path call failed: '+String(err));}
    const path=h.autoPath;
    if(!path||typeof path.count!=='function'||path.count()<=0||
       (path===prev&&prev.count?.()===0))return circuitHold('Native path not confirmed after request; inspect position');
    circuit.road=path;circuit.goal=goal;circuit.from=here;circuit.legAt=now();
    circuit.routeRetries=0;circuit.lagPausedAt=0;
    circuit.lastAt=now();circuit.lastPosition=here;circuit.stage='TRAVEL';circuit.legs++;
    log('CIRCUIT_PATH',{name:p.name,from:here,goal});return true;
  }
  function circuitRetryRoute(reason){
    if(circuit.routeRetries>=40)return requestRecoveryReload(reason); // keep retrying through long lag instead of stopping
    const e=E(),h=e?.hero,p=pos(),goal=circuit.goal;
    if(!circuit.active||!state.running||puzzleActive()||activeBattle().active||
       state.pending||!sameIdentity()||e?.allInit!==true||e?.lock?.check?.()||
       h?.d?.trade||!Array.isArray(e?.stepsToSend?.steps)||e.stepsToSend.steps.length!==0||
       h?.rx!==p.x||h?.ry!==p.y||!goal||!circuitSafeTile(goal,CFG.spawn)){
      state.phase='CIRCUIT_RECOVERY_WAIT';state.message='Waiting for native movement to settle before bounded retry';
      if(now()-(circuit.retryLogAt||0)>10000){circuit.retryLogAt=now();
        log('CIRCUIT_RETRY_BLOCKED',{reason,hidden:document.hidden,puzzle:!!puzzleActive(),battle:!!activeBattle().active,pending:!!state.pending,allInit:e?.allInit,tickSuccess:e?.tickSuccess,lock:!!e?.lock?.check?.(),trade:!!h?.d?.trade,steps:e?.stepsToSend?.steps?.length,rx:h?.rx,ry:h?.ry,pos:p,pathCount:h?.autoPath?.count?.(),sameRoad:h?.autoPath===circuit.road});}
      return false;
    }
    // Only clear the road still owned by this bot. This is local road cancellation,
    // NOT a confirmed cancellation of requests already sent to the server.
    if(h?.autoPath!==circuit.road||typeof circuit.road?.clear!=='function')
      return circuitHold('Route ownership lost; cannot safely retry');
    try{
      const old=circuit.road;
      old.clear();
      if(h.autoPath!==old||h.autoPath.count?.()!==0)return circuitHold('Old native road did not settle');
      const n=circuit.routeRetries+1;
      circuit.routeRetries=n;state.movementRetries++;log('CIRCUIT_ROUTE_RETRY',{attempt:n,reason,goal});
      h.autoGoTo(goal,false);
      const path=h.autoPath;
      if(!path||typeof path.count!=='function'||path.count()<=0)
        return circuitHold('Retry native path unavailable; inspect before continuing');
      circuit.road=path;circuit.lastPosition=p;circuit.lastAt=now();circuit.legAt=now();
      circuit.stage='TRAVEL';return true;
    }catch(error){return circuitHold('Native route retry failed: '+String(error?.message||error));}
  }
  function circuitTrackMovement(){
    const e=E(),h=e?.hero,p=pos(),goal=circuit.goal;
    if(!goal||!circuit.road||h?.autoPath!==circuit.road)
      return circuitHold('Movement road replaced or lost');
    if(mapId()!==groupMap())return circuitHold('Map changed during travel');
    if(activeBattle().active||puzzleActive()||e?.lock?.check?.())
      return circuitHold('Movement interrupted by battle/verification/lock');
    if(!same(p,circuit.lastPosition)){circuit.lastPosition=p;circuit.lastAt=now();}
    if(now()-circuit.lastAt>CIRCUIT_STALL_MS||now()-circuit.legAt>CIRCUIT_LEG_MS)
      return circuitRetryRoute('Movement stalled or exceeded leg deadline');
    if(same(p,goal)&&h?.rx===p.x&&h?.ry===p.y&&
       e?.stepsToSend?.steps?.length===0&&h?.autoPath?.count?.()===0){
      circuit.road=null;circuit.goal=null;circuit.visitStart=now();circuit.arrivals++;
      circuit.stage='CAMP';circuit.campAnchor={...p};state.tile='';state.tileSince=0;
      log('CIRCUIT_ARRIVED',{name:CFG.name,at:p});confirmRecoveredRoute();return true;
    }
    state.phase='CIRCUIT_MOVE';state.message=`Travelling to ${CFG.name}: ${goal.x},${goal.y}`;
    return false;
  }
  // A distinct one-cardinal-tile AFK recovery for built-in 3-E1 groups.
  // Do not reuse single E1 Home/Away or initiate periodic movement.
  // A native move is only allowed after an observed countdown or FULL STASIS,
  // from an established camp, with no visible group E1 and no pending battle.
  function circuitAfkBegin(warning){
    if(!warning?.visible||warning.error||!circuit.active||!state.running||
       circuit.stage!=='CAMP'||circuit.afkMove||circuit.road||state.pending||
       state.movement||activeBattle().active||puzzleActive())return false;
    if(warning.seconds!==null&&warning.seconds<CFG.afkMinimumSeconds)
      return circuitHold('Group AFK warning almost expired; safe recovery not guaranteed');
    const stops=circuitStops();
    if(!stops||!same(pos(),circuit.campAnchor)||!circuitSafeTile(pos(),CFG.spawn))
      return circuitHold('Group AFK camp not verified; inspect position manually');
    const rows=npcList();
    if(stops.some(p=>rows.some(n=>npcName(n).toLowerCase()===p.name.toLowerCase()&&
         Number(n?.d?.lvl)===p.level&&Number(n?.d?.type)===2&&same(npcPos(n),p.spawn))))
      return false; // Never move while a registered E1 is visible.
    if(!circuitReady()){
      state.phase='AFK_BLOCKED';state.message='Waiting for safe native game state before group AFK step';
      return false;
    }
    const from=pos(),options=[
      {x:from.x+1,y:from.y},{x:from.x-1,y:from.y},
      {x:from.x,y:from.y+1},{x:from.x,y:from.y-1}
    ].filter(p=>cardinal(from,p)&&circuitSafeTile(p,CFG.spawn));
    if(!options.length)return circuitHold('No safe one-tile AFK move beside this E1');
    // Keep the entire path at exactly one cardinal step. Do not approach/chase.
    const goal=options[0],h=E().hero;
    try{
      h.autoGoTo(goal,false);
      const road=h.autoPath;
      if(Number(road?.count?.())!==1||!same(road?.get?.(0),goal))
        return circuitHold('Group AFK native one-tile route unverified; inspect manually');
      circuit.road=road;circuit.goal=goal;circuit.stage='AFK_MOVE';
      circuit.afkMove={from,goal,stage:'TRAVEL',startedAt:now(),reachedAt:0};
      state.movements++;
      state.phase='AFK_MOVING';state.message='Group AFK: verifying one-tile movement';
      log('GROUP_AFK_ONE_TILE_SENT',{from,to:goal,warningSeconds:warning.seconds});
      return true;
    }catch(error){return circuitHold('Group AFK native movement failed: '+String(error?.message||error));}
  }
  function circuitAfkTick(warning){
    const move=circuit.afkMove,e=E(),h=e?.hero,p=pos();
    if(!move||!circuit.road||h?.autoPath!==circuit.road||
       !sameIdentity()||mapId()!==groupMap()||!state.running||
       activeBattle().active||e?.dead||puzzleActive()||e?.lock?.check?.())
      return circuitHold('Group AFK movement interrupted or road ownership lost');
    if(move.stage==='TRAVEL'){
      if(same(p,move.goal)){
        if(h?.rx===p.x&&h?.ry===p.y&&
           e?.stepsToSend?.steps?.length===0&&h?.autoPath?.count?.()===0){
          move.stage='VERIFY_CLEAR';move.reachedAt=now();
          log('GROUP_AFK_TILE_REACHED',{at:p});
        }
      }else if(!same(p,move.from))return circuitHold('Group AFK character shifted unexpectedly');
      if(move.stage==='TRAVEL'&&now()-move.startedAt>CFG.movementTimeoutMs)
        return circuitHold('Group AFK one-tile movement timed out');
    }
    if(move.stage==='VERIFY_CLEAR'){
      if(!same(p,move.goal))return circuitHold('Group AFK destination changed during verification');
      if(!warning.visible&&!warning.error&&circuitReady()){
        circuit.road=null;circuit.goal=null;circuit.afkMove=null;
        circuit.campAnchor={...p};circuit.stage='CAMP';
        state.afkRecoveries++;state.afkAlertLogged=false;
        state.phase='WAIT';state.message='Group AFK warning cleared; waiting at camp';
        log('GROUP_AFK_RECOVERED',{at:p});
        return true;
      }
      if(now()-move.reachedAt>CFG.afkClearTimeoutMs)
        return circuitHold('Group AFK move completed but warning not verified cleared');
    }
    state.phase='AFK_MOVING';state.message='Group AFK: awaiting safe arrival and warning clearance';
    return false;
  }
  function circuitTick(){
    if(!circuit.active){inspectCircuit();state.phase=state.running?'OFF':state.phase;
      if(state.running)state.running=false;render();return;}
    const stops=circuitStops();
    if(!stops||circuit.presetId!==activePresetId||mapId()!==groupMap()||heroId()!==state.hero||
       (circuit.boundHeroName&&String(E()?.hero?.d?.nick||'').trim()!==circuit.boundHeroName))
      return circuitHold('Circuit preset/map/character changed');
    const warn=afkNotification();state.afkWarning=warn.visible;state.afkSeconds=warn.seconds;
    if(puzzleActive()){
      if(circuit.afkMove)return circuitHold('Verification interrupted group AFK movement; inspect manually');
      suspendForVerification();return render();
    }
    if(state.verificationResumeArmed){resumeVerificationTick();return render();}
    if(!state.running)return render();
    // At high ping tickSuccess is false for each request round trip; while camping next to the target only allInit is required (attackTick keeps its own settle checks).
    if(!E()?.allInit){
      if(!circuit.lagPausedAt)circuit.lagPausedAt=now();
      state.phase='WAIT';state.message='Waiting for native game readiness';
      if(now()-(circuit.waitLogAt||0)>10000){circuit.waitLogAt=now();
        log('CIRCUIT_WAIT_DETAIL',{allInit:E()?.allInit,tickSuccess:E()?.tickSuccess,hidden:document.hidden,visibility:document.visibilityState,waitedMs:circuit.lagPausedAt?now()-circuit.lagPausedAt:0,pos:pos()});}
      return render();
    }
    if(circuit.lagPausedAt){
      const elapsed=now()-circuit.lagPausedAt;
      circuit.lastAt+=elapsed;circuit.legAt+=elapsed;circuit.lagPausedAt=0;
    }
    if(E()?.dead||Number(E()?.hero?.d?.warrior_stats?.hp??E()?.hero?.d?.hp)===0)
      return circuitHold('Character died');
    if(bagFree()===0||otherBotActive())return circuitHold('Full bag or competing bot');
    if(circuit.stage==='AFK_MOVE'){circuitAfkTick(warn);return render();}
    if(circuit.stage==='TRAVEL'){circuitTrackMovement();return render();}
    if(circuit.stage==='SELECT'){
      if(state.pending||activeBattle().active||!circuitReady())return render();
      const p=circuitChoose(stops);
      if(!p)return circuitHold('No selected target');
      if(!circuitActivateStop(p))return render();
      circuit.stage='APPROACH';
    }
    if(circuit.stage==='APPROACH'){
      const p=stops.find(v=>profileId(v)===circuit.stopId);
      if(!p)return circuitHold('Target profile missing');
      if(!circuitReady()){state.phase='WAIT';state.message='Waiting for native movement readiness';return render();}
      circuitMoveTo(p);return render();
    }
    if(circuit.stage!=='CAMP')return render();
    // Stop on mismatched visible identities rather than approaching/attacking a lookalike.
    const wrong=npcList().filter(n=>npcName(n).toLowerCase()===CFG.name.toLowerCase()&&
      same(npcPos(n),CFG.spawn)&&Number(n?.d?.lvl)!==CFG.level);
    if(wrong.length)return circuitHold(`Verify live level of ${CFG.name}; configured ${CFG.level}`);
    if(distance(pos(),CFG.spawn)!==1)return circuitHold('Character left the selected spawn ring');
    // Preserve native direct attacks, pending request checkpoint and verification gates.
    singleTick();
    if(!state.running||state.pending||activeBattle().active)return;
    // Prefer verified warning recovery over choosing another timed spawn.
    // Group travel/attacks still have priority whenever a registered E1 is visible.
    if(warn.visible&&!warn.error){
      circuitAfkBegin(warn);
      if(circuit.stage==='AFK_MOVE'||!state.running||state.phase==='AFK_BLOCKED')return render();
    }
    // The original Osada script re-evaluated Minutnik while hunting, rather than
    // forcing an 18s rotation or excluding the last E1. Re-evaluate only from a
    // settled camp (never replace a road or pending attack in mid-flight).
    if(!circuitReady())return;
    const next=circuitChoose(stops);
    if(next&&profileId(next)!==circuit.stopId){
      circuit.visits++;log('CIRCUIT_TARGET_RESELECTED',{
        from:CFG.name,to:next.name,
        timers:stops.map(p=>({name:p.name,seconds:readTimerSeconds(p.name)}))
      });
      circuit.stage='SELECT';circuit.visitStart=0;
    }
  }
  function start(automatic=false){
    const accountPolicy=accountRunPolicy();
    if(!accountPolicy.known||accountPolicy.stopped||orphanedPvpRecovery(preferenceScope())||!standaloneSessionAuthorized||!standaloneSessionIdentity||standaloneSessionKey()!==standaloneSessionIdentity)return {status:'ACCOUNT_STOP_OR_IDENTITY_HOLD'};
    automatic=automatic===true;
    if(destroyed||state.running||state.verificationResumeArmed)return;
    restoreCharacterPreference();
    if(!selectionKnown)return hold('Saved character selection unavailable; select an E1 before Start');
    if(!automatic){manualStopped=false;explicitCharacterStop=false;manualInputUntil=0;if(recoveryToken){
      recoveryToken=null;try{sessionStorage.removeItem(reloadKey(heroId()));}catch{}
    }
      if(!saveCharacterPreference(true))return hold('Could not save ON setting for this character');
    }
    const blocker=autoResumeBlocker();if(blocker){noteHunterStop(blocker==='CHECKPOINT_UNREADABLE'?'FAILURE':'RECOVERABLE','Waiting for safe recovery: '+blocker);state.running=false;state.phase='PAUSED';state.message='ON; waiting for safe recovery: '+blocker;return render();}
    if(planningMode==='circuit'){startCircuit(automatic);return;}
    if(mapId()!==CFG.map)return hold(`Wrong map: go to ${CFG.mapName} (${CFG.map})`);
    if(E()?.allInit!==true||!/^[0-9]+$/.test(heroId())||!checkHeroName())return hold(`Game/character not ready or hero does not match ${CFG.heroName}`);
    if(!sameIdentity())loadIdentity();
    if(state.checkpointUnreadable)return hold('Unreadable checkpoint; inspect storage before restarting');
    // A valid stored attempt is allowed: monitor disappearance, but never retry it after reload.
    if(E()?.dead===true||Number(E()?.hero?.d?.warrior_stats?.hp??E()?.hero?.d?.hp)===0)return hold('Dead; recover manually');
    if(bagFree()===0)return hold('Inventory full');
    if(otherBotActive())return hold('Another ABBY bot is active; stop it first');
    if(puzzleActive()){
      if(!automatic&&!saveCharacterPreference(true))return hold('Cannot save auto-start setting for this character');
      state.running=true; // Explicit Start while verification is open arms ONE auto-resume.
      suspendForVerification();return;
    }
    try{ensureCamp();}catch{}
    campWalkDrop();
    if(!automatic&&!saveCharacterPreference(true))return hold('Cannot save auto-start setting for this character');
    state.verificationResumeArmed=false;state.verificationClearSince=0;
    state.boundHeroNick=String(E()?.hero?.d?.nick||'').trim();
    state.running=true;state.phase='WAIT';state.message=`Watching ${CFG.name}; adjacent-only; waiting for AFK warning`;
    state.cooldownUntil=now()+400;state.movement=null;
    state.tile='';state.tileSince=0;state.readyAt=0;state.observedId=null;
    resolveHunterStop();log('START',{hero:state.hero,map:state.map,afkMovement:state.afkMovement});render();
  }
  function stop(){
    standaloneSessionAuthorized=false;standaloneSessionIdentity=null;const pvpStopped=standalonePvp.stop();pvpMessage='Explicit E1 Stop';
    manualInputUntil=0;manualInputStart=null;singleMovementRoad=null;
    manualStopped=true;runIntent=false;explicitCharacterStop=true;
    const relayWasEnabled=!!(sched.enabled&&!sched.manualStop);
    if(typeof schedDisable==='function')schedDisable(true); // Explicit hunter Stop also stops relogging.
    noteHunterStop('MANUAL','Explicit E1 Stop',false);const accountSaved=writeAccountStop(true,relayWasEnabled);
    const saved=saveCharacterPreference(false);
    // Avoid restarting even if preference storage fails in this page session.
    state.verificationResumeArmed=false;state.verificationClearSince=0;
    state.running=false;state.movement=null;state.phase='OFF';
    state.message=state.pending?'Stopped; pending attempt retained':'Stopped';
    if(circuit.active){circuit.active=false;circuit.stage='OFF';
      if(circuit.road)state.message='Stopped circuit; native game path may still be moving. Wait for full stop before restarting';
      circuit.road=null;circuit.goal=null;circuit.afkMove=null;log('CIRCUIT_STOP');}
    reviewArmed=false;log('STOP',{saved});
    if(!accountSaved)state.message='Stopped in this page, but account Stop persistence is uncertain; do not reload until storage is reviewed';else if(!saved)state.message='Account stopped; character preference unavailable and left unchanged';if(pvpStopped?.effectsInstalled)state.message+=' PvP cleanup uncertain; native fence retained. Copy debug; no restart.';render();
  }
  function reviewAttack(){
    if(!sameIdentity()){state.message='Character/map must match before resetting';return render();}
    if(!state.pending&&!state.checkpointUnreadable){state.message='No stored attack for this character/map';return render();}
    if(activeBattle().active)return hold('Cannot reset while a battle is active');
    if(!reviewArmed){reviewArmed=true;state.message='Confirm reset to acknowledge stored attempt (does not cancel a game request)';return render();}
    reviewArmed=false;
    if(state.checkpointUnreadable){
      try{localStorage.removeItem(pendingKey());state.checkpointUnreadable=false;log('UNREADABLE_CHECKPOINT_CLEARED');}
      catch{hold('Could not clear unreadable checkpoint');return;}
    }else if(!clearPending('MANUAL_RESET'))return;
    state.running=false;state.phase='OFF';state.message='Checkpoint reset. Press Start manually.';render();
  }
  function markPending(type){
    const p=state.pending;
    if(!p||p.restored||p.map!==mapId()||p.hero!==heroId())return false;
    if(type==='announcement'&&!p.announcement){
      p.announcement=true;p.announcementAt=now();state.confirmedFights++;
      log('OWN_FIGHT_ANNOUNCED',{id:p.id,hero:CFG.heroName,npc:CFG.name});
      if(!savePending())return false;
    }
    if(type==='identity'&&!p.identity){p.identity=true;log('NPC_ID_IN_BATTLE',{id:p.id});if(!savePending())return false;}
    if(type==='death'&&!p.death){p.identity=true;p.death=true;p.deathAt=now();
      log('TARGET_DIED_IN_BATTLE',{id:p.id});if(!savePending())return false;}
    return true;
  }
  function targetNameInText(txt){
    const escaped=CFG.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    return new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}(?=$|[^\\p{L}\\p{N}])`,'iu').test(txt);
  }
  function observeNode(node){
    if(!node||node.nodeType!==1||node.closest?.('#abby-e1-universal-v0311'))return;
    // Only game combat announcements, not chat text or ABBY's own status panel.
    const messages=[];
    const parentMessage=node.closest?.('.battle-msg.txt');
    if(parentMessage)messages.push(parentMessage);
    if(node.matches?.('.battle-msg.txt')&&!messages.includes(node))messages.push(node);
    for(const el of node.querySelectorAll?.('.battle-msg.txt')??[])messages.push(el);
    for(const el of messages){
      const txt=String(el.textContent??'').replace(/\s+/g,' ').trim();
      if(!txt||!state.pending||state.pending.restored)continue;
      const match=txt.match(/Rozpoczęła się walka pomiędzy\s+(.+?)\s*\(\s*\d+\s*\w\s*\)\s+a\s+(.+?)\s*\(\s*\d+\s*\w\s*\)/i);
      if(match){
        const a=match[1].trim().toLowerCase(),b=match[2].trim().toLowerCase();
        const ownNick=String(E()?.hero?.d?.nick??'').trim().toLowerCase();
        if(sameIdentity()&&ownNick&&((a===ownNick&&b===CFG.name.toLowerCase())||
           (b===ownNick&&a===CFG.name.toLowerCase())))markPending('announcement');
      }else if(/losowan/i.test(txt)){
        log('LOTTERY_NOTICE_UNCLASSIFIED',{text:txt.slice(0,240)});state.lotteryNotices++;
      }
    }
    const warriors=[];
    const parentWarrior=node.closest?.('.one-warrior');
    if(parentWarrior)warriors.push(parentWarrior);
    if(node.matches?.('.one-warrior')&&!warriors.includes(node))warriors.push(node);
    for(const el of node.querySelectorAll?.('.one-warrior')??[])warriors.push(el);
    for(const el of warriors){
      const p=state.pending;
      if(!p||p.restored||!String(el.className).split(/\s+/).includes('one-warrior--npc'))continue;
      const classes=String(el.className).split(/\s+/);
      if(!classes.includes(`other-id-battle--${p.id}`))continue;
      if(!targetNameInText(String(el.textContent??'')))continue;
      markPending('identity');
      if(classes.includes('die-warrior'))markPending('death');
    }
  }
  function observeMutations(records){
    for(const record of records){
      if(record.type==='attributes'){
        observeNode(record.target);
      }else if(record.type==='characterData'){
        observeNode(record.target?.parentElement);
      }else{
        for(const node of record.addedNodes??[])observeNode(node.nodeType===3?node.parentElement:node);
      }
    }
  }
  function battleMatchesByEngine(){
    const p=state.pending,b=E()?.battle;if(!p||!b?.warriorsList||!sameIdentity())return false;
    return !!b.warriorsList[p.hero] && Object.values(b.warriorsList).some(w=>{
      try{return w?.npc===true&&String(w.getOriginalId?.())===p.id;}
      catch{return false;}
    });
  }
  function afkMovementReady(){
    const e=E(),h=e?.hero;
    return state.running&&state.afkMovement&&!state.pending&&!state.movement&&
      sameIdentity()&&e?.allInit===true&&e?.dead!==true&&
      !puzzleActive()&&!e?.lock?.check?.()&&!h?.d?.trade&&!activeBattle().active&&
      !findTarget()&&!otherBotActive()&&
      Array.isArray(e?.stepsToSend?.steps)&&e.stepsToSend.steps.length===0&&
      h?.rx===Number(h?.d?.x)&&h?.ry===Number(h?.d?.y)&&
      h?.autoPath?.count?.()===0&&typeof h?.autoGoTo==='function';
  }
  function issueAfkStep(warning){
    const p=pos(),goal=same(p,state.home)?state.away:same(p,state.away)?state.home:null;
    if(!goal||!cardinal(p,goal)||!validateCamp()||!afkMovementReady())return false;
    if(warning.seconds!==null&&warning.seconds<CFG.afkMinimumSeconds){
      hold(`AFK warning has only ${warning.seconds}s left; recovery not safely guaranteed`);return false;
    }
    const e=E(),h=e.hero;
    // autoGoTo may trigger native movement before its path can be inspected.
    // This is restricted to an approved one-cardinal-tile destination; LIVE safety not yet proven.
    try{
      h.autoGoTo(goal,false);
      const path=h.autoPath;
      if(Number(path?.count?.())!==1||!same(path?.get?.(0),goal)){
        hold('Native one-tile route not confirmed; inspect character manually');return false;
      }
      singleMovementRoad=path;
      state.movement={from:p,goal,startedAt:now(),stage:'TRAVEL',warnStart:warning.seconds};
      state.movements++;log('AFK_ONE_TILE_SENT',{from:p,to:goal});return true;
    }catch(error){hold('Native movement request failed: '+String(error?.message??error));return false;}
  }
  function trackMovement(warning){
    const move=state.movement;if(!move)return;
    const p=pos();
    if(move.stage==='TRAVEL'){
      if(same(p,move.goal)){
        move.stage='VERIFY_CLEAR';move.reachedAt=now();
        log('AFK_DESTINATION_REACHED',{goal:move.goal});
      }else if(!same(p,move.from)||now()-move.startedAt>CFG.movementTimeoutMs){
        state.afkFailures++;hold('AFK movement position unverified / timed out');return;
      }
    }
    if(move.stage==='VERIFY_CLEAR'){
      if(!same(p,move.goal)){state.afkFailures++;hold('Character shifted after AFK movement');return;}
      if(!warning.visible){state.afkRecoveries++;log('AFK_WARNING_CLEARED',{at:p});state.movement=null;singleMovementRoad=null;
        state.phase='WAIT';state.message=`AFK warning cleared; watching ${CFG.name}`;return;}
      if(now()-move.reachedAt>CFG.afkClearTimeoutMs){state.afkFailures++;
        hold('Moved but AFK warning did not disappear; manual inspection needed');}
    }
  }
  // One pending appearance, not a requirement to identify the lottery winner.
  // Outcome evidence may still be recorded, but is not necessary to resume camping.
  function finishAppearance(reason){
    const p=state.pending;
    if(!p)return false;
    if(!clearPending(reason))return false;
    if(reason==='TARGET_DISAPPEARED'){
      // NPC IDs can be reused across appearances; sustained absence is required.
      // Unlock only after a sustained absence, not after a single missed frame.
      state.lastAttemptedId=null;state.observedId=null;state.readyAt=0;
      state.absentSince=now();
    }
    state.completedAppearances++;
    if(reason==='OWN_BATTLE_DEATH_EVIDENCE'){try{dpNoteKill();}catch{}}
    state.phase='WAIT';state.message=`Appearance handled; waiting for ${CFG.name}`;
    log('APPEARANCE_FINISHED',{id:p.id,requests:p.attempts,reason});
    return true;
  }
  function requestRetry(n,p){
    const e=E(),here=pos();
    if(!n||npcId(n)!==p.id||!adjacent(n)||p.restored||
       state.movement||!sameIdentity()||activeBattle().active||
       e?.allInit!==true||e?.dead===true||
       puzzleActive()||e?.lock?.check?.()||e?.hero?.d?.trade||
       !Array.isArray(e?.stepsToSend?.steps)||e.stepsToSend.steps.length!==0||
       e.hero?.rx!==here.x||e.hero?.ry!==here.y||e.hero?.autoPath?.count?.()!==0||
       typeof e.hero?.heroAtackRequest!=='function')return false;
    // Save the consumed retry *before* invoking the native call: prevents duplicates on refresh.
    const before={...p};
    p.attempts=2;p.lastRequestAt=now();
    if(!savePending()){state.pending=before;return false;}
    try{
      e.hero.heroAtackRequest(Number(p.id),true);
      state.attacks++;state.retryRequests++;
      log('ATTACK_RETRY_REQUESTED',{id:p.id,attempt:2});
      return true;
    }catch(error){
      // Conservatively keep the consumed retry; call may have reached the game before throwing.
      hold('Retry call threw; no more retries: '+String(error?.message??error));
      return false;
    }
  }
  function pendingTick(){
    const p=state.pending;if(!p)return;
    if(battleMatchesByEngine()&&!p.announcement){markPending('announcement');log('ENGINE_BATTLE_MATCH',{id:p.id});}
    // Very fast kills can finish before the 'fight started' text is seen: our own attack + the target dying in our battle window is enough.
    if(!p.announcement&&p.identity&&p.death&&sameIdentity()&&p.deathAt&&p.lastRequestAt&&p.deathAt>=p.lastRequestAt&&p.deathAt-p.lastRequestAt<=30000){
      markPending('announcement');log('OWN_FIGHT_INFERRED',{id:p.id});
    }
    if(p.announcement&&p.identity&&p.death){
      if(now()-(p.deathAt??now())>=CFG.resultGraceMs){
        state.targetDeathsInOwnFight++;finishAppearance('OWN_BATTLE_DEATH_EVIDENCE');
      }
      return;
    }
    // Never confuse an active battle with Karhu disappearance or a failed request.
    if(activeBattle().active){state.phase='BATTLE';state.message='Battle active; no further attack';return;}
    const n=findTarget();
    if(!n||npcId(n)!==p.id){
      if(!p.missingSince){p.missingSince=now();log('TARGET_MISSING',{id:p.id});if(!savePending())return;}
      const requiredAbsent=p.restored?CFG.restoredAbsenceMs:CFG.despawnConfirmMs;
      if(now()-p.missingSince>=requiredAbsent){
        finishAppearance('TARGET_DISAPPEARED');
      }else{state.phase='VERIFY';state.message=`${CFG.name} missing; confirming appearance ended`;}
      return;
    }
    if(p.missingSince){p.missingSince=0;if(!savePending())return;}
    if(p.restored){
      // A verification popup interrupted our own attack and the target is still alive and untouched (no battle, no combat evidence):
      // after a wait the attack is safe to repeat, instead of waiting for a target that will never disappear.
      if(p.vint&&!p.announcement&&!p.identity&&!p.death&&state.running&&sameIdentity()&&E()?.dead!==true&&
         !activeBattle().active&&now()-(p.lastRequestAt??p.at)>=30000){
        log('ATTACK_REISSUED_AFTER_VERIFICATION',{id:p.id});
        if(clearPending('VERIFICATION_ATTACK_NOT_STARTED')){state.lastAttemptedId=null;state.observedId=null;state.readyAt=0;}
        return;
      }
      state.phase='WAIT';state.message=`Previous attack restored; waiting for this ${CFG.name} to disappear`;return;
    }
    if(p.announcement||p.identity||p.death){
      state.phase='VERIFY';state.message='Own combat evidence observed; no retry needed';return;
    }
    if(p.attempts<CFG.maxRequestsPerAppearance &&
       now()-(p.lastRequestAt??p.at)>=CFG.retryAfterMs){
      if(requestRetry(n,p)){
        state.phase='VERIFY';state.message='Second and final attack request sent; watching appearance';
      }else if(state.running){state.phase='WAIT';state.message='Retry blocked until native game is ready';}
      return;
    }
    state.phase='VERIFY';
    state.message=p.attempts>1?`Two attack requests sent; waiting for ${CFG.name} to disappear`:
      `Attack sent; watching ${CFG.name} (no lottery verification needed)`;
  }
  function attackTick(n){
    const e=E(),p=pos(),id=npcId(n);
    if(!id||!adjacent(n)||state.movement||now()<state.cooldownUntil||state.pending)return;
    if(id===state.lastAttemptedId){state.phase='WAIT';state.message=`This visible ${CFG.name} instance was already attempted`;return;}
    const tile=`${p.x},${p.y}`;
    if(state.tile!==tile){state.tile=tile;state.tileSince=now();}
    if(state.observedId!==id){state.observedId=id;state.readyAt=now()+rand(CFG.reactionMinMs,CFG.reactionMaxMs);}
    if(now()<state.readyAt||now()-state.tileSince<CFG.stableMs){
      state.phase='READY';state.message=`${CFG.name} adjacent; position/reaction confirmation`;return;
    }
    if(!Array.isArray(e?.stepsToSend?.steps)||e.stepsToSend.steps.length!==0||
       e.hero?.rx!==p.x||e.hero?.ry!==p.y||e.hero?.autoPath?.count?.()!==0||
       e?.lock?.check?.()||e.hero?.d?.trade){
      state.phase='WAIT';state.message='Waiting for game/movement requests to settle';return;
    }
    if(typeof e.hero?.heroAtackRequest!=='function')return hold('Native attack unavailable');
    state.pending={schema:2,hero:state.hero,map:CFG.map,name:CFG.name,id,at:now(),
      attempts:1,lastRequestAt:now(),missingSince:0,
      announcement:false,identity:false,death:false};
    if(!savePending())return;
    state.lastAttemptedId=id;
    try{e.hero.heroAtackRequest(Number(id),true);state.attacks++;
      log('ATTACK_REQUESTED',{id});state.phase='VERIFY';state.message=`Attack requested; watching ${CFG.name} appearance`;}
    catch(error){hold('Attack call threw; keep checkpoint for review: '+String(error?.message??error));}
  }
  // Handoff isolation: the hunter remains logically ON but MUST NOT issue fresh
  // attacks, travel, AFK movement or auto-start while a native relog is pending.
  // Apply the same guard during bounded late-arrival reconciliation after timeout.
  // Do not suppress manual takeover, death observation or verification detection.
  function schedHandoffPending(){
    if(sched?.switching && sched.enabled && !sched.manualStop)return true;
    if(sched?.failedSwitch && sched.manualStop && sched.stopCause==='switch-timeout'){
      const age=Date.now()-Number(sched.failedSwitch.at);
      return Number.isFinite(age)&&age>=0&&age<=SCHED_LATE_ARRIVAL_MS;
    }
    return false;
  }
  // A pending native relog freezes the hunting tick, including the usual
  // resumeVerificationTick(). Without this reconciliation, a verification
  // opened AFTER dispatch can hold verificationResumeArmed forever and block
  // the guarded retry even after the puzzle has disappeared.
  //
  // This routine only DISARMS a verified-closed puzzle; it NEVER restarts the
  // hunter, sends movement/attack requests, solves a puzzle, or initiates relog.
  // Native retry safety (including AFK/stasis) remains authoritative.
  function schedHandoffVerificationTick(){
    if(!state.verificationResumeArmed||state.running||!schedHandoffPending())return false;
    const e=E(),h=e?.hero;
    try{
      // Do not release verification on an unknown/different character or map.
      if(!sameIdentity()||!checkHeroName()||
         (planningMode==='circuit'?(mapId()!==groupMap()||!circuit.active):mapId()!==CFG.map)){
        state.verificationClearSince=0;
        state.phase='VERIFICATION';state.message='Relog pending: waiting for original character/map verification';
        return false;
      }
      if(puzzleActive()){
        state.verificationClearSince=0;
        state.phase='VERIFICATION';state.message='Relog pending: finish Zagadka manually';
        return false;
      }
      if(!state.verificationClearSince){
        state.verificationClearSince=now();
        state.phase='RESUME_CHECK';state.message='Relog pending: verifying Zagadka has closed';
        return false;
      }
      if(now()-state.verificationClearSince<CFG.verificationClearStableMs)return false;
      // Only finish the verification pause with confirmed native readiness.
      // Pending combat, any unverified attack checkpoint, native path, or
      // unexpected controller blocks release. AFK remains an INDEPENDENT
      // blocker handled by schedSafe(), not an excuse to move while relogging.
      if(e?.allInit!==true||e?.tickSuccess!==true||e?.dead===true||
         Number(h?.d?.warrior_stats?.hp??h?.d?.hp)===0||
         e?.logOff||e?.lock?.check?.()||h?.d?.trade||
         activeBattle().active||otherBotActive()||
         state.pending||state.checkpointUnreadable||state.movement||
         (circuit.active&&circuit.road)||
         manualInputUntil>now()||e?.inputParser?.getMoveDirection?.()||
         h?.getRefFollowObj?.()||
         !Array.isArray(e?.stepsToSend?.steps)||e.stepsToSend.steps.length!==0||
         h?.autoPath?.count?.()!==0||
         h?.rx!==Number(h?.d?.x)||h?.ry!==Number(h?.d?.y)){
        state.phase='RESUME_CHECK';
        state.message='Relog pending: Zagadka closed; waiting for native safety';
        return false;
      }
      // Re-evaluate the puzzle after all readiness checks, in case its UI
      // appeared again while the game was settling.
      if(puzzleActive()){
        state.verificationClearSince=0;
        state.phase='VERIFICATION';state.message='Relog pending: Zagadka reopened';
        return false;
      }
      state.verificationResumeArmed=false;
      state.verificationClearSince=0;
      state.verificationRelogClears++;
      state.running=false; // Critical: do not resume hunting during a relog.
      state.phase='RELOG_PENDING';
      state.message='Zagadka closed safely; relog pending, hunting remains suspended';
      log('VERIFICATION_RELOG_CLEARED',{pendingAttack:!!state.pending,afkVisible:afkNotification().visible});
      schedNote('verification-relog-cleared',{heroId:heroId(),toId:sched.switching?.toId||sched.failedSwitch?.toId||null});
      schedRecoverySave(); // Store the one-time handoff event for failure reports.
      return true;
    }catch(err){
      // Unknown safety data is not a license to release verification.
      state.phase='RESUME_CHECK';
      state.message='Relog pending: unable to verify safe closure';
      log('VERIFICATION_RELOG_CHECK_FAILED',{reason:String(err?.message||err)});
      return false;
    }
  }
  function tick(){
    if(!standaloneSchedulerSessionReady()){
      if(pvpUi&&!pvpUi.box.hidden){
        if(now()>=pvpNextScan){pvpNextScan=now()+PVP_SCAN_MS;refreshPvpSettings();}
        renderPvpGui();
      }
      return;
    }
    if(destroyed)return;
    if(e2Active()){
      // Recoverable pause ("Another ABBY bot..."): tryAutoStart resumes E1 by itself after E2 hands over.
      if(state.running||state.verificationResumeArmed){try{standalonePvp.interrupt('E2_ACTIVE');}catch{}hold('Another ABBY bot (E2 Grupa) is running; E1 resumes by itself afterwards');}
      return render();
    }
    // Capture a confirmed death before a fast respawn/map transition can hide it.
    // No switching occurs here; only the scheduler is allowed to hand off later.
    if(schedObserveDeath()){if(!standalonePvp.retainDefeatCleanup?.())standalonePvp.interrupt('DEATH_HOLD');return render();}
    if(manualPriorityTick())return;
    if(schedHandoffPending()){
      if(state.running&&puzzleActive()){
        suspendForVerification();return render();
      }
      // Reconcile the verification pause even while the hunter is isolated.
      // The normal resumeVerificationTick() would restart hunting, so it must
      // NOT run in this path. A visible Zagadka remains blocking.
      if(state.verificationResumeArmed){schedHandoffVerificationTick();return render();}
      if(state.running){
        state.phase='RELOG_PENDING';
        state.message=sched.switching?
          'Native character switch pending; new hunting actions suspended':
          'Relog timed out; awaiting bounded late arrival without new hunting actions';
      }
      return render();
    }
    automaticPvpTick();
    const pvpStep=standalonePvp.step();
    if(pvpStep.blocksHunting){
      const notice={WAIT_OWNED_NATIVE_READINESS:'Owned PvP battle: waiting for native readiness',
        WAIT_OWNED_AFK:'Owned PvP battle: inactivity overlay visible; waiting safely',
        REVIEW_MISSING_OWNED_FINISH:'Owned PvP finish unverified. Check native battle and Copy debug; keep Stop until reviewed.',
        REVIEW_AUTO_NOT_SENT:'Owned PvP Auto Fight was not sent while unready. Finish the native battle manually.',
        REVIEW_AUTO_ACK_PENDING:'Owned PvP Auto Fight acknowledgment unverified. Check native battle and Copy debug.',
        REVIEW_RECOVERY_CHECKPOINT_WRITE:'Owned PvP recovery record could not be saved. Keep this page open and Copy debug.'}[pvpStep.status];
      state.phase='PVP_'+pvpStep.status;state.message=notice||'PvP: '+(pvpStep.reason||pvpStep.status);
      if(notice)pvpMessage=notice;
      return render();
    }
    tryAutoStart();
    if(manualPriorityTick())return;
    if(planningMode==='circuit'){try{return circuitTick();}catch(error){return circuitHold('Circuit error: '+String(error?.message||error));}}
    return singleTick();
  }
  // ---- automatic camp (v.45): every E1 gets two fixed tiles beside its spawn, picked once from the
  // map and remembered per character. After Start / Back to E1 the hero walks there by itself and
  // AFK moves between the two tiles are always on. Set Home / Set Away / AFK toggle are not needed.
  const campBad=new Set(),campWalk={goal:null,road:null,startedAt:0,lastAt:0,lastPos:null,tries:0};
  const onCamp=()=>cardinal(state.home,state.away)&&(same(pos(),state.home)||same(pos(),state.away));
  function ensureCamp(){
    if(planningMode!=='single'||mapId()!==CFG.map||!sameIdentity())return false;
    if(validateCamp()){state.afkMovement=true;return true;}
    const s=CFG.spawn,order=[[0,-1],[1,0],[0,1],[-1,0],[-1,-1],[1,-1],[1,1],[-1,1]];
    const tiles=order.map(([dx,dy])=>({x:s.x+dx,y:s.y+dy})).filter(t=>safeTile(t)&&!campBad.has(t.x+','+t.y));
    for(const h of tiles)for(const a of tiles)if(cardinal(h,a)){
      state.home=h;state.away=a;state.afkMovement=true;
      if(persistCamp())log('CAMP_AUTO',{name:CFG.name,home:h,away:a});
      return true;
    }
    return false;
  }
  function campWalkIdle(){
    const e=E(),h=e?.hero,p=pos();
    return e?.allInit===true&&e?.dead!==true&&!puzzleActive()&&!e?.lock?.check?.()&&!h?.d?.trade&&!activeBattle().active&&
      !otherBotActive()&&Array.isArray(e?.stepsToSend?.steps)&&e.stepsToSend.steps.length===0&&
      h?.rx===p.x&&h?.ry===p.y&&h?.autoPath?.count?.()===0&&typeof h?.autoGoTo==='function'&&manualInputUntil<=now();
  }
  function campWalkDrop(){campWalk.goal=null;campWalk.road=null;campWalk.tries=0;}
  // Returns true while it owns this tick (caller renders and returns); false once the hero stands on a camp tile.
  function campWalkTick(){
    const e=E(),h=e?.hero,p=pos();
    if(!ensureCamp()){
      if(campBad.size>=6){campWalkDrop();return hold('No reachable camp tile beside '+CFG.name+'; inspect the map');}
      state.phase='WAIT';state.message='Waiting for map data to pick the camp tiles';return true;
    }
    if(same(p,state.home)||same(p,state.away)){
      if(campWalk.goal){log('CAMP_REACHED',{at:p,tries:campWalk.tries});persistCamp();}
      campWalkDrop();return false;
    }
    if(campWalk.goal&&campWalk.road){
      if(h?.autoPath!==campWalk.road){campWalkDrop();return hold('Walk to camp interrupted (manual movement?); press Start again');}
      if(!same(p,campWalk.lastPos)){campWalk.lastPos={...p};campWalk.lastAt=now();}
      if(now()-campWalk.lastAt>10000||now()-campWalk.startedAt>60000){
        if(++campWalk.tries>4){campWalkDrop();return hold('Could not reach the camp tile; inspect position');}
        try{campWalk.road.clear?.();}catch{}
        campWalk.road=null;campWalk.goal=null;
        log('CAMP_WALK_RETRY',{at:p,tries:campWalk.tries});
      }else{state.phase='CAMP_WALK';state.message=`Walking to camp ${campWalk.goal.x},${campWalk.goal.y}`;return true;}
    }
    if(!campWalkIdle()){state.phase='WAIT';state.message='Waiting for the character to settle before walking to camp';return true;}
    const goal=[state.home,state.away].sort((a,b)=>(Math.abs(a.x-p.x)+Math.abs(a.y-p.y))-(Math.abs(b.x-p.x)+Math.abs(b.y-p.y)))[0];
    try{
      const prev=h.autoPath;h.autoGoTo(goal,false);const path=h.autoPath;
      if(!path||typeof path.count!=='function'||path.count()<=0||(path===prev&&prev.count?.()===0)){
        campBad.add(goal.x+','+goal.y);state.home=null;state.away=null;state.afkMovement=false;
        log('CAMP_UNREACHABLE',{goal,from:p});state.phase='WAIT';state.message='Camp tile unreachable; picking another';return true;
      }
      const tries=campWalk.tries;
      campWalk.goal=goal;campWalk.road=path;campWalk.startedAt=campWalk.lastAt=now();campWalk.lastPos={...p};campWalk.tries=tries;
      log('CAMP_WALK',{from:p,goal});
    }catch(error){return hold('Native path call failed: '+String(error?.message??error));}
    state.phase='CAMP_WALK';state.message=`Walking to camp ${goal.x},${goal.y}`;return true;
  }
  function singleTick(){
    try{
      if(destroyed||!E()?.hero?.d||!E()?.map?.d)return;
      if(!state.hero)loadIdentity();
      if(!sameIdentity()||mapId()!==CFG.map){
        if(state.running||state.verificationResumeArmed)
          hold('Map or character changed; no autonomous travel');
        if(!sameIdentity())loadIdentity();return render();
      }
      const warn=afkNotification();
      state.afkWarning=warn.visible;state.afkSeconds=warn.seconds;
      if(state.running&&puzzleActive()){suspendForVerification();return render();}
      if(state.verificationResumeArmed){resumeVerificationTick();return render();}
      if(!state.running)return render();
      if(E()?.allInit!==true){state.phase='WAIT';state.message='Waiting for game readiness';return render();}
      if(!checkHeroName()||E()?.dead===true||Number(E()?.hero?.d?.warrior_stats?.hp??E()?.hero?.d?.hp)===0)
        return hold('Character changed / dead; manual recovery');
      if(bagFree()===0)return hold('Inventory full');
      if(otherBotActive())return hold('Another ABBY bot started; stop it');
      if(state.movement){trackMovement(warn);if(!state.running)return render();}
      const b=activeBattle();
      if(b.active){
        state.phase='BATTLE';state.message='Native battle visible';
        if(state.pending)pendingTick();
        if(!b.ended&&!state.autoFightCalled&&!E()?.battle?.getAutoFightWasCallInBattle?.()&&
                 typeof E()?.battle?.autoFight==='function'){
          state.autoFightCalled=true;state.autoFights++;E().battle.autoFight();
        }
        return render();
      }
      state.autoFightCalled=false;state.exitCalled=false;
      if(state.pending){pendingTick();return render();}
      const n=findTarget();
      if(n){state.absentSince=0;if(!state.movement)attackTick(n);}
      else{
        if(!state.absentSince)state.absentSince=now();
        if(now()-state.absentSince>1200){state.lastAttemptedId=null;state.observedId=null;state.readyAt=0;}
      }
      if(!state.running)return render();
      if(state.movement){state.phase='AFK_MOVING';state.message='Waiting for movement and AFK-warning verification';return render();}
      if(state.pending)return render();
      if(n&&adjacent(n))return render();
      if(planningMode==='single'&&!state.movement&&(!onCamp()||campWalk.goal)&&(campWalkTick()||!state.running))return render();
      if(warn.visible){
        if(state.afkMovement && warn.seconds!==null && warn.seconds<CFG.afkMinimumSeconds){
          return hold('AFK warning nearly expired; no further movement attempts');
        }
        if(!state.afkAlertLogged){log('AFK_WARNING',{seconds:warn.seconds});state.afkAlertLogged=true;}
        if(!state.afkMovement){state.phase='AFK_WARNING';state.message='Warning visible; picking the camp tiles';return render();}
        if(afkMovementReady())issueAfkStep(warn);
        else{state.phase='AFK_BLOCKED';state.message='AFK warning visible, but safe movement not ready';}
        return render();
      }
      state.afkAlertLogged=false;
      state.phase='WAIT';state.message=n?`${CFG.name} detected but not adjacent; walking to camp`:'Waiting at camp; no periodic movement';
      render();
    }catch(error){hold('Hunter error: '+String(error?.message??error));}
  }
  function selectProfile(id){
    restoreCharacterPreference();
    if(state.running||state.verificationResumeArmed||state.pending||state.movement||activeBattle().active){
      state.message='Stop and resolve any pending attack/battle before switching E1 profiles';
      render();refreshProfileSelect();return false;
    }
    const selected=profiles.find(p=>profileId(p)===id);
    if(!selected){state.message='Unknown profile';render();refreshProfileSelect();return false;}
    try{localStorage.setItem(SELECTED_KEY,id);}
    catch{state.message='Cannot persist profile selection';render();refreshProfileSelect();return false;}
    activePresetId=null;planningMode='single';circuit.active=false;circuit.boundHeroName=null;
    profile=selected;
    CFG=Object.freeze({...BASE,...profile,spawn:Object.freeze({...profile.spawn})});
    state.hero='';state.map=null;
    loadIdentity();
    // Counters are for the SELECTED target, not the previous profile.
    for(const k of ['attacks','confirmedFights','targetDeathsInOwnFight','autoFights',
      'movements','afkRecoveries','afkFailures','lotteryNotices',
      'completedAppearances','retryRequests','verificationPauses','verificationResumes'])state[k]=0;
    state.lastCycleReason='none';state.cooldownUntil=0;
    events.length=0;
    state.phase='OFF';state.message=`Selected ${CFG.name} on map ${CFG.map}; press Start; the camp tiles are chosen automatically`;
    selectionKnown=true;saveCharacterPreference(runIntent);
    log('PROFILE_SELECTED',{profile:id,map:CFG.map,name:CFG.name});
    render();refreshProfileSelect();return true;
  }
  function addProfile(){
    if(state.running||state.verificationResumeArmed||state.pending||state.movement||activeBattle().active){
      state.message='Stop and resolve any pending attack/battle before adding a profile';render();return;
    }
    // Prompts gather data; no world/map actions or inferred spawn coordinates.
    const name=PAGE.prompt?.('Exact E1 name (as shown in game)');if(name===null||name===undefined)return;
    const level=PAGE.prompt?.('E1 level (number)');if(level===null||level===undefined)return;
    const x=PAGE.prompt?.('Fixed spawn X');if(x===null||x===undefined)return;
    const y=PAGE.prompt?.('Fixed spawn Y');if(y===null||y===undefined)return;
    const map=mapId();
    const mapName=String(E()?.map?.d?.name??E()?.map?.getName?.()??`Map ${map}`).trim();
    const heroName=String(E()?.hero?.d?.nick??'').trim();
    const numeric=v=>/^\d+$/.test(String(v).trim())?Number(v):NaN;
    let fresh;
    try{fresh=cleanProfile({map,mapName,name:String(name),level:numeric(level),
        spawn:{x:numeric(x),y:numeric(y)},heroName});}
    catch{state.message='Invalid profile details. Stand on the E1 map with your expected hero';render();return;}
    const id=profileId(fresh);
    if(profiles.some(p=>profileId(p)===id)){
      state.message='This exact profile already exists';render();return;
    }
    // 30 custom profiles on top of any number of read-only built-in E1 locations.
    if(profiles.length-DEFAULT_PROFILES.length>=30){state.message='Custom profile limit reached (30)';render();return;}
    try{localStorage.setItem(REGISTRY_KEY,JSON.stringify([...profiles,fresh]));}
    catch{state.message='Could not save the new profile';render();return;}
    profiles.push(fresh);refreshProfileSelect();
    selectProfile(id);
    state.message=`Added ${fresh.name}. Verify its spawn, E1 type and camp tiles before starting`;
    log('PROFILE_ADDED',{id,map:fresh.map,name:fresh.name});render();
  }
  function refreshProfileSelect(){
    if(!profileSelect)return;
    profileSelect.replaceChildren();
    for(const p of profiles){
      // Osada's individual E1 profiles are internal circuit stops, not user choices.
      if((p.map===1285||p.map===1267)&&OSADA_NAMES.includes(p.name))continue;
      const o=document.createElement('option');o.value=profileId(p);
      o.textContent=`${p.name} Lv${p.level} • map ${p.map} • ${p.spawn.x},${p.spawn.y}`;
      profileSelect.append(o);
    }
    for(const id of [OSADA_GROUP_ID,PAGORKI_GROUP_ID]){
      const group=document.createElement('option');group.value=id;
      group.textContent=groupName(id)+' — Zulu + Mula + Nuna (3 E1)';
      profileSelect.append(group);
    }
    profileSelect.value=!selectionKnown?'':planningMode==='circuit'&&builtInGroup(activePresetId)?
      activePresetId:profileId(CFG);
    profileSelect.disabled=state.running||state.verificationResumeArmed||!!state.pending;
  }
  function refreshPresets(){
    if(presetSelect){
      presetSelect.replaceChildren();
      const empty=document.createElement('option');empty.value='';empty.textContent='Choose saved hunting preset';presetSelect.append(empty);
      for(const p of presets){
        const o=document.createElement('option');o.value=p.id;
        o.textContent=`${p.mode==='single'?'SINGLE':'CIRCUIT'}: ${p.name} (${p.locations.length})`;
        presetSelect.append(o);
      }
      presetSelect.value=activePresetId||'';
      presetSelect.disabled=!canEditPlan();
    }
    if(routeStatus){
      const label=id=>{const p=profiles.find(v=>profileId(v)===id);
        return p?`${p.name} · map ${p.map} · (${p.spawn.x},${p.spawn.y})`:String(id);};
      routeStatus.textContent='Draft route (ordered, no movement):\n'+
        (draftStops.length?draftStops.map((id,i)=>`${i+1}. ${label(id)}`).join('\n'):'No stops added');
    }
  }
  function selectBuiltInGroup(id){
    restoreCharacterPreference();
    if(!canEditPlan()){
      state.message='Stop and finish the current attack/movement before switching modes';
      render();refreshProfileSelect();return false;
    }
    if(!builtInGroupPreset(id)){
      state.message='Group profiles unavailable';render();return false;
    }
    try{localStorage.setItem(SELECTED_KEY,id);}
    catch{state.message='Could not save the Osada selection';render();return false;}
    activePresetId=id;planningMode='circuit';circuit.active=false;
    circuit.boundHeroName=null;circuit.stage='OFF';circuit.road=null;circuit.goal=null;circuit.afkMove=null;
    // The single-E1 Home/Away mover stays separate; circuit mode has its own
    // warning-triggered one-tile camp recovery (no periodic movement).
    state.afkMovement=false;state.phase='OFF';state.running=false;
    state.message=groupName(id)+' selected: Zulu + Mula + Nuna. Travel to that map and press Start.';
    selectionKnown=true;saveCharacterPreference(runIntent);
    log('GROUP_SELECTED',{map:groupMap(id),targets:[...OSADA_NAMES]});
    refreshProfileSelect();render();return true;
  }
  function selectOsadaThree(){return selectBuiltInGroup(OSADA_GROUP_ID);}
  function selectPagorkiThree(){return selectBuiltInGroup(PAGORKI_GROUP_ID);}
  function saveSingleFromUI(){
    if(!canEditPlan())return;
    const name=PAGE.prompt?.('Name for SINGLE-location preset');
    if(name!==null&&name!==undefined&&saveSinglePreset(name))refreshPresets();
  }
  function saveCircuitFromUI(){
    if(!canEditPlan())return;
    if(draftStops.length<2){state.message='Add at least two explicit locations to the draft';render();return;}
    const name=PAGE.prompt?.('Name for CIRCUIT preset (supervised Osada map only)');
    if(name!==null&&name!==undefined&&saveCircuitPreset(name))refreshPresets();
  }
  function debug(){return {scriptVersion:'0.3.17.106',version:'0.3.16.21-manual-pvp-recovery-candidate',pvp:{...standalonePvpReview(),lifecycleTrace:standalonePvp.lifecycleTrace?.()??null},
    battleCleanup:lastFinishedBattleCleanup,autoPvpReview:autoPvpInfo,stalePvpManualReview:{armed:!!stalePvpReviewArm,orphaned:orphanedPvpRecovery(preferenceScope())},
    lastStop:lastStopRecord||{kind:'UNKNOWN_NO_RECORDED_STOP',reason:'No stop report was captured'},autonomy:{selectionKnown,policy:accountRunPolicy().known?(accountRunPolicy().stopped?'MANUAL_STOP':'ON'):'UNKNOWN',waitReason:autonomyWaitReason},
    recovery:recoveryInfo(),manualPriority:{inputGuardUntil:manualInputUntil,manualTakeovers:state.manualTakeovers},notifications:{status:notificationsStatus,shared:PAGE.ABBY_DISCORD?.status?.()||null},planning:snapshot(planning()),profile:snapshot(profile),
    profileCount:profiles.length,map:state.map,hero:state.hero,
    position:pos(),returnModule:(typeof rt!=='undefined'?{phase:rt.phase,kind:rt.kind,stage:rt.stage,target:rt.target,msg:rt.msg,gateTried:[...(rt.gateTried||[])],dialogueOpen:(()=>{try{return rtDialogueOpen()}catch{return null}})()}:null),targetVisible:!!findTarget(),mailAuto:(typeof maStatus==='function'?maStatus():null),alerts:(typeof alStatus==='function'?alStatus():null),potions:{on:rtCfg.potOn,stacks:rtCfg.potStacks,last:(typeof rtPotLast==='string'?rtPotLast:'')},circuitInspector:inspectCircuit(),afk:afkNotification(),
    state:snapshot(state),circuit:snapshot({...circuit,road:circuit.road?'owned':'none',groupAfkReady:planningMode==='circuit'&&circuit.active&&state.running}),events:snapshot(events),persistedEvents:evtRead(),deathPolicy:(()=>{try{const r=dpLoad();return {mode:rtCfg.deathPolicy,pauseUntil:r.pauseUntil?new Date(r.pauseUntil).toISOString():null,lastKillAt:r.lastKillAt?new Date(r.lastKillAt).toISOString():null,deaths:r.deaths,pending:r.pending,main:r.main,afterDeath:rtCfg.afterDeath};}catch(e){return {error:String(e?.message??e)};}})()};}
  function attentionSnapshot(){
    const e=E(),h=e?.hero?.d;if(!h?.id||String(h.id)!==state.hero)return null;
    return {schema:1,script:'ABBY_E1_UNIVERSAL_V0311',hero:String(h.id),name:String(h.nick||h.id),
      activity:planningMode==='circuit'?groupName()+' — 3 E1':CFG.name,
      map:mapId(),position:pos(),running:state.running,manualStop:manualStopped||explicitCharacterStop||accountRunPolicy().stopped===true,
      phase:state.phase,message:state.message,error:state.phase==='PAUSED'?state.message:'',
      held:state.phase==='PAUSED',ready:e?.allInit===true&&e?.tickSuccess===true,
      locked:!!e?.lock?.check?.(),battle:activeBattle().active,
      movementHealth:circuit.active&&circuit.stage==='TRAVEL'?{active:true,lastProgress:circuit.lastAt}: {active:false},
      connection:{nativeWaiting:e?.tickSuccess===false},
      recovery:{retries:circuit.routeRetries,reloaded:!!recoveryToken}};
  }
  function render(){
    renderPvpGui();
    if(!status||uiCollapsed)return;
    const tile=p=>p?`${p.x},${p.y}`:'not set';
    const osada=planningMode==='circuit'&&builtInGroup(activePresetId);
    // Compact status (v.54): the full counters stay in Copy debug.
    const extra=[];
    if(state.afkWarning)extra.push('AFK warning '+(state.afkSeconds??'?')+'s');
    if(state.pending)extra.push('pending attack '+state.pending.attempts+'/2');
    if(state.verificationResumeArmed)extra.push('verification: auto-resume armed');
    if(!(runIntent&&!manualStopped))extra.push('auto-start OFF');
    const message=`${state.phase} — ${state.message}\n`+
      (osada?`${groupName()} — 3 E1`+(circuit.stopId?` · now ${CFG.name}`:''):`${CFG.name} (${CFG.level}) · map ${mapId()}`)+
      ` · kills ${state.completedAppearances} · bag ${bagFree()??'?'}`+
      (extra.length?'\n'+extra.join(' · '):'');
    if(lastText!==message){status.textContent=message;lastText=message;}
    if(root)root.hidden=!E()?.hero?.d;
    if(afkButton){afkButton.textContent=state.afkMovement?'Disable AFK moves':'Enable AFK moves';afkButton.style.display=osada?'none':'';}
    if(homeButton)homeButton.style.display=osada?'none':'';
    if(awayButton)awayButton.style.display=osada?'none':'';
    if(reviewButton){
      reviewButton.textContent=reviewArmed?'Confirm reset':'Reset checkpoint';
      // Recovery tool: only visible while there is a stored attack record to clear.
      reviewButton.style.display=(state.checkpointUnreadable||(state.pending&&!state.running)||reviewArmed)?'':'none';
    }
    if(pvpReviewButton){
      // Recovery tool: only visible while a stale PvP hold actually exists.
      let stale=false;try{stale=!!orphanedPvpRecovery(preferenceScope())||!!stalePvpReviewArm;}catch{}
      pvpReviewButton.style.display=stale?'':'none';
    }
    if(profileSelect)profileSelect.disabled=state.running||state.verificationResumeArmed||!!state.pending;
    if(presetSelect)presetSelect.disabled=!canEditPlan();
    if(routeStatus){
      const labels=draftStops.map((id,i)=>{const p=profiles.find(v=>profileId(v)===id);return `${i+1}. ${p?.name||'?'} · map ${p?.map||'?'} · ${p?.spawn?.x},${p?.spawn?.y}`;});
      const inspection=planningMode==='circuit'?inspectCircuit():null;
      const details=inspection?.enabled?'\n\nCIRCUIT STATUS / PREVIEW:\n'+
        (inspection.warning?'HOLD: '+inspection.warning+'\n':'')+
        (inspection.stops||[]).map(r=>`${r.name} ${r.spawn.x},${r.spawn.y} / lvl ${r.configuredLevel} | live: ${r.liveLevels.length?r.liveLevels.join(','):'not seen'} | timer: ${r.timerSeconds===null?'unknown':r.timerSeconds+'s'}`).join('\n')+
        `\nSuggested next: ${inspection.next?.name||'none'} (${inspection.next?.reason||'blocked'})`:'';
      routeStatus.textContent='Draft route (saved explicit stops):\n'+(labels.join('\n')||'No stops added')+
        (planningMode==='circuit'?`\nCircuit: ${circuit.active?'RUNNING':'OFF'} · ${circuit.stage} · legs ${circuit.legs} · arrivals ${circuit.arrivals}\nGoal: ${circuit.goal?circuit.goal.x+','+circuit.goal.y:'none'}`:'')+details;
    }
  }
  function destroy(){standalonePvp.stop();destroyed=true;clearInterval(timer);clearInterval(renderTimer);
    uiToggle?.remove();
    document.removeEventListener?.('pointerdown',manualInputListener,true);
    document.removeEventListener?.('keydown',manualInputListener,true);
    observer?.disconnect();root?.remove();
    if(PAGE.ABBY_E1_UNIVERSAL_V03141?.destroy===destroy)delete PAGE.ABBY_E1_UNIVERSAL_V03141;
    if(PAGE.ABBY_E1_UNIVERSAL_V0314?.destroy===destroy)delete PAGE.ABBY_E1_UNIVERSAL_V0314;
    if(PAGE.ABBY_E1_UNIVERSAL_V0311?.destroy===destroy)delete PAGE.ABBY_E1_UNIVERSAL_V0311;
    if(PAGE.ABBY_E1_UNIVERSAL_V0313?.destroy===destroy)delete PAGE.ABBY_E1_UNIVERSAL_V0313;
  }
  root=document.createElement('section');root.id='abby-e1-universal-v03141';
  function abbyUi(tag,classes='',label=''){
    const el=document.createElement(tag);if(classes)el.className=classes;if(label)el.textContent=label;return el;
  }
  const panelStyle=abbyUi('style');panelStyle.textContent="#abby-e1-universal-v03141 {\n  color-scheme: dark;\n  position: fixed;\n  top: clamp(44px, 10vh, 80px);\n  left: 12px;\n  width: min(512px, calc(100vw - 24px));\n  max-height: calc(100vh - clamp(44px, 10vh, 80px) - 12px);\n  overflow: auto;\n  overscroll-behavior: contain;\n  scrollbar-color: #474747 #080808;\n  box-sizing: border-box;\n  padding: 10px;\n  background: #050505;\n  color: #ededed;\n  border: 1px solid #292929;\n  border-radius: 17px;\n  z-index: 1000000;\n  font: 14px/1.45 Arial, sans-serif;\n  text-align: left;\n}\n#abby-e1-universal-v03141 *, #abby-e1-universal-v03141 *::before,\n#abby-e1-universal-v03141 *::after { box-sizing: border-box; }\n#abby-e1-universal-v03141 [hidden] { display: none !important; }\n#abby-e1-universal-v03141 button, #abby-e1-universal-v03141 input,\n#abby-e1-universal-v03141 select, #abby-e1-ui-toggle {\n  appearance: none;\n  background: #222;\n  border: 1px solid #303030;\n  border-radius: 9px;\n  color: #ededed;\n  padding: 5px 9px;\n  font: inherit;\n  min-width: 0;\n}\n#abby-e1-universal-v03141 button, #abby-e1-ui-toggle { cursor: pointer; }\n#abby-e1-universal-v03141 button:hover:not(:disabled), #abby-e1-ui-toggle:hover { background: #303030; }\n#abby-e1-universal-v03141 button:disabled { opacity: .52; cursor: not-allowed; }\n#abby-e1-universal-v03141 :focus-visible, #abby-e1-ui-toggle:focus-visible {\n  outline: 2px solid #bfbfbf;\n  outline-offset: 2px;\n}\n#abby-e1-ui-toggle {\n  position: fixed;\n  left: 12px;\n  top: max(6px, calc(clamp(44px, 10vh, 80px) - 35px));\n  z-index: 1000002;\n  font: 600 14px/1 Arial, sans-serif;\n}\n#abby-e1-universal-v03141 .abby-header, #abby-e1-universal-v03141 .abby-line {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 7px;\n}\n#abby-e1-universal-v03141 .abby-title, #abby-e1-universal-v03141 h3 {\n  color: inherit;\n  font: 700 15px/1.3 Arial, sans-serif;\n  margin: 0;\n  padding: 0;\n}\n#abby-e1-universal-v03141 .abby-title, #abby-e1-universal-v03141 .abby-consent-title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n#abby-e1-universal-v03141 .abby-icon { width: 16px; height: 16px; flex: none; }\n#abby-e1-universal-v03141 .abby-actions { display: flex; flex-wrap: wrap; gap: 5px; }\n#abby-e1-universal-v03141 .abby-header .abby-actions { justify-content: flex-end; }\n#abby-e1-universal-v03141 .abby-header button { padding: 4px 8px; font-size: 12px; }\n#abby-e1-universal-v03141 .abby-stop { color: #ffd0d0; background: #32191b; }\n#abby-e1-universal-v03141 .abby-tabs { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 4px; margin: 8px 0 10px; }\n#abby-e1-universal-v03141 .abby-tabs button { min-height: 34px; background: transparent; border-color: transparent; }\n#abby-e1-universal-v03141 .abby-tabs button[aria-pressed=\"true\"] { background: #222; border-color: #4b4b4b; font-weight: 700; }\n#abby-e1-universal-v03141 .abby-section { margin-top: 13px; padding-top: 13px; border-top: 1px solid #181818; }\n#abby-e1-universal-v03141 .abby-muted { color: #c7c7c7; font-size: 13px; margin: 6px 0 0; overflow-wrap: anywhere; }\n#abby-e1-universal-v03141 .abby-switch {\n  padding: 2px 8px; border-radius: 999px; font-size: 13px; font-weight: 700; min-width: 40px;\n}\n#abby-e1-universal-v03141 .abby-switch[aria-checked=\"true\"] {\n  color: #38df88; background: #092416; border-color: #123421;\n}\n#abby-e1-universal-v03141 .abby-switch[aria-checked=\"false\"] { color: #ddd; background: #242424; }\n#abby-e1-universal-v03141 .abby-players { margin: 8px 0 6px; max-height: 165px; overflow: auto; }\n#abby-e1-universal-v03141 .abby-player { min-height: 32px; padding-left: 8px; }\n#abby-e1-universal-v03141 .abby-player span { overflow-wrap: anywhere; min-width: 0; }\n#abby-e1-universal-v03141 .abby-remove { display: grid; place-items: center; width: 32px; height: 32px; flex: none; font-size: 0; padding: 0; border-color: transparent; background: transparent; }\n#abby-e1-universal-v03141 .abby-entry { display: flex; gap: 8px; }\n#abby-e1-universal-v03141 .abby-entry input { flex: 1; width: 0; background: #0a0a0a; border-color: #242424; min-height: 34px; }\n#abby-e1-universal-v03141 .abby-entry input::placeholder { color: #aaa; opacity: 1; }\n#abby-e1-universal-v03141 .abby-entry button { padding-inline: 12px; flex: none; }\n#abby-e1-universal-v03141 .abby-consent-actions { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }\n#abby-e1-universal-v03141 .abby-consent-actions button { text-align: left; font-size: 12px; overflow-wrap: anywhere; }\n#abby-e1-universal-v03141 .abby-status-row { margin-top: 10px; align-items: flex-start; }\n#abby-e1-universal-v03141 .abby-status {\n  color: #ededed; background: #202020; border-radius: 12px; padding: 2px 8px;\n  max-width: 85%; overflow-wrap: anywhere; font-size: 12px; text-align: right;\n}\n#abby-e1-universal-v03141 .abby-status[data-mode=\"STOPPED\"] { color: #ffd0d0; }\n#abby-e1-universal-v03141 .abby-note { margin-top: 8px; }\n#abby-e1-universal-v03141 select { display: block; width: 100%; padding-right: 26px; }\n#abby-e1-universal-v03141 .abby-selector { position: relative; }\n#abby-e1-universal-v03141 .abby-selector::after { content: '⌄'; pointer-events: none; position: absolute; right: 10px; top: 5px; }\n#abby-e1-universal-v03141 pre, #abby-e1-universal-v03141 .abby-hunter-status { white-space: pre-wrap; overflow-wrap: anywhere; margin: 10px 0; color: #d6d6d6; font: inherit; }\n#abby-e1-universal-v03141 .abby-shield, #abby-e1-universal-v03141 .abby-remove::before {\n  background: currentColor;\n  mask-repeat: no-repeat;\n  mask-position: center;\n  mask-size: contain;\n}\n#abby-e1-universal-v03141 .abby-shield {\n  mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z' fill='none' stroke='black' stroke-width='2' stroke-linejoin='round'/%3E%3C/svg%3E\");\n}\n#abby-e1-universal-v03141 .abby-remove::before {\n  content: '';\n  width: 15px; height: 15px;\n  mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\");\n}\n@media (max-width: 420px) {\n  #abby-e1-universal-v03141 .abby-header { flex-wrap: wrap; gap: 5px; }\n  #abby-e1-universal-v03141 .abby-header .abby-actions { justify-content: flex-start; }\n}\n\n#abby-e1-universal-v03141 { scroll-padding-top: 118px; }\n#abby-e1-universal-v03141 .abby-chrome { position: sticky; top: -10px; z-index: 1; background: #050505; padding-bottom: 1px; }\n#abby-e1-universal-v03141 .abby-tabs { margin-bottom: 9px; }\n#abby-e1-universal-v03141 .abby-consent-once { min-width: 0; max-width: 100%; }\n#abby-e1-universal-v03141 .abby-consent-once > div { display: none; }\n";root.append(panelStyle);
  const heading=abbyUi('h2','abby-title');
  heading.append(abbyUi('span','abby-icon abby-shield'),abbyUi('span','','ABBY Universal'));
  heading.title='Standalone E1 · v0.3.16.21';
  profileSelect=abbyUi('select');profileSelect.setAttribute('aria-label','E1 profile');
  profileSelect.onchange=()=>builtInGroup(profileSelect.value)?
    selectBuiltInGroup(profileSelect.value):selectProfile(profileSelect.value);
  refreshProfileSelect();
  status=abbyUi('div','abby-hunter-status');
  const controls=abbyUi('div','abby-actions');
  const button=(text,fn)=>{const b=document.createElement('button');b.textContent=text;b.onclick=fn;controls.append(b);return b;};
  const manualStartButton=button('Start',event=>{if(!(typeof PAGE.Event==='function'&&event instanceof PAGE.Event&&event.isTrusted===true&&event.currentTarget===manualStartButton&&PAGE.navigator?.userActivation?.isActive===true))return {status:'TRUSTED_GUI_START_REQUIRED'};const binding=standaloneSessionKey();if(!binding)return hold('Account/character identity unavailable; Start held');if(!pvpRetireForE1Start())return hold('PvP cleanup or battle pending; Start held');if(E()?.allInit!==true||!writeAccountStop(false))return hold('Cannot save account Start; manual Stop remains held');restoreCharacterPreference(true);standaloneSessionIdentity=binding;standaloneSessionAuthorized=true;const res=start(false);
    // Start on the wrong map: begin the return trip; the armed hunter resumes by itself once the hero is on the E1 map.
    try{if(!res?.status&&planningMode==='single'&&selectionKnown&&E()?.allInit===true&&rt.phase!=='RUN'&&mapId()!==rtTargetMap()&&rtRoute(mapId(),rtTargetMap())){log('START_AUTO_RETURN',{from:mapId(),to:rtTargetMap()});rtReturnNow();}}catch{}
    return res;});button('Stop',()=>stop()).className='abby-stop';pvpReviewButton=button('Review PvP hold',reviewStalePvpHold);
  reviewButton=button('Reset checkpoint',reviewAttack);
  const copyDebugButton=button('Copy debug',()=>{
    const report=debug(),engine=E();
    report.pvp.nativePendingEvidence=ABBYE1NativePendingEvidence(engine);
    report.pvp.compatibility=ABBY_PVP_COMPAT.audit(PAGE);
    let settings=null;try{settings=readPvpSettings(pvpScopeNow());}catch{}
    report.pvp.checkEvidence=ABBYE1PvpCheckEvidence({engine,page:PAGE,names:settings?.names,
      settingsKnown:!!settings,selectionText:settings?.names.join('\n'),
      verifyMark:fn=>ABBY_PVP_COMPAT.matches('deleteMark',fn),time:now()});
    const data=JSON.stringify(report,null,2);
    PAGE.navigator?.clipboard?.writeText?.(data)?.catch?.(()=>console.log(data));});
  // One main mode selector. No route drafts, preset builder or duplicate Osada options.
  const header=abbyUi('header','abby-header'),tabs=abbyUi('nav','abby-tabs'),chrome=abbyUi('div','abby-chrome');
  tabs.setAttribute('aria-label','ABBY views');
  const e1Tab=abbyUi('button','','E1'),relogTab=abbyUi('button','','Relog'),pvpTab=abbyUi('button','','PvP');
  tabs.append(e1Tab,relogTab,pvpTab);
  const hunterPanel=abbyUi('section'),hunterControls=abbyUi('div','abby-actions'),selector=abbyUi('div','abby-selector');
  hunterPanel.id='abby-e1-hunter-panel';
  for(const control of Array.from(controls.children).slice(2))if(control!==copyDebugButton)hunterControls.append(control);
  controls.append(copyDebugButton);header.append(heading,controls);
  selector.append(profileSelect);hunterPanel.append(selector,status,hunterControls);
  chrome.append(header,tabs);root.append(chrome,hunterPanel);
  const pvpPanel=mountPvpGui(root);
  function selectAbbyTab(tab){
    hunterPanel.hidden=tab!==e1Tab;pvpPanel.hidden=tab!==pvpTab;
    if(schedPanel)schedPanel.hidden=tab!==relogTab;
    if(rtTabPanel)rtTabPanel.hidden=tab!==rtTabBtn;
    for(const button of [e1Tab,relogTab,pvpTab,rtTabBtn])if(button)button.setAttribute('aria-pressed',String(button===tab));
    if(tab===pvpTab){refreshPvpSettings();renderPvpGui();}
    if(tab===relogTab)schedRender();
  }
  for(const tab of [e1Tab,relogTab,pvpTab])tab.onclick=()=>selectAbbyTab(tab);
  (document.body||document.documentElement).append(root);
  uiToggle=document.createElement('button');
  uiToggle.id='abby-e1-ui-toggle';uiToggle.type='button';
  uiToggle.onclick=()=>setUiCollapsed(!uiCollapsed);
  (document.body||document.documentElement).append(uiToggle);
  setUiCollapsed(uiCollapsed);

  observer=new MutationObserver(observeMutations);
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,
    attributes:true,attributeFilter:['class']});
  PAGE.ABBY_E1_UNIVERSAL_V03141={version:'0.3.16.21-automatic-pvp-review',yieldsToE2:true,pvpReview:standalonePvpReview,reviewMode:()=>({pageAuthorized:standaloneSessionAuthorized,nativeSwitching:true,automaticF5:false,pvp:standalonePvpReview().livePvpEnabled}),getConfig:()=>snapshot(CFG),getProfiles:()=>snapshot(profiles),
    selectProfile,addProfile,getPresets:()=>snapshot([...presets,builtInGroupPreset(OSADA_GROUP_ID),builtInGroupPreset(PAGORKI_GROUP_ID)].filter(Boolean)),getPlanning:()=>snapshot(planning()),
    addDraftStop,removeDraftStop,clearDraft,saveSinglePreset,saveCircuitPreset,selectOsadaThree,selectPagorkiThree,activatePreset,deletePreset,inspectCircuit,start,stop,
    setHome,setAway,toggleAfk,reviewAttack,debug,notifications:{snapshot:attentionSnapshot},destroy};
  document.addEventListener?.('pointerdown',manualInputListener,true);
  document.addEventListener?.('keydown',manualInputListener,true);
  // Compatibility alias for the existing read-only Shared Discord 0.1.5 monitor.
  PAGE.ABBY_E1_UNIVERSAL_V0314=PAGE.ABBY_E1_UNIVERSAL_V03141;
  PAGE.ABBY_E1_UNIVERSAL_V0311=PAGE.ABBY_E1_UNIVERSAL_V03141;
  PAGE.ABBY_E1_UNIVERSAL_V0313=PAGE.ABBY_E1_UNIVERSAL_V03141;

  // === Universal cross-character E1 scheduler: opt-in, independent from native hunter Stop. ===
  // No synthetic logout or cookie manipulation. The game owns the actual relog.
  const SCHED_KEY=`ABBY_E1_UNIVERSAL_SCHED_V1:${location.hostname}`;
  // A delayed native relog is not proof of failure at 20s. Both deadlines are bounded.
  // If an apparent timeout is later confirmed, auto-recover only within 3 minutes.
  const SCHED_SWAP_MS=90000, SCHED_LATE_ARRIVAL_MS=180000, SCHED_COOLDOWN_MS=20000;
  // Exactly one retry, only after the native switch appears idle on the source.
  // A second request is NEVER sent during an active native transition or unsafe scene.
  const SCHED_RETRY_AFTER_MS=25000, SCHED_RETRY_IDLE_MS=8000, SCHED_MAX_ATTEMPTS=2;
  // tickSuccess can briefly go false between healthy ticks. Ignore only short
  // false samples while qualifying an otherwise idle source; never dispatch on false.
  const SCHED_RETRY_TICK_GAP_MS=5000;
  const schedDefault=()=>({schema:1,enabled:true,manualStop:false,targets:{},deathBlocked:{},commit:null,commitUntil:null,commitCount:null,
    switching:null,failedSwitch:null,stopCause:null,lastIncident:null,switchEvents:[],lastSwitch:0,lastReason:'Scheduler defaults ON; register targets to enable switching',lastBlocker:null,lastRetrySafetyEvidence:null,retryDiagnostics:[],error:'',cycles:0});
  let sched=schedDefault(), schedPanel=null, schedText=null, schedTimer=null;
  function schedPersist(){
    try{const data=JSON.stringify(sched);localStorage.setItem(SCHED_KEY,data);
      return localStorage.getItem(SCHED_KEY)===data;}catch{return false;}
  }
  try{
    const stored=JSON.parse(localStorage.getItem(SCHED_KEY)||'null');
    if(stored){if(stored.schema!==1||!stored.targets||typeof stored.targets!=='object')throw Error('schema');
      sched={...schedDefault(),...stored};
      if(!sched.deathBlocked||Array.isArray(sched.deathBlocked)||typeof sched.deathBlocked!=='object')
        throw Error('Invalid persistent death exclusions');}
  }catch{sched=schedDefault();sched.enabled=false;sched.manualStop=true;
    sched.error='Unreadable scheduler state: manual review required';}
  // The previous release could leave an old switch checkpoint behind after stopping.
  // Reconciliation runs even if the relay is OFF, but only a newly recorded automatic
  // timeout (not a user's Stop or an old ambiguous state) may be auto-recovered.
  function schedNote(kind,detail={},timestamp=Date.now()){
    if(!Array.isArray(sched.switchEvents))sched.switchEvents=[];
    sched.switchEvents.push({at:timestamp,kind,...detail});
    if(sched.switchEvents.length>20)sched.switchEvents.splice(0,sched.switchEvents.length-20);
  }
  // Exact, read-only snapshot of individual relog safety conditions. These
  // fields were previously collapsed into one ambiguous gameBlocker string.
  // NEVER clear or reinterpret a pending attack checkpoint from this observer.
  function schedRetrySafetyEvidence(){
    try{
    const e=E(),h=e?.hero,move=state.movement,p=state.pending;
    const rawSteps=e?.stepsToSend?.steps;
    let pathCount=null,moveDirection=null,followActive=null,lockActive=null;
    try{pathCount=h?.autoPath?.count?.()??null;}catch{pathCount='unreadable';}
    try{moveDirection=e?.inputParser?.getMoveDirection?.()??null;}catch{moveDirection='unreadable';}
    try{followActive=!!h?.getRefFollowObj?.();}catch{followActive='unreadable';}
    try{lockActive=!!e?.lock?.check?.();}catch{lockActive='unreadable';}
    const phases=['BATTLE','AFK_MOVING','PAUSED','MANUAL','MANUAL_INPUT_WAIT'];
    const flags={
      pendingAttack:!!p,checkpointUnreadable:!!state.checkpointUnreadable,
      movementMarker:!!move,verificationResumeArmed:!!state.verificationResumeArmed,
      afkWarning:!!state.afkWarning,fullAfkVisible:!!afkNotification().visible,
      circuitActive:!!circuit.active,circuitOwnedRoad:!!circuit.road,
      hunterBusyPhase:phases.includes(state.phase),activeBattle:!!activeBattle().active,
      puzzleVisible:!!puzzleActive(),competingBot:!!otherBotActive(),
      manualInputGrace:manualInputUntil>Date.now(),keyboardMovement:!!moveDirection,
      nativeFollow:!!followActive,nativePath:!Number.isFinite(Number(pathCount))||Number(pathCount)>0,
      queuedNativeSteps:!Array.isArray(rawSteps)||rawSteps.length>0,
      targetVisible:!!findTarget(),characterStorageUnavailable:!characterStorageGood,
      gameNotInitialized:e?.allInit!==true,gameTickUnready:e?.tickSuccess!==true,
      gameDead:!!e?.dead,gameLogout:!!e?.logOff,gameLocked:!!lockActive
    };
    const blocking=Object.keys(flags).filter(k=>flags[k]&&k!=='gameTickUnready');
    return {
      blocking,flags,
      phase:state.phase,planningMode,
      pending:p?{id:String(p.id||''),restored:!!p.restored,attempts:p.attempts??null,
        ageMs:Number.isFinite(p.at)?Math.max(0,Date.now()-p.at):null,
        missingSince:p.missingSince||null,announcement:!!p.announcement,identity:!!p.identity,death:!!p.death}:null,
      movement:move?{stage:String(move.stage||''),
        ageMs:Number.isFinite(move.startedAt)?Math.max(0,Date.now()-move.startedAt):null,
        from:move.from||null,goal:move.goal||null}:null,
      pathCount,queuedStepCount:Array.isArray(rawSteps)?rawSteps.length:null,
      circuitStage:circuit.stage,manualInputRemainingMs:Math.max(0,manualInputUntil-Date.now())
    };
    }catch(err){
      // Diagnostics must never alter whether an actual switch is allowed.
      return {blocking:['diagnostic-unavailable'],captureError:String(err?.message||err)};
    }
  }
  // Diagnostic-only: persisted bounded state transitions, no change to retry decisions.
  function schedRetryTrace(sw,reason,at=Date.now(),safetyEvidence=null){
    if(!sw)return;
    const e=E(),cp=e?.changePlayer,id=cp?.id;
    const detail={at,fromId:sw.fromId,toId:sw.toId,attempts:sw.attempts||1,
      ageMs:at-sw.at,reason,allInit:e?.allInit===true,tickSuccess:e?.tickSuccess===true,
      currentId:schedCurrentId(),world:schedWorld(),nativeDestinationId:id??null,
      nativeLogoutActive:!!e?.logOff,nativeCallable:typeof cp?.changePlayer==='function',
      retryIdleMs:sw.retryIdleSince?at-sw.retryIdleSince:0,gameBlocker:sched.lastBlocker||null,
      safetyEvidence:safetyEvidence||null};
    if(safetyEvidence){
      sched.lastRetrySafetyEvidence={at,fromId:sw.fromId,toId:sw.toId,
        ...safetyEvidence};
    }
    if(!Array.isArray(sched.retryDiagnostics))sched.retryDiagnostics=[];
    const last=sched.retryDiagnostics[sched.retryDiagnostics.length-1];
    // Avoid a new write every polling tick when nothing changed.
    if(last&&last.reason===detail.reason&&last.fromId===detail.fromId&&last.toId===detail.toId&&
       last.allInit===detail.allInit&&last.tickSuccess===detail.tickSuccess&&
       last.currentId===detail.currentId&&last.nativeDestinationId===detail.nativeDestinationId&&
       last.nativeLogoutActive===detail.nativeLogoutActive&&last.nativeCallable===detail.nativeCallable&&
       last.gameBlocker===detail.gameBlocker&&
       JSON.stringify(last.safetyEvidence?.blocking||[])===JSON.stringify(detail.safetyEvidence?.blocking||[]))return;
    sched.retryDiagnostics.push(detail);
    if(sched.retryDiagnostics.length>60)sched.retryDiagnostics.splice(0,sched.retryDiagnostics.length-60);
    schedRecoverySave();
  }
  function schedRecoverySave(){
    if(schedPersist())return true;
    sched.enabled=false;sched.manualStop=true;sched.stopCause='storage-error';
    sched.error='Scheduler recovery state could not be saved; manual review required';
    return false;
  }
  function schedulerOwnsDestination(id){
    return !!(sched?.enabled&&!sched.manualStop&&!schedDeathBlocked(id)&&Object.values(sched.targets||{}).some(t=>
      String(t.heroId)===String(id)&&String(t.world).toLowerCase()===String(location.hostname.split('.')[0]).toLowerCase()));
  }
  // Death exclusions are character-scoped and shared across page reloads and relogs.
  // The scheduler key is already scoped to the Margonem world hostname.
  const schedDeathBlocked=id=>!!sched?.deathBlocked?.[String(id)];
  function schedHeroDead(){
    const e=E(),hp=e?.hero?.d?.warrior_stats?.hp??e?.hero?.d?.hp;
    return !!(e?.dead===true||(hp!==undefined&&hp!==null&&Number(hp)===0));
  }
  function settlePvpDeathCleanup(id){
    const row=sched.deathBlocked[id];
    if(!row?.pvpCleanupPending)return true;
    row.pvpCleanupPending=false;
    if(schedPersist())return true;
    row.pvpCleanupPending=true;return false;
  }
  function schedObserveDeath(crossMapDefeat=false,ownedPvpDefeat=false){
    const id=String(E()?.hero?.d?.id||'');
    if(!/^\d+$/.test(id)||(!crossMapDefeat&&!ownedPvpDefeat&&!schedHeroDead()))return false;
    if(!ownedPvpDefeat&&!Object.values(sched.targets||{}).some(t=>String(t.heroId)===id&&t.world===schedWorld()))return false;
    const prior=sched.deathBlocked[id];
    if(prior&&(!crossMapDefeat||prior.manualVerificationRequired===true)&&(!ownedPvpDefeat||prior.pvpCleanupPending===true))return true;
    const stamp=Date.now();
    sched.deathBlocked[id]=prior||{heroId:id,world:schedWorld(),at:stamp,
      reason:'Game reported character dead / zero HP',verified:false};
    if(crossMapDefeat)sched.deathBlocked[id].manualVerificationRequired=true;
    if(ownedPvpDefeat){sched.deathBlocked[id].pvpCleanupPending=true;sched.deathBlocked[id].pvpProfileId=profileId(CFG);}
    if(sched.commit&&String(sched.targets[sched.commit]?.heroId)===id){
      sched.commit=null;sched.commitUntil=null;sched.commitCount=null;
    }
    sched.lastReason='Character '+schedName()+' died; excluded until manual verification';
    schedNote('death-blocked',{heroId:id,nick:schedName()},stamp);
    // Suspend immediately, including on a storage failure. Do not let a dead
    // hunter keep issuing actions because its exclusion could not be saved.
    state.running=false;state.verificationResumeArmed=false;
    noteHunterStop('RECOVERABLE','Confirmed death; waiting for verified respawn',false);
    state.phase='PAUSED';state.message='Character died; excluded from relay until verified';
    if(circuit.active){circuit.active=false;circuit.stage='OFF';}
    if(!schedPersist()){
      sched.enabled=false;sched.manualStop=true;sched.stopCause='storage-error';
      sched.error='Death restriction could not be saved; relay stopped';
      log('DEATH_EXCLUSION_SAVE_FAILED',{hero:id});return true;
    }
    // Any unresolved attack checkpoint stays untouched for later review.
    log('DEATH_EXCLUDED_FROM_RELAY',{hero:id});
    return true;
  }
  function schedDeathHandoffSafe(allowTransientTick=false){
    const e=E(),d=debug(),id=schedCurrentId();
    const deny=reason=>{sched.lastBlocker='Death handoff: '+reason;return false;};
    if(rtActive())return deny('return module is walking');
    if(pvpRelayHeld()||pvpTransitionBlocked(e))return deny('PvP ownership or native transition unresolved');
    if(!schedDeathBlocked(id))return deny('current character not death-blocked');
    if(sched.deathBlocked[id]?.pvpCleanupPending)return deny('owned PvP cleanup remains unverified');
    if(!e?.allInit||(!allowTransientTick&&e.tickSuccess!==true)||e.logOff||e.lock?.check?.())return deny('native game not settled');
    if(activeBattle().active||puzzleActive()||otherBotActive())return deny('battle, verification or another bot');
    if(d.state?.checkpointUnreadable||d.state?.verificationResumeArmed||d.state?.movement||
      d.circuit?.road==='owned'||d.circuit?.active===true)return deny('unresolved checkpoint or movement');
    // An attack pending before death may remain unresolved. It must be safely
    // saved and left completely untouched; we do not reset or retry it.
    if(d.state?.pending){
      try{const raw=localStorage.getItem(pendingKey());
        if(!raw||JSON.parse(raw)?.id!==d.state.pending.id)return deny('attack checkpoint not durably saved');
      }catch{return deny('attack checkpoint unreadable');}
    }
    if(d.afk?.visible||d.state?.afkWarning)return deny('AFK recovery active');
    if(manualInputUntil>Date.now()||e?.inputParser?.getMoveDirection?.()||e?.hero?.getRefFollowObj?.()||
      Number(e?.hero?.autoPath?.count?.()||0)>0||e?.stepsToSend?.steps?.length)
      return deny('movement or native path in progress');
    if(!characterStorageGood)return deny('character storage unavailable');
    sched.lastBlocker=null;return true;
  }
  function schedVerifyRecoveredCurrent(automatic=false){
    automatic=automatic===true;
    // v.86: a PvP defeat moves the hero to another map, which demands manual verification. Once the return module has walked him back to the E1 map of the profile that fought, and the PvP cleanup is settled, that verification can be automatic.
    {const h0=sched.deathBlocked[heroId()];
     const backHome=!!h0&&!!h0.pvpProfileId&&h0.pvpProfileId===profileId(CFG)&&mapId()===CFG.map&&!h0.pvpCleanupPending&&rt.phase==='IDLE'&&!chain.on;
     if(automatic&&h0?.manualVerificationRequired===true&&!backHome)return false;}
    const id=schedCurrentId(),hold=sched.deathBlocked[id],e=E();
    if(!hold){sched.error='This character has no death exclusion';return schedRender();}
    if(hold.pvpCleanupPending){sched.error='Owned PvP cleanup remains unverified; keep recovery held';return schedRender();}
    if(sched.switching){sched.error='Cannot verify while a relog is pending';return schedRender();}
    const hp=e?.hero?.d?.warrior_stats?.hp??e?.hero?.d?.hp;
    if(!e?.allInit||e.tickSuccess!==true||schedHeroDead()||
       !Number.isFinite(Number(hp))||Number(hp)<=0||e.logOff||e.lock?.check?.()){
      sched.error='Character health/death state or game readiness not verified';return schedRender();}
    if(activeBattle().active||puzzleActive()||otherBotActive()||state.pending||
       state.checkpointUnreadable||state.movement||state.verificationResumeArmed||circuit.active||
       e?.hero?.autoPath?.count?.()||e?.stepsToSend?.steps?.length){
      sched.error='Finish battle, verification, movements and attack checkpoint first';return schedRender();}
    const singleAssignment=planningMode==='single'&&Object.values(sched.targets).some(t=>String(t.heroId)===id&&t.world===schedWorld()&&t.map===mapId()&&t.profileId===profileId(CFG));
    const groupAssignment=automatic&&selectionKnown&&planningMode==='circuit'&&builtInGroup(activePresetId)&&mapId()===groupMap();
    const pvpAssignment=hold.pvpProfileId===profileId(CFG)&&selectionKnown&&planningMode==='single'&&mapId()===CFG.map;
    if(!singleAssignment&&!groupAssignment&&!pvpAssignment){
      sched.error='Return to registered E1 map and select its profile before verification';return schedRender();}
    const prev=hold;delete sched.deathBlocked[id];
    if(automatic&&sched.stopCause==='all-characters-unavailable'){sched.enabled=true;sched.manualStop=false;sched.stopCause=null;}
    sched.error='';sched.lastReason=(automatic?'Automatically':'Manually')+' verified '+schedName()+'; character available for relay';
    schedNote('death-verified',{heroId:id,nick:schedName(),automatic},Date.now());
    if(!schedPersist()){
      sched.deathBlocked[id]=prev;
      sched.enabled=false;sched.manualStop=true;sched.stopCause='storage-error';
      sched.error='Could not save death verification; relay stopped';
    }else{
      // This changes eligibility only; never overrides a deliberate Stop.
      if(state.phase==='PAUSED'&&state.message==='Character died; excluded from relay until verified'){
        state.phase='OFF';state.message='Death cleared; press Start if hunter does not resume';}
      log('DEATH_VERIFIED',{hero:id});
    }
    schedRender();
  }
  const schedTargetKey=(id,profileId)=>`${id}:${profileId}`;
  const schedCurrentId=()=>String(E()?.hero?.d?.id||'');
  const schedWorld=()=>String(E()?.worldConfig?.getWorldName?.()||location.hostname.split('.')[0]).toLowerCase();
  const schedName=()=>String(E()?.hero?.d?.nick||'').trim();
  const schedNorm=s=>String(s||'').replace(/^\[E\]\s*/i,'').trim().toLocaleLowerCase('pl-PL');
  function schedDate(v){
    const m=String(v||'').match(/(\d{1,2})\.(\d{1,2})\.(\d{4})\s+(\d{1,2}):(\d{2}):(\d{2})/);
    if(!m)return null;
    const [day,month,year,h,minute,second]=m.slice(1).map(Number);
    const dt=new Date(year,month-1,day,h,minute,second);
    if(dt.getFullYear()!==year||dt.getMonth()!==month-1||dt.getDate()!==day||dt.getHours()!==h||dt.getMinutes()!==minute||dt.getSeconds()!==second)return null;
    return dt.getTime();
  }
  function schedParseTooltip(html){
    if(typeof html!=='string'||!html.includes('elite_timer_tip_name'))return null;
    const temp=document.createElement('template');temp.innerHTML=html;
    const root=temp.content;
    const elite=root.querySelector('.elite_timer_tip_name')?.textContent?.trim();
    const map=root.querySelector('.elite_timer_tip_map')?.textContent?.trim()||'';
    const text=root.textContent.replace(/\s+/g,' ').trim();
    const min=schedDate(text.match(/Min:\s*\d{1,2}\.\d{1,2}\.\d{4}\s+\d{1,2}:\d{2}:\d{2}/)?.[0]);
    const max=schedDate(text.match(/Max:\s*\d{1,2}\.\d{1,2}\.\d{4}\s+\d{1,2}:\d{2}:\d{2}/)?.[0]);
    const character=text.match(/Postać:\s*(.*?)\s+Świat:/)?.[1]||'';
    const world=text.match(/Świat:\s*(\S+)/)?.[1]?.toLowerCase()||'';
    if(!elite||min===null||max===null||min>max||!character||!world)return null;
    return{elite,map,min,max,character,world};
  }
  function schedReadTimers(){
    const rows=document.querySelectorAll('.elite-timer-wnd .npc-list .row'), found=[];
    for(const row of rows){
      const name=schedNorm(row.querySelector('.name-val')?.textContent);
      const countdown=row.querySelector('.time-val')?.textContent?.trim()||'';
      const match=countdown.match(/^(\d+):(\d{2}):(\d{2})$/);
      const seconds=match?Number(match[1])*3600+Number(match[2])*60+Number(match[3]):null;
      const ids=[...row.querySelectorAll('[tip-id]')].map(n=>n.getAttribute('tip-id')).filter(Boolean);
      for(const id of ids){
        const raw=PAGE.TIPS?.allTips?.[id];const item=schedParseTooltip(raw);
        if(!item||schedNorm(item.elite)!==name||item.world!==schedWorld())continue;
        // The visible countdown is Minutnik's MAX. Old registry entries may be stale.
        if(seconds!==null&&Math.abs(Math.max(0,(item.max-Date.now())/1000)-seconds)>10)continue;
        if(found.some(f=>f.elite===item.elite&&f.character===item.character&&f.min===item.min&&f.max===item.max))continue;
        found.push(item);
      }
    }
    return found;
  }
  function schedRegister(){
    if(sched.switching){sched.error='Cannot edit targets while relogging';return schedRender();}
    if(!E()?.allInit||!/^\d+$/.test(schedCurrentId()))return;
    const p=planningMode==='single'?CFG:null;
    if(!p){sched.error='Select a single E1, not a circuit';return schedRender();}
    if(mapId()!==p.map){sched.error='Visit the selected E1 map before registering';return schedRender();}
    const k=schedTargetKey(schedCurrentId(),profileId(p));
    sched.targets[k]={key:k,heroId:schedCurrentId(),nick:schedName(),world:schedWorld(),
      profileId:profileId(p),elite:p.name,map:p.map,min:null,max:null,observedAt:0,
      completedCount:0,lastInvestigated:0,timerStatus:'unknown'};
    sched.error='';sched.lastReason=`Registered ${schedName()} / ${p.name}`;schedPersist();schedRender();
  }
  function schedRemoveCurrent(){
    if(sched.enabled){sched.error='Stop scheduler before editing targets';return schedRender();}
    const k=schedTargetKey(schedCurrentId(),profileId(CFG));
    delete sched.targets[k];if(sched.commit===k)sched.commit=null;
    sched.lastReason='Removed target';schedPersist();schedRender();
  }
  function schedEnable(){
    if(!standaloneSchedulerSessionReady()){sched.error='Start the current character manually before enabling relay';return schedRender();}
    if(!schedPersist()){sched.error='Cannot persist scheduler; start blocked';return schedRender();}
    const targets=Object.values(sched.targets);
    if(!targets.length){sched.error='Register an E1 target before starting';return schedRender();}
    if(!targets.some(t=>t.heroId===schedCurrentId()&&t.world===schedWorld())){
      sched.error='Current character has no registered E1';return schedRender();}
    if(schedDeathBlocked(schedCurrentId())){
      sched.error='Current character is death-blocked; verify recovery first';return schedRender();}
    if(!E()?.allInit||E()?.dead||!characterStorageGood||manualStopped||!runIntent){sched.error='Start the current hunter before enabling the relay';return schedRender();}
    sched.enabled=true;sched.manualStop=false;sched.stopCause=null;sched.failedSwitch=null;sched.switching=null;sched.error='';sched.lastReason='Scheduler enabled';sched.lastBlocker=null;
    if(!schedPersist()){sched.enabled=false;sched.manualStop=true;sched.error='Could not save ON state';}
    schedRender();
  }
  function schedDisable(fromAccountStop=false){if(fromAccountStop!==true){const policy=accountRunPolicy();if(policy.known&&policy.entry?.stopped){sched.accountStops={...policy.map,[String(E()?.hero?.d?.account)]:{...policy.entry,relayWasEnabled:false}};}}sched.enabled=false;sched.manualStop=true;sched.stopCause='manual';sched.failedSwitch=null;sched.commit=null;sched.commitUntil=null;sched.commitCount=null;sched.switching=null;
    sched.lastReason='Manual scheduler Stop';sched.lastBlocker=null;if(!schedPersist())sched.error='Stop not persisted; browser storage failure';schedRender();}
  function schedSnapshot(){return JSON.parse(JSON.stringify(sched));}
  function schedSafe(allowTransientTick=false){
    // Report the first rejection; "none" is a status string, NOT active movement.
    const d=debug(),e=E();
    const deny=reason=>{sched.lastBlocker=reason;return false;};
    if(rtActive())return deny('return module is walking');
    if(pvpRelayHeld()||pvpTransitionBlocked(e))return deny('PvP ownership or native transition unresolved');
    const pvp=standalonePvp.report();if(pvp.effectsInstalled||pvp.encounter?.inFlightUncancelable||pvp.enabled&&!['STOPPED','COMPLETE','HOLD'].includes(pvp.phase))return deny('PvP trial or cleanup active');
    if(!e?.allInit||(!allowTransientTick&&e.tickSuccess!==true))return deny('game not ready');
    if(e.dead||e.logOff||e.lock?.check?.())return deny('dead, logging out or game locked');
    if(d.state?.pending||d.state?.checkpointUnreadable||d.state?.movement||d.state?.verificationResumeArmed)
      return deny('pending attack/checkpoint, movement or verification resume');
    if(d.state?.afkWarning||d.afk?.visible)return deny('AFK warning or recovery');
    if(d.circuit?.road==='owned'||d.circuit?.active===true)return deny('active circuit movement');
    if(['BATTLE','AFK_MOVING','PAUSED','MANUAL','MANUAL_INPUT_WAIT'].includes(d.state?.phase))
      return deny('hunter busy, paused or manually controlled');
    if(activeBattle().active||puzzleActive()||otherBotActive())return deny('battle, verification or competing bot');
    if(manualInputUntil>Date.now()||e?.inputParser?.getMoveDirection?.()||e?.hero?.getRefFollowObj?.()||
      Number(e?.hero?.autoPath?.count?.()||0)>0||e?.stepsToSend?.steps?.length)
      return deny('manual movement or native path queue');
    if(d.targetVisible)return deny('E1 target visible');
    if(!characterStorageGood)return deny('character storage unavailable');
    sched.lastBlocker=null;
    return true;
  }
  function schedUpdateFromMinutnik(){
    const ts=schedReadTimers(),time=Date.now();let changed=false;
    for(const t of Object.values(sched.targets)){
      const found=ts.find(x=>schedNorm(x.elite)===schedNorm(t.elite)&&x.world===t.world&&
        (x.character===t.nick||x.character.startsWith(t.nick+' ')));
      if(!found)continue;
      if(t.min!==found.min||t.max!==found.max){t.min=found.min;t.max=found.max;
        t.timerStatus='known';t.observedAt=time;changed=true;}
    }
    if(changed)schedPersist();
  }
  function schedSwitchReady(){
    const e=E();
    return e?.allInit===true&&e?.tickSuccess===true&&/^\d+$/.test(schedCurrentId())&&!e?.logOff;
  }
  function schedSwitchMatches(sw){
    return schedSwitchReady()&&schedCurrentId()===String(sw.toId)&&schedWorld()===sw.world;
  }
  function schedFailSwitch(sw,reason,now,recoverable=true){
    sched.switching=null;sched.enabled=false;sched.manualStop=true;
    sched.stopCause=recoverable?'switch-timeout':'switch-failed';
    sched.failedSwitch=recoverable?{...sw,failedAt:now,reason}:null;
    sched.lastIncident={kind:'relog-failed',reason,fromId:sw.fromId,toId:sw.toId,
      requestedAt:sw.at,failedAt:now,actualId:schedCurrentId(),actualWorld:schedWorld(),
      gameReady:schedSwitchReady(),attempts:sw.attempts||1,
      lastAttemptAt:sw.lastAttemptAt||sw.at,nativeDestinationId:E()?.changePlayer?.id??null,
      nativeLogoutActive:!!E()?.logOff,
      lastRetrySafetyEvidence:sched.lastRetrySafetyEvidence||null,
      retryDiagnostics:(sched.retryDiagnostics||[]).slice(-25)};
    sched.lastReason='Relog held: '+reason;
    sched.error=reason+(recoverable?'; late-arrival recovery available for up to 3 minutes':'; manual Start required');
    schedRetryTrace(sw,'failed: '+reason,now);
    schedNote('relog-failed',{fromId:sw.fromId,toId:sw.toId,reason},now);
    schedRecoverySave();
  }
  function schedConfirmSwitch(sw,now,late){
    // A deliberate Stop is authoritative, even if a previously requested relog arrives.
    if(sched.stopCause==='manual')return false;
    sched.switching=null;sched.failedSwitch=null;
    sched.enabled=true;sched.manualStop=false;sched.stopCause=null;
    schedRetryTrace(sw,late?'late-arrival-confirmed':'destination-confirmed',now);
    sched.lastSwitch=now;sched.error='';sched.lastBlocker=null;
    sched.lastReason=late?'Late destination confirmed; relay recovered':'Destination character confirmed';
    schedNote(late?'late-arrival-confirmed':'destination-confirmed',
      {fromId:sw.fromId,toId:sw.toId,elapsedMs:now-sw.at},now);
    return schedRecoverySave();
  }
  // Native changePlayer.changePlayer() does not return an accepted/rejected
  // acknowledgement. Never equate a successful JS call with a successful relog.
  // 'id' can signal an outstanding destination; a nonempty destination marker
  // is treated as BUSY, never as permission to send another request.
  function schedNativeIdleOnSource(sw,allowTransientTick=false){
    // Ignore the tick flag only during *qualification*. At dispatch, require
    // the original strict native game readiness and all hunter safety guards.
    const e=E(),id=e?.changePlayer?.id;
    if(e?.allInit!==true||(!allowTransientTick&&e?.tickSuccess!==true)||
       !/^\d+$/.test(schedCurrentId())||schedCurrentId()!==String(sw.fromId)||
       schedWorld()!==sw.world)return false;
    if(e?.logOff||!(id==null||id===''||id===false||id===0||String(id)===String(sw.fromId)))return false;
    return true;
  }
  function schedMaybeRetry(sw,now){
    if(!sched.enabled||sched.manualStop||sched.stopCause==='manual')return false;
    // Old checkpoints lacked attempts; conservatively treat them as one attempt.
    const attempts=Number.isSafeInteger(sw.attempts)?sw.attempts:1;
    if(attempts<1||attempts>=SCHED_MAX_ATTEMPTS)return false;
    if(now-sw.at<SCHED_RETRY_AFTER_MS)return false;
    // Monitor all independent safety conditions continuously. A momentary
    // tickSuccess=false is *not* evidence that a movement or attack started.
    const sourceIdle=schedNativeIdleOnSource(sw,true);
    const hunterSafe=sourceIdle?(sw.deathFailover?schedDeathHandoffSafe(true):schedSafe(true)):false;
    if(!sourceIdle||!hunterSafe){
      schedRetryTrace(sw,!sourceIdle?'native-source-not-idle':'hunter-safety-blocked',now,
        sourceIdle&&!hunterSafe?schedRetrySafetyEvidence():null);
      if(sw.retryIdleSince){sw.retryIdleSince=null;sw.retryTickLastTrueAt=null;schedRecoverySave();}
      return false;
    }
    const tickReady=E()?.tickSuccess===true;
    if(!tickReady){
      // Never start a qualification without at least one healthy game tick.
      if(!sw.retryIdleSince)return false;
      // A sustained readiness failure is not a harmless in-between-tick blip.
      if(!Number.isFinite(sw.retryTickLastTrueAt)||now-sw.retryTickLastTrueAt>SCHED_RETRY_TICK_GAP_MS){
        schedRetryTrace(sw,'tick-readiness-gap-reset',now);
        sw.retryIdleSince=null;sw.retryTickLastTrueAt=null;schedRecoverySave();
      }else schedRetryTrace(sw,'tick-transient-unready',now);
      return false;
    }
    if(!sw.retryIdleSince){
      sw.retryIdleSince=now;sw.retryTickLastTrueAt=now;
      schedRetryTrace(sw,'safe-idle-start',now);schedRecoverySave();return false;
    }
    // Old checkpoints from earlier versions have no tick observation timestamp.
    // Require a fresh full qualification instead of assuming they are safe.
    if(!Number.isFinite(sw.retryTickLastTrueAt)||now-sw.retryTickLastTrueAt>SCHED_RETRY_TICK_GAP_MS){
      sw.retryIdleSince=now;sw.retryTickLastTrueAt=now;
      schedRetryTrace(sw,'safe-idle-restarted-after-gap',now);schedRecoverySave();return false;
    }
    sw.retryTickLastTrueAt=now;
    if(now-sw.retryIdleSince<SCHED_RETRY_IDLE_MS)return false;
    // Final strict checks prevent a retry on an unready game, movement,
    // verification, native busy destination, death or other unresolved state.
    if(!schedNativeIdleOnSource(sw)||(sw.deathFailover?!schedDeathHandoffSafe():!schedSafe())){
      schedRetryTrace(sw,'retry-cancelled-final-strict-check',now);
      sw.retryIdleSince=null;sw.retryTickLastTrueAt=null;schedRecoverySave();return false;
    }
    schedRetryTrace(sw,'safe-idle-qualified',now);
    const fn=E()?.changePlayer?.changePlayer;
    const dest=Number(sw.toId);
    if(typeof fn!=='function'||!Number.isSafeInteger(dest)||dest<=0){
      schedFailSwitch(sw,'Native character-change API unavailable for retry',now,false);
      return true;
    }
    // Write the one-use retry token BEFORE the game call; persists across F5.
    sw.attempts=2;sw.lastAttemptAt=now;sw.retryIdleSince=null;sw.retryTickLastTrueAt=null;
    sched.lastReason='One guarded native relog retry: '+String(sw.toId);
    schedNote('relog-retry',{fromId:sw.fromId,toId:sw.toId,attempt:2},now);
    schedRetryTrace(sw,'retry-checkpoint-saved',now);
    if(!schedRecoverySave())return true;
    // Recheck native/game guards again after persistence, immediately before call.
    if(!schedNativeIdleOnSource(sw)||(sw.deathFailover?!schedDeathHandoffSafe():!schedSafe())||!sched.enabled||sched.manualStop){
      sched.lastReason='Retry cancelled: safety state changed';
      schedNote('relog-retry-cancelled',{toId:sw.toId},now);
      schedRetryTrace(sw,'retry-cancelled-safety-changed',now);
      schedRecoverySave();return true;
    }
    try{fn.call(E().changePlayer,dest);}
    catch(err){schedFailSwitch(sw,'Native retry threw: '+String(err?.message||err),Date.now(),false);}
    return true;
  }
  function schedReconcileSwitch(now){
    const sw=sched.switching;
    if(sw){
      // Legacy stopped checkpoints cannot be distinguished from an actual manual Stop.
      // Clear them without enabling an old, deliberately stopped relay.
      if(sched.manualStop||!sched.enabled){
        sched.switching=null;
        sched.lastReason='Cleared checkpoint while relay stopped; manual Start remains required';
        schedNote('stopped-checkpoint-cleared',{toId:sw.toId},now);
        schedRecoverySave();
        return true;
      }
      if(!Number.isFinite(sw.at)||sw.at>now+5000||now-sw.at>SCHED_LATE_ARRIVAL_MS){
        schedFailSwitch(sw,'Stale or invalid relog checkpoint',now,false);
        return true;
      }
      if(schedSwitchMatches(sw)){
        if(!schedConfirmSwitch(sw,now,false))return true;
        return false;
      }
      // If a fully loaded *third* character appears, do not confuse it with slow loading.
      if(schedSwitchReady()&&schedCurrentId()!==String(sw.fromId)&&
         (schedCurrentId()!==String(sw.toId)||schedWorld()!==sw.world)){
        schedFailSwitch(sw,'Unexpected destination character or world',now,false);
        return true;
      }
      // A truly idle source may receive ONE bounded retry. A live native
      // transition, battle, AFK, puzzle, movement or manual Stop forbids it.
      if(schedMaybeRetry(sw,now))return true;
      const lastAttempt=Number.isFinite(sw.lastAttemptAt)?sw.lastAttemptAt:sw.at;
      if(now-lastAttempt>SCHED_SWAP_MS){
        schedFailSwitch(sw,(sw.attempts===2
          ?'Native relog not confirmed after one guarded retry'
          :'Native relog not confirmed within 90 seconds; retry was not safe'),now);
        return true;
      }
      return true;
    }
    const failed=sched.failedSwitch;
    if(!failed)return false;
    if(sched.stopCause!=='switch-timeout'||!sched.manualStop){
      sched.failedSwitch=null;schedRecoverySave();return true;
    }
    const age=now-failed.at;
    if(!Number.isFinite(failed.at)||age<0||age>SCHED_LATE_ARRIVAL_MS){
      sched.failedSwitch=null;
      sched.lastReason='Late-arrival recovery expired; manual Start required';
      schedNote('late-arrival-expired',{toId:failed.toId},now);
      schedRecoverySave();return true;
    }
    if(schedSwitchMatches(failed)){
      if(!schedConfirmSwitch(failed,now,true))return true;
      return false;
    }
    return true; // Remain OFF until late arrival is confirmed or its window expires.
  }
  function schedTick(){
    if(!standaloneSchedulerSessionReady())return;
    if(destroyed)return;
    const now=Date.now();
    // Always reconcile a pending relog, INCLUDING after an automatic safety stop.
    // A deliberate manual Stop never enables the relay.
    if(schedObserveDeath()&&!sched.enabled)return;
    if(pvpRelayHeld()){sched.lastBlocker='PvP ownership or cleanup pending';return;}
    if(schedReconcileSwitch(now))return;
    if(!sched.enabled||sched.manualStop)return;
    if(!Object.keys(sched.targets||{}).length)return;
    if(!E()?.allInit||!/\d+$/.test(schedCurrentId()))return;
    sched.cycles=Number(sched.cycles||0)+1; // Runtime diagnostic; never persist on each tick.
    if(!Object.values(sched.targets).some(t=>t.heroId===schedCurrentId()&&t.world===schedWorld())){
      sched.enabled=false;sched.manualStop=true;sched.stopCause='unregistered-character';sched.lastIncident={kind:'relay-paused',reason:'Current character not registered',at:Date.now(),heroId:heroId()};sched.error='Unexpected character; scheduler stopped';schedPersist();return;
    }
    schedUpdateFromMinutnik();
    const blockedCurrent=schedDeathBlocked(schedCurrentId());
    // A confirmed death takes precedence over an earlier timer-window commitment.
    if(blockedCurrent&&sched.commit){
      sched.commit=null;sched.commitUntil=null;sched.commitCount=null;schedPersist();
    }
    const targets=Object.values(sched.targets).filter(t=>t.world===schedWorld()&&!schedDeathBlocked(t.heroId));
    if(!targets.length){
      sched.enabled=false;sched.manualStop=true;sched.stopCause='all-characters-unavailable';
      sched.error='No healthy registered characters; verify a recovered character manually';
      sched.lastReason='Relay paused: all registered characters are death-blocked';
      schedPersist();return;
    }
    const usable=t=>Number.isFinite(t.min)&&Number.isFinite(t.max)&&t.min<=t.max;
    const currentTargets=targets.filter(t=>t.heroId===schedCurrentId());
    let chosen=null;
    // Commit to a live respawn window. Overlapping minima do not preempt it.
    if(sched.commit){
      const committed=sched.targets[sched.commit];
      if(committed&&schedDeathBlocked(committed.heroId)){
        sched.commit=null;sched.commitUntil=null;sched.commitCount=null;schedPersist();
      }
      // Freeze the original window deadline: a newly reported cycle must not extend it.
      const until=Number.isFinite(sched.commitUntil)?sched.commitUntil:committed?.max;
      const confirmedNewCycle=committed?.heroId===schedCurrentId()&&
        Number(state.completedAppearances||0)>Number(sched.commitCount||0)&&
        Number.isFinite(committed?.min)&&committed.min>until;
      if(committed&&!schedDeathBlocked(committed.heroId)&&Number.isFinite(until)&&now<until&&!confirmedNewCycle){chosen=committed;}
      else{sched.commit=null;sched.commitUntil=null;sched.commitCount=null;schedPersist();}
    }
    if(!chosen){
      const active=targets.filter(t=>usable(t)&&now>=t.min&&now<t.max)
        .sort((a,b)=>a.min-b.min||a.key.localeCompare(b.key));
      if(active.length){chosen=active[0];sched.commit=chosen.key;sched.commitUntil=chosen.max;
        sched.commitCount=chosen.heroId===schedCurrentId()?Number(state.completedAppearances||0):null;schedPersist();}
    }
    if(!chosen){
      const upcoming=targets.filter(t=>usable(t)&&now<t.min).sort((a,b)=>a.min-b.min);
      const expired=targets.filter(t=>usable(t)&&now>=t.max).sort((a,b)=>a.lastInvestigated-b.lastInvestigated);
      const unknown=targets.filter(t=>!usable(t)).sort((a,b)=>a.lastInvestigated-b.lastInvestigated);
      const next=upcoming[0];
      // Exploration must not overlap a known minimum; leave 20s for the character swap.
      if(next&&next.min-now<=SCHED_COOLDOWN_MS)chosen=next;
      else chosen=(expired[0]||unknown[0]||next||null);
    }
    if(!chosen)return;
    const onThis=chosen.heroId===schedCurrentId();
    if(onThis){
      if(mapId()===chosen.map&&planningMode==='single'&&profileId(CFG)===chosen.profileId){
        if(!state.running&&!manualStopped&&!state.verificationResumeArmed&&!state.pending&&runIntent)start(true);
        if(now-chosen.lastInvestigated>60000){chosen.lastInvestigated=now;schedPersist();}
      }else{sched.lastReason='Selected character must be stationed on its E1 map/profile';}
      return;
    }
    // Do not relog into a target that has been explicitly stopped using this version.
    // Previous releases had no explicitStop field, so their OFF flag is interpreted
    // as inactive rather than an explicit user Stop for relay-controlled handoffs.
    try{
      const destinationPref=JSON.parse(readCharacterPreference(chosen.heroId)||'null');
      if(destinationPref?.explicitStop===true){
        sched.lastBlocker='destination hunter explicitly stopped';
        sched.lastReason='Switch held: '+sched.lastBlocker;
        return;
      }
    }catch{sched.lastBlocker='destination preferences unreadable';sched.lastReason='Switch held: '+sched.lastBlocker;return;}
    if(now-sched.lastSwitch<SCHED_COOLDOWN_MS)return;
    if(!(blockedCurrent?schedDeathHandoffSafe():schedSafe())){
      sched.lastReason='Switch held: '+sched.lastBlocker;return;}
    if(state.running&&(!state.hero||state.hero!==schedCurrentId()))return;
    if(schedWorld()!==chosen.world)return;
    const fn=E()?.changePlayer?.changePlayer;
    if(typeof fn!=='function'){sched.enabled=false;sched.manualStop=true;sched.error='Native relog unavailable';schedPersist();return;}
    const dest=Number(chosen.heroId);
    if(!Number.isSafeInteger(dest)||dest<=0)return;
    const old={...sched};
    const beforePvp=standalonePvp.report();if(beforePvp.effectsInstalled||beforePvp.encounter?.inFlightUncancelable||beforePvp.enabled&&!['STOPPED','COMPLETE','HOLD'].includes(beforePvp.phase)){sched.lastBlocker='PvP trial or cleanup active';return;}
    standalonePvp.stop();const stoppedPvp=standalonePvp.report();if(stoppedPvp.effectsInstalled||stoppedPvp.encounter?.inFlightUncancelable){sched.lastBlocker='PvP cleanup pending';return;}
    sched.switching={fromId:schedCurrentId(),toId:chosen.heroId,world:chosen.world,at:now,
      account:String(E()?.hero?.d?.account||''),targetKey:chosen.key,toProfileId:chosen.profileId,toMap:chosen.map,
      attempts:1,lastAttemptAt:now,retryIdleSince:null,deathFailover:blockedCurrent};
    sched.failedSwitch=null;sched.stopCause=null;sched.lastRetrySafetyEvidence=null;
    schedNote('relog-requested',{fromId:schedCurrentId(),toId:chosen.heroId,world:chosen.world},now);
    sched.lastReason=(blockedCurrent?'Death failover to ':'Switching to ')+`${chosen.nick} / ${chosen.elite}`;
    if(!schedPersist()){sched=old;sched.enabled=false;sched.manualStop=true;sched.error='Checkpoint could not be saved';return;}
    if(!(blockedCurrent?schedDeathHandoffSafe():schedSafe())){
      schedRetryTrace(sched.switching,'initial-request-cancelled',now);
      sched.switching=null;sched.lastReason='Switch cancelled: '+sched.lastBlocker;schedPersist();return;}
    schedRetryTrace(sched.switching,'initial-request-dispatched',now);
    try{fn.call(E().changePlayer,dest);}catch(err){
      schedFailSwitch(sched.switching||{fromId:schedCurrentId(),toId:chosen.heroId,world:chosen.world,at:now},
        'Native relog request threw: '+String(err?.message||err),Date.now(),false);
    }
  }
  function schedRender(){
    if(!schedText||uiCollapsed)return;
    const entries=Object.values(sched.targets);
    const fmt=t=>Number.isFinite(t)?new Date(t).toLocaleTimeString('pl-PL'):'?';
    const nextSchedulerText=`Scheduler: ${sched.enabled?'ON':'OFF'} | Targets: ${entries.length}\n`+
      entries.map(t=>`${t.heroId===schedCurrentId()?'* ':'  '}${t.nick}: ${t.elite} | ${fmt(t.min)}–${fmt(t.max)}${schedDeathBlocked(t.heroId)?' [DEAD — VERIFY]':''}`).join('\n')+
      `\nCommit: ${sched.commit||'none'}\n${sched.lastReason}${sched.lastBlocker?'\nBlocker: '+sched.lastBlocker:''}${sched.error?'\nERROR: '+sched.error:''}`;
    if(schedText.textContent!==nextSchedulerText)schedText.textContent=nextSchedulerText;
  }
  schedPanel=document.createElement('section');schedPanel.id='abby-universal-scheduler';
  const schedHeading=abbyUi('h3','','Relog scheduler');
  schedText=abbyUi('pre');
  const schedButtons=abbyUi('div','abby-actions');
  for(const [label,cb] of [['Register current E1',schedRegister],['Remove current E1',schedRemoveCurrent],['Start relay',schedEnable],['Stop relay',schedDisable],['Verify recovered character',schedVerifyRecoveredCurrent],['Copy relay debug',()=>{const val=JSON.stringify(schedSnapshot(),null,2);PAGE.navigator?.clipboard?.writeText?.(val)?.catch?.(()=>console.log(val));}]]){
    const b=document.createElement('button');b.textContent=label;b.onclick=cb;schedButtons.append(b);
  }
  schedPanel.append(schedHeading,schedText,schedButtons);
  root.append(schedPanel);selectAbbyTab(e1Tab);
  uiSchedulerPanel=schedPanel;uiSchedulerRender=schedRender;
  setUiCollapsed(uiCollapsed);
  const originalDestroy=PAGE.ABBY_E1_UNIVERSAL_V03141.destroy;
  PAGE.ABBY_E1_UNIVERSAL_V03141.destroy=()=>{clearInterval(schedTimer);schedPanel?.remove();originalDestroy();};
  PAGE.ABBY_E1_UNIVERSAL_V03141.scheduler={status:schedSnapshot,registerCurrent:schedRegister,
    start:schedEnable,stop:schedDisable,verifyRecoveredCurrent:schedVerifyRecoveredCurrent,
    readCurrentTimers:schedReadTimers};
  // ===== ABBY Return module (v0.3.17.1) =====
  // Walks between maps over the gateway graph taken from ABBY FARM world3.159 (flagged, level-locked,
  // dialogue-passage and explicitly blocked edges removed). Jobs:
  //   DEATH : after a death -> wait for respawn -> walk to the town healer, take the free full-heal
  //           dialogue option -> walk back to the E1 map and stand on a camp tile.
  //   TOWN  : "Town" button -> walk to Torneg/Eder and stay (optionally heal).
  //   BACK  : "Back to E1" button -> walk to the E1 map and stand on a camp tile.
  // It never buys or sells anything, never fights, never solves Zagadka. Hunting resumption stays with
  // the existing tryAutoStart / death-verification code once the hero stands on the E1 map.
  const RT_GRAPH={"adj":{"1":[138,34,2720,13,191,17,2712,26,7,610,2713,3081,3130,2665,297,967,5,2517,2711,18,333,15,2663,11],"2":[2029,66,73,69,2002,68,3986,2217,2213,70,2199,12,[1111,160,0],76,71,78,82,80,354,2197,2206,1108],"3":[11,4,19,12,634,5735,5733,633,631],"4":[110,3,2524],"5":[6,1],"6":[5],"7":[766,1,765],"8":[38,28,1,116,290,23,2520],"9":[355,1955,2061,64,52,1939,55,1946,62,49,1929,57,3839,1975,60,2075,58,46,1945,65,37],"10":[1057,1701,36,7342,84],"11":[1,3263,1227,1062,2520,2790,302,3],"12":[1062,166,168,3,2,167,169,3741,631,7251],"13":[1,14],"14":[13],"15":[16,2663,1],"16":[15],"17":[636,1],"18":[2661,1],"19":[3],"23":[24],"24":[23],"26":[1,27],"27":[26],"33":[214,221,7423,163,159,165,244,43,40,220,161,361,157,1987,162,215,219,194],"34":[1,2662],"35":[1809,2156,1829,100,1843,1863,4200,501,105,2620,1818,1894,1813,1155,4474,1219,107,1826,1166,2919,235,103,36,206,1157,1596,1816,1697,1884,109,106,1887,1595,104,2546],"36":[1084,1802,1801,1836,1803,101,345,269,10,1846,342,35,278,304,1793,1790,1788],"37":[9,121,2344,3246,4764,1107,1057],"38":[84,3209,138,814,150],"40":[33,41],"41":[42,40],"42":[41,484],"43":[33],"44":[48,45],"45":[44],"46":[47,9],"47":[48,46],"48":[44,47],"49":[9,50],"50":[49],"52":[9,53],"53":[54,52],"55":[56,9],"56":[55],"57":[9,1944],"58":[9],"60":[9,61],"61":[60],"62":[9,63],"63":[62],"64":[1935,9,1936],"65":[1933,9,1934],"66":[67,2],"67":[66],"68":[2],"69":[2211,2],"70":[553,2],"71":[2,72],"72":[71],"73":[2,74],"74":[73],"76":[2,77],"77":[76],"78":[2204,2,79],"80":[2205,2,81],"81":[80],"82":[2,2203],"84":[10,2290,98,94,1788,87,38],"87":[88,84],"88":[87,89],"89":[90,88],"90":[91,89],"91":[90,92],"92":[93,91],"93":[94,92],"94":[93,84,95],"95":[96,94],"96":[97,95],"97":[98,96],"98":[97,84],"100":[35,1833,113],"101":[36,102],"102":[101],"103":[35,3634],"104":[1823,35,1825],"105":[1812,35],"106":[35,1815],"107":[108,35],"108":[107],"109":[35],"110":[4,115,2530,111],"111":[110,3402,112,2536],"112":[111,702],"113":[100],"114":[5987,2124,2121,1985,1980,1990,1240,2053,1902,2006,1067,2020,1960,2183,2046,1970,2131,2181,2180],"115":[727,110,244,294,3402,5948],"116":[117,122,119,118,2730],"117":[116,118],"118":[117,116,119],"119":[118,116,120],"120":[119],"121":[293,37,182,128,1107,1104],"122":[140,129,130,116,126,124,125,127,123,131,726],"123":[124,122],"124":[125,122,123],"125":[126,122,124],"126":[122,127,125],"127":[122,126],"128":[1058,226,135,121,132,1104,350],"129":[122,130],"130":[129,122],"131":[122],"135":[128,136],"137":[1922,1921,4403,1916,1913,273,138],"138":[1788,5396,38,137,3016,5394,1],"140":[150,141,142,179,122],"141":[188,179,140],"142":[179,140],"143":[631,144],"144":[143,145],"145":[146,144,2521],"146":[147,145],"147":[631,146],"150":[6535,38,6473,176,140],"154":[155,4546],"155":[4546,156,154],"156":[155,4546],"157":[158,33,2011],"158":[157],"159":[33,160],"160":[159],"161":[2348,33,2349],"162":[33,2010],"163":[164,33],"165":[33],"166":[12],"167":[171,12],"168":[12,170],"169":[12,174],"170":[172,168],"171":[167,172],"172":[173,170,171,174],"173":[172],"174":[172,175,169],"175":[3741,174],"176":[150,4550,4582,[177,0,64]],"177":[176],"179":[141,142,140,4262],"180":[1387,6628,284,6608,6536],"182":[121,183],"183":[182],"188":[189,141],"189":[188,190,[1800,38,64]],"190":[189],"191":[193,1,192],"192":[191,231],"193":[191],"194":[33,195],"195":[194,196],"196":[195,197],"197":[196],"199":[200,276],"200":[199,201],"201":[200,202],"202":[[3883,49,88],201],"206":[35,207],"207":[206,208],"208":[207],"214":[222,4154,33],"215":[218,33,216],"216":[215],"218":[215],"219":[2016,33,2017],"220":[33,2342,2341],"221":[33],"222":[223,224,225,2562,214],"223":[347,222],"224":[222,225],"225":[224,222],"226":[3766,128,229,350],"229":[246,[4998,0,114],226,349,500],"231":[232,192],"232":[233,231],"233":[232,234],"234":[233],"235":[258,35,381],"244":[725,1670,1664,250,248,33,252,115,2350,2308],"246":[257,6777,268,339,229],"247":[248],"248":[249,244,247],"249":[248,250],"250":[251,244,249],"251":[250,252],"252":[244,251],"253":[299,298,332,257],"256":[2360,257,306],"257":[253,310,330,316,3687,325,326,314,322,307,318,320,323,315,256,327,308,324,313,328,311,3594,246],"258":[235],"261":[262,4764,8166],"262":[263,356,265,261],"263":[357,262],"264":[265],"265":[264,262,8166],"268":[330,246,3766],"269":[270,36],"270":[269,271,1878],"271":[270,1879,272],"272":[271],"273":[274,137,1759],"274":[273],"275":[276],"276":[275,199,333],"278":[279,36],"279":[280,278],"280":[279,282],"282":[280],"284":[285,180],"285":[286,284],"286":[285,287],"287":[592,286,7341,594,590],"290":[292,291],"291":[290],"292":[1053,290],"293":[121],"294":[295,115,296],"295":[294],"296":[294],"297":[1,2659],"298":[253],"299":[332,253],"302":[11],"304":[36,305,1792],"305":[304],"306":[256],"307":[257],"308":[257,309],"309":[308],"310":[257],"311":[257,312],"312":[311],"313":[257],"314":[257],"315":[257,2392],"316":[317,257],"317":[316],"318":[257,319],"319":[318],"320":[321,257],"321":[320],"322":[257],"323":[257],"324":[257,503],"325":[257],"326":[2483,257],"327":[257,2482],"328":[329,257],"329":[328],"330":[332,336,257,6939,331,268],"331":[3765,330,3766],"332":[299,358,3765,253,330],"333":[276,3300,[2646,0,79],1654,1,341],"336":[330,337],"337":[336,338],"338":[337],"339":[3759,6778,246,3758],"341":[1654,3436,333],"342":[343,36],"343":[342],"344":[1116,353,530,347,4155],"345":[346,36,1789],"347":[1390,2020,344,223],"349":[229,350,[4161,130,169],500,352],"350":[128,226,349,7334,1104,351],"351":[350,7335,352,7337,7338],"352":[349,351,7339],"353":[344],"354":[850,2,879],"355":[5847,5848,356,5744,9],"356":[357,355,5852,262,5853,4764],"357":[5857,263,356],"358":[6934,332],"361":[4154,33,600,4151],"381":[235],"500":[229,701,349,3457,576],"501":[35],"503":[504,324],"504":[503],"530":[344,7832,7682],"553":[70],"574":[965,770,862,861,817,823,785,775,767,761,952,779,4263,953,954,747,740,802,865,743,796,810,791,751,963,3776,575,1021,731,962,923,829,2950,782,925,733,756,624,1709,1707,4165,915,737,1710,890,851,903,908,853],"575":[600,613,627,619,618,574,611,8534,622,880,876,599,875,878],"576":[500,7824,4185],"580":[1060],"581":[582,1062],"582":[581,1062],"583":[631],"589":[2873,1507,1569,1531,1506,1499,1497,1331,1312,1495,1442,1490,1494,1335,1333,1326,1574,1492,1908,1594,1567,1318,1329,630,1154,1517,1313,1572,1566,1487,1429,1427,1564,1433,1440,1599,1435,1576,1438,1520,1521,1539,1541,2869],"590":[591,287],"591":[590],"592":[593,287],"593":[592],"594":[287,595],"595":[594],"599":[575,845],"600":[7680,846,361,730,842,2430,575],"610":[1],"613":[614,615,575],"615":[613],"619":[620,575],"620":[619],"622":[623,575],"624":[713,625,574],"625":[626,624],"626":[625],"627":[629,628,732,575],"629":[627],"630":[1262,1373,1183,1181,1372,1369,1189,1191,1374,1446,1203,1385,1379,1472,1380,1186,1224,1187,1382,589,1602,1626,1376,1413,1377,1217,1175,1172,1415,1178,1417,1482,1409,1383,1421,1405,1471,1235,1179,1453,1233],"631":[3,147,12,143,583,632],"632":[631,1285],"633":[3,634],"634":[633,3],"635":[3459],"636":[637,17],"637":[636],"701":[1137,7455,500,4168],"702":[703,112],"703":[702,704],"704":[703,705],"705":[704],"707":[7251],"713":[624,760],"725":[727,244],"726":[122,727],"727":[[3149,0,53],726,725,115],"730":[7684,600,731,861,862],"731":[3740,730,1117,1026,574,845],"732":[1008,627],"733":[734,574],"734":[735,733],"735":[734,736],"736":[735],"737":[574,738],"738":[737,739],"740":[741,574],"741":[740,742],"742":[741],"743":[574,744,2347],"744":[745,743],"745":[744],"747":[748,750,574],"748":[747,749],"749":[748],"750":[747],"751":[752,574,755],"752":[751,753],"753":[754,752],"754":[753],"755":[751],"756":[757,574],"757":[756,758],"758":[757],"760":[713],"761":[574,764,762],"762":[763,761],"763":[762],"765":[7],"766":[7],"767":[574,768],"770":[771,773,574],"771":[770,772],"775":[776,574,778],"776":[775,777],"777":[776],"778":[775],"779":[780,574,781],"780":[779],"781":[779],"782":[574,783,784],"784":[782],"785":[787,574,788,786],"786":[785],"787":[785],"788":[785,789],"789":[788,790],"791":[574,794,792],"792":[793,791],"793":[792],"794":[795,791],"795":[794],"796":[574,797,800],"797":[798,796],"798":[797,799],"799":[798],"800":[796],"802":[574,803],"803":[804,802],"804":[803,805],"805":[804],"809":[7699,808],"810":[574,811],"811":[812,810],"812":[811,813],"813":[812],"814":[38,815],"815":[814,3869,816],"816":[[2729,0,70],815,3869],"817":[820,574,818],"818":[819,817],"819":[818],"820":[817,821],"821":[820,822],"822":[821,827],"823":[824,826,574],"824":[823,825],"825":[824],"826":[823,827],"827":[826,822,7696,828],"828":[827],"829":[841,831,574,830],"830":[980,829],"831":[829,832],"832":[831],"841":[829],"845":[731,1120,1123,599,1049,1047,1048,1051,1761],"846":[847,600],"847":[848,846,849],"848":[847],"849":[847],"850":[354],"851":[852,574,855,853],"852":[851],"853":[851,857,574,854],"854":[853],"855":[851,856],"856":[855],"857":[858,853],"858":[859,857],"859":[858],"860":[914,859,7700],"861":[730,863,964,862,574],"862":[730,861,574],"863":[864,861,965],"864":[863],"865":[965,869,574,866,870],"869":[865],"870":[1674,865,958],"874":[875],"875":[575,874],"876":[877,575],"878":[575],"879":[354,1139],"880":[882,881,885,575],"881":[880,886],"882":[880,883],"883":[884,882],"884":[883],"885":[880],"886":[881],"890":[574,891,896,898,892],"891":[890,899,893],"892":[890],"893":[894,891,895],"894":[893],"895":[893],"896":[897,890],"897":[896],"898":[890],"899":[891],"903":[1720,574,905,906],"905":[903],"906":[907,903],"907":[906],"908":[909,574,911],"909":[910,908],"910":[909],"911":[908,913],"913":[911,914],"914":[913],"915":[919,574,916],"916":[915,917],"919":[920,915],"920":[919],"923":[924,574,926,925],"924":[923,931],"925":[574,923],"926":[927,923,928],"927":[926,929,928],"928":[927,930,926],"929":[927],"930":[928],"931":[924],"952":[574,953],"953":[952,574,954],"954":[953,574,955,957],"955":[956,954],"956":[955],"957":[954],"958":[870,978,959],"959":[958,960],"960":[959,961],"961":[962,960],"962":[574,961],"963":[964,574],"964":[966,861,963],"965":[966,863,574,865],"966":[965,964],"967":[1199,1,1197],"978":[958,7698],"980":[830,981],"981":[980],"1008":[732],"1021":[574,1022,1024,1025],"1022":[1021,1023],"1024":[1021],"1025":[1021],"1026":[731],"1047":[1048,845],"1048":[1049,1047,845],"1049":[1054,845,1048],"1051":[1054,845],"1053":[292],"1054":[1049,1051],"1057":[37,2428,10],"1058":[1092,1975,128],"1060":[1108,[580,0,36]],"1062":[2029,11,582,581,12],"1064":[7251],"1066":[7251],"1067":[1068,114,1069],"1068":[1067],"1069":[1067],"1071":[7251],"1082":[1084],"1084":[1091,1095,1096,1082,1090,1099,36],"1090":[1084],"1091":[1084],"1092":[1058],"1095":[1084],"1096":[1084],"1099":[1084],"1104":[121,128,7445,7449,7444,350,7440,7450,7447,1107,1105],"1105":[1104,1106],"1106":[1107,1105,7452,4548],"1107":[121,37,1104,1106],"1108":[2,2058,7251,2828,1060,1263],"1111":[3735,2,1115],"1115":[3734,1111,3733],"1116":[4185,7830,344],"1117":[1119,731,1118],"1118":[1117],"1119":[1117],"1120":[1122,845,1121],"1122":[1120],"1123":[845,1124],"1124":[1123,1125],"1125":[1124],"1130":[1387],"1131":[3737,3736,[4206,199,238]],"1132":[3738,1136],"1136":[1132,1138],"1137":[1141,3758,1323,701],"1138":[1140,1136],"1139":[879],"1140":[1138,1142],"1141":[[1901,200,0],1153,6940,1907,2865,1353,3759,1145,1137],"1142":[[1159,200,227],1140],"1144":[1145],"1145":[1141,1144,1146],"1146":[1147,1145,1148],"1147":[1149,1146],"1148":[1146],"1149":[1152,1150,1147],"1150":[[1151,0,106],1149],"1152":[1153,1149],"1153":[1152,1141],"1154":[2872,1205,2871,1210,1212,1213,589,1207,2864,1209,2866],"1155":[1156,35],"1157":[1822,1158,35],"1158":[1157],"1166":[35,1828],"1172":[1174,630,1173],"1173":[1172],"1174":[1172],"1175":[1176,630,1177],"1176":[1175],"1179":[630,1180],"1180":[1179],"1181":[1182,1184,630],"1183":[1184,630],"1184":[1183,1181],"1185":[1187],"1186":[630,1187],"1187":[1186,1185,630,1188],"1188":[1187],"1189":[630,1191,1190],"1190":[1189],"1191":[1189,630],"1192":[3460,7467],"1193":[1387,1204],"1197":[1200,967],"1199":[967],"1200":[1197],"1202":[[4048,200,0],1293,1294],"1203":[630],"1204":[1193,3530,1387],"1205":[1206,1154],"1206":[1205],"1207":[1154,1208],"1208":[1207],"1209":[1154],"1210":[1211,1154],"1211":[1210],"1212":[1154],"1213":[1214,1154,1215],"1214":[1213],"1215":[1213],"1217":[630],"1219":[8169,35],"1224":[1226,630,1225],"1226":[1224],"1227":[1229,11,1228],"1228":[1227,1232],"1229":[1230,1227],"1230":[1231,1229],"1231":[1230],"1232":[1228],"1233":[630,1245,2869,1580,1246,1590,1578,1336,1589],"1235":[630],"1240":[114,1241],"1241":[1240,1242,1244],"1242":[1241],"1244":[1241],"1245":[1233],"1246":[1247,1233],"1247":[1246],"1262":[1337,1604,1279,1280,1277,1525,2873,1282,2484,630],"1263":[1108,4798,1264,[1267,20,0]],"1264":[1263,[1267,20,0]],"1267":[1263,1264,3361],"1277":[1262,1278],"1279":[1262,1281,1280],"1280":[1279,1262],"1281":[1279],"1282":[1283,1262],"1285":[632,3361],"1293":[[4052,200,0],1202,355],"1294":[1297,1202],"1297":[[4049,200,0],1298,1301,1307,1302,1303,1304,1306,[4048,200,0],1308,1300,1305,1299,1294],"1298":[1297],"1299":[1297],"1300":[1297],"1301":[1297],"1302":[1297,1315],"1303":[1297],"1304":[1297],"1305":[1297],"1306":[1297],"1307":[1297],"1308":[1297],"1312":[1314,589],"1313":[1518,589,1516],"1314":[1312],"1315":[1302,1322],"1318":[1320,589,1319],"1320":[1318],"1322":[1315],"1323":[1324,3890,1137],"1324":[1323,1325,3890],"1325":[1324],"1326":[1327,589,1328],"1328":[1326],"1329":[1330,589],"1330":[1329],"1331":[589,1332],"1332":[1331],"1333":[1334,589],"1334":[1333,1335],"1335":[589,1334],"1336":[1233],"1337":[1262,1338],"1338":[1339,1337,1340],"1339":[1338,1343],"1340":[1343,1338,1344],"1341":[1345,1344,1342],"1342":[1341,3220],"1343":[1339,1340],"1344":[1340,1341],"1345":[1341],"1353":[1354,1141],"1354":[1353,1355],"1355":[3457,6776,3464,1354],"1369":[1371,1370,630],"1370":[1369],"1371":[1369],"1372":[1373,630],"1373":[630,1372],"1374":[1375,630],"1375":[1374],"1376":[630,1378,1377],"1377":[630,1376],"1378":[1376],"1379":[630],"1380":[1408,630,1381],"1382":[630],"1383":[1384,1388,630],"1384":[1383],"1385":[630,1386],"1387":[1130,1730,6622,1193,1204,6617,1733,1735,[4046,69,108],180],"1388":[1383,1389],"1389":[1388],"1390":[347,1395],"1405":[1407,630,1406],"1409":[1411,630,1410],"1410":[1409],"1411":[1409],"1413":[630,1414],"1414":[1413],"1415":[630,1416],"1416":[1415],"1417":[630],"1421":[1423,630,1422],"1422":[1421],"1427":[1428,589],"1428":[1427],"1429":[1430,589],"1430":[1429],"1433":[589,1434],"1435":[1437,589,1436],"1437":[1435],"1438":[589,1439],"1439":[1438],"1440":[1441,589],"1442":[1524,589,1522,1523],"1446":[630,1447],"1447":[1446],"1453":[630,1455,1454],"1454":[1453],"1455":[1453],"1472":[1473,630],"1482":[630,1483],"1483":[1482],"1487":[1489,589,1488],"1490":[589,1491],"1491":[1490],"1492":[1493,1494,589],"1494":[589,1492],"1495":[1496,589,1505],"1496":[1495],"1497":[1498,589],"1498":[1497],"1499":[1500,1501,589],"1500":[1499],"1501":[1499],"1505":[1495],"1506":[589],"1516":[1517,1313],"1517":[589,1516],"1518":[1313],"1520":[589,1521],"1521":[589,1520],"1523":[1442],"1524":[1442],"1525":[1528,1262,1526,1527,[3409,0,144]],"1526":[1528,1525,1527],"1527":[1526,1525,[3409,0,144]],"1528":[3220,1525,1526],"1539":[1543,589,1541],"1541":[1542,1539,589],"1543":[1539],"1564":[1565,1568,589],"1565":[1564],"1566":[589],"1568":[1564],"1569":[1571,1570,589],"1570":[1569],"1571":[1569],"1572":[1573,589],"1573":[1572],"1574":[589,1575],"1576":[589,1577],"1578":[1579,1233,3375],"1579":[1578],"1580":[1581,1233,1582],"1581":[1580],"1582":[1580],"1589":[1233],"1594":[589,1597],"1595":[2220,2219,35],"1596":[35],"1597":[1594],"1599":[589],"1602":[630,1603],"1603":[1602],"1604":[1605,1262],"1605":[1606,1604],"1606":[1605],"1608":[2873],"1610":[2873],"1611":[2873],"1612":[2873],"1614":[1631,1629,1625,1627,1628],"1623":[1626,1624],"1624":[1623,1625],"1625":[1624,1614],"1626":[1623,630],"1627":[1614],"1654":[333,341],"1664":[1665,1670,244],"1665":[1667,1664,1670],"1667":[1665,1668,1670],"1668":[1667,1688],"1670":[1664,1665,244,1667],"1674":[870],"1688":[1668],"1697":[35,1698],"1698":[1697],"1701":[1702,10],"1702":[1701],"1707":[1709,574,1787,1710],"1709":[3609,574,3608,1707],"1710":[1707,574,3607],"1715":[3130],"1720":[903],"1730":[4548,1387,6624],"1733":[1387,1734,1735],"1734":[1736,1733],"1735":[1733,1387],"1736":[1734],"1739":[[7353,100,139],7355],"1740":[7359,7367,7358,7368,7362],"1741":[7369],"1743":[2817,7055,7058],"1744":[7071,7070],"1759":[273],"1761":[845,1764],"1764":[1761,1765],"1765":[1764],"1787":[3609,1707,3607],"1788":[36,84,138],"1789":[345],"1790":[1897,36],"1792":[304],"1793":[36],"1800":[189],"1801":[36],"1803":[1804,36],"1804":[1803],"1809":[1811,35,1810],"1810":[1809],"1811":[1809],"1812":[105],"1813":[35,1814],"1814":[1813],"1815":[106],"1816":[35,1817],"1817":[1816],"1818":[1820,1819,35],"1819":[1818],"1820":[1818],"1822":[1157],"1823":[104,1824],"1824":[1823],"1825":[104],"1826":[1827,35],"1827":[1826],"1828":[1166],"1829":[35,1830,1832],"1830":[1831,1829],"1831":[1830],"1832":[1829],"1833":[100],"1836":[36,1837],"1837":[1836],"1843":[1844,35,1845],"1844":[1843],"1845":[1843],"1846":[1847,36,1849],"1847":[1846],"1849":[1846,1850],"1850":[4734,1849],"1863":[35],"1878":[270],"1879":[271],"1884":[1885,35,1889],"1885":[1884,1886],"1886":[1885],"1887":[1888,35],"1888":[1887],"1889":[1884],"1894":[1895,35],"1895":[1894],"1897":[1790],"1901":[1926,2864,5663,1924,5672,5676,5673,5674,5675,5664,5668,2865,5670,5671,1141],"1902":[114],"1903":[1905,1904,1950,1906,1948],"1904":[1903],"1905":[1903],"1906":[1903],"1907":[1141],"1908":[589,1909],"1909":[1908],"1912":[3734],"1913":[1914,137,1915],"1914":[1913],"1915":[1913],"1916":[1917,137,1918],"1921":[137],"1922":[1923,137],"1924":[3596,1926,5655,5658,3594,5653,5661,5659,1901,5654],"1926":[2871,5687,1924,5696,5677,1901],"1929":[1930,1931,9],"1930":[1929],"1931":[1929],"1933":[65],"1934":[65],"1935":[64],"1936":[64],"1939":[1940,1941,1942,9],"1941":[1939],"1942":[1943,1939],"1943":[1942],"1944":[57],"1945":[9],"1946":[9,1947],"1947":[1946],"1948":[1903],"1950":[1903],"1960":[1961,114],"1961":[1962,1960,1964,1966],"1962":[1961,1964],"1964":[1962,1961],"1966":[1961],"1970":[1971,114,1972],"1971":[1970],"1972":[1970],"1975":[1058,9],"1980":[1982,1981,114],"1981":[1982,1980],"1982":[1983,1981,1980],"1983":[1982],"1985":[114,2056],"1987":[33],"1990":[114,1991],"1991":[1990],"2002":[2],"2006":[2007,114],"2007":[2006],"2010":[162],"2011":[157],"2016":[219],"2017":[219,2018],"2018":[2017],"2020":[[5988,200,0],7690,114,347,3152,1760,5983],"2029":[2522,1062,2033,2031,2041,2523,2036,2039,2],"2031":[2032,2029],"2032":[2031],"2033":[2034,2029],"2034":[2035,2033],"2036":[2037,2029],"2037":[2038,2036],"2038":[2037],"2039":[2029,2044],"2041":[2042,2029],"2042":[2041],"2044":[2039],"2046":[114],"2053":[114],"2056":[2063,2164,2163,1985,2168,7854,5986],"2058":[2059,2060,1108],"2059":[2058],"2061":[2062,9],"2062":[2061],"2063":[5987,4549,2056],"2070":[2071],"2071":[2070,2072],"2072":[2073,2077,2071],"2073":[2074,2075,2072,2076],"2074":[2073],"2075":[2073,9],"2076":[2073],"2077":[2072],"2121":[2124,2123,114,2122],"2122":[2121],"2123":[2121],"2124":[2125,114,2121],"2125":[2124],"2131":[2177,2132,114],"2132":[2131,2133],"2133":[2132],"2156":[35,2157,2158],"2157":[2156],"2158":[2156],"2163":[2164,2056,2171],"2164":[2056,2163,2165],"2165":[2164],"2166":[2172,2167,2168],"2167":[2166],"2168":[2166,2056,2169],"2169":[2168,2170],"2170":[2169],"2171":[2163,2172],"2172":[2171,2166],"2177":[2131],"2180":[2181,114],"2181":[114,2180],"2183":[114],"2197":[2198,2],"2199":[2210,2],"2204":[78],"2205":[80],"2206":[2207,2],"2207":[2206],"2210":[2199],"2211":[69],"2213":[2215,2,2214],"2214":[2213],"2215":[2213],"2217":[2,2218],"2219":[1595],"2220":[1595],"2308":[244,2352,2324],"2317":[2524],"2324":[4151,2308],"2337":[2485,2496,2391,2498,2492],"2341":[220],"2342":[220],"2344":[2345,37,2346],"2345":[2344],"2347":[743],"2348":[161],"2349":[161],"2350":[244,2351],"2351":[2350,2352],"2352":[2351,2308],"2360":[256],"2391":[2508,2496,2337,2500,2498,2504],"2392":[315],"2428":[1057],"2482":[327],"2483":[326],"2484":[1262],"2486":[2488,2489],"2487":[2489,2490],"2488":[2486,2485,2497,2494],"2489":[2486,2487,2495],"2490":[2487],"2491":[2783,2529],"2492":[2337,2493],"2493":[2494,2499,2492],"2494":[2488,2493],"2496":[2337,2547,2391],"2497":[2508,2488],"2498":[2391,2511,2337,2503],"2499":[2493,2504],"2500":[2501,2391,2502],"2501":[2506,2500],"2502":[2500,2503],"2503":[2502,2498,2505],"2504":[2391,2499,2505],"2505":[2503,2504],"2506":[2507,2501],"2507":[2508,2506],"2508":[2510,2507,2497,2391],"2509":[2510],"2510":[2509,2508],"2513":[2515],"2515":[2513,2516],"2516":[2515],"2517":[2518,1],"2518":[2517,2519],"2519":[2518],"2520":[6540,11,6541],"2521":[145],"2522":[2528,2029],"2523":[2529,2029],"2524":[4,2531,2532,[2317,0,45]],"2528":[2522,2783],"2529":[2491,2523],"2530":[110],"2531":[2524],"2532":[2524],"2536":[111,4546,[2537,0,58],4547],"2537":[2538,2536],"2538":[2537],"2546":[35,2884,2877],"2547":[2496],"2562":[222],"2585":[2588,2589],"2588":[2585,2587],"2589":[2585,2586],"2620":[35,2622],"2622":[2620],"2646":[333],"2659":[297],"2661":[18],"2663":[15,1],"2665":[2667,2666,1],"2666":[2665],"2667":[2668,2665,3271],"2668":[2667],"2709":[2722,2712],"2710":[2713,2716],"2711":[2715,1],"2712":[2709,1],"2713":[1,2710],"2714":[2719,2715],"2715":[2714,2711,2717],"2716":[2718,2710],"2717":[2715,2718],"2718":[2716,2717],"2719":[2720,2721,2714],"2720":[1,2719],"2721":[2719,2722],"2722":[2721,2709],"2729":[816],"2730":[116,2733,2731],"2731":[2732,2730],"2732":[2733,2731],"2733":[2730,2732],"2783":[2528,2491],"2790":[11],"2828":[1108],"2864":[2871,7062,[1901,200,0],1154,2865],"2865":[2864,[1901,200,0],2866,1141,2867,7063,2887],"2866":[1154,2865,2869,2867],"2867":[2866,2869,2865,7067,2870,2887,2868],"2868":[2867,3029,3326],"2869":[589,2866,1233,2867,2870],"2870":[2869,2867,1358,3328],"2871":[3598,3597,2872,6953,[1926,200,0],1154,1220,2864],"2872":[7351,2873,3598,2871,1154],"2873":[2872,1612,1611,1610,1609,1608,1262,589],"2877":[2878,2546],"2878":[2879,2877,2880],"2879":[2878],"2880":[2878],"2884":[2885,2546],"2885":[2884,2886],"2886":[2885],"2887":[2865,2867,7829],"2919":[35],"2950":[574,2951],"2951":[2950],"3029":[3030,2868,3031],"3030":[3032,3029],"3031":[3032,3029],"3032":[3030,3031,3033],"3033":[3034,3032,3035],"3034":[3040,3033,3036],"3035":[3041,3033,3042],"3036":[3040,3034,3043,3042,3041],"3037":[3043,[4268,265,500],3042],"3038":[3039,3043],"3039":[3038],"3040":[3034,3036],"3041":[3036,3035],"3042":[3036,3035,3037],"3043":[3038,3036,3037],"3081":[1],"3130":[1,1715],"3149":[727],"3209":[38],"3220":[1342,1528],"3246":[37,3247],"3247":[3248,3246],"3248":[3247],"3263":[11],"3300":[3438,1746,333,3442],"3315":[3328,3319,3326,3321,3318,3334,3333,3320,3316,3317,3331,3325],"3316":[3315],"3317":[3315,3332],"3318":[3333,3315],"3319":[3315],"3321":[3315,3334],"3323":[3325],"3324":[3325,3336],"3325":[3315,3337,3324,3327,3336,3322,3323,3339,3338,[3312,272,0]],"3326":[2868,3328,3329,3330,3315,3327],"3327":[3326,7826,3325],"3328":[2870,3326,3315],"3329":[3326,3330],"3330":[3329,3326],"3331":[3315,3332],"3332":[3317,3331],"3333":[3318,3315],"3334":[3315,3321,3335],"3335":[3334],"3336":[3337,3324,3325],"3337":[3325,3336],"3338":[3325],"3339":[3341,3340,3325],"3340":[3339],"3341":[3339],"3342":[3839],"3361":[1285,1267],"3375":[1578],"3402":[115,111,5948,4546],"3436":[341,[3437,0,79]],"3437":[3436],"3438":[3300,3439],"3439":[3438,3440],"3440":[3441,3439,3442],"3441":[3440],"3442":[3440,3300],"3457":[500,1355],"3459":[3499,3502,3501,3460,3500,6770,3503,3478,3479,[3473,60,0],635,3480,3509,3504,[3472,90,0],3505,3507,3510,3511,3516,[6775,60,0],3506],"3460":[[1192,60,0],3476,3477,3459],"3464":[1355,3465],"3465":[3464,3466],"3466":[3465,3473],"3467":[4168,3468],"3468":[3467,3469],"3469":[3468,3470],"3470":[3471,3469],"3471":[3470,3472],"3472":[3471,3459],"3473":[3466,3459],"3476":[3460],"3477":[3460],"3478":[3479,3459,3480],"3479":[3478,3459],"3480":[3478,3459],"3502":[3459],"3503":[3459],"3504":[3459],"3505":[3459],"3506":[3459],"3507":[3508,3459],"3508":[3507],"3509":[3459],"3510":[3459],"3511":[3459],"3516":[3459],"3530":[1204],"3594":[3595,[1924,200,0],257],"3595":[3623,3620,3624,3596,3594],"3596":[3597,3595,[1924,200,0]],"3597":[3598,3596,3610,3616,3614,2871],"3598":[3597,2872,2871],"3607":[1787,1710],"3608":[1709],"3609":[1709,1787],"3610":[3615,3611,3614,3612],"3611":[3610,3613],"3612":[3610,3613],"3613":[3611,3612,3615],"3614":[3616,3610,3597],"3615":[3610,3613],"3616":[3614,3597],"3620":[3621,3595],"3621":[3620,3622],"3622":[3621,3625,3626],"3623":[3595,3625],"3624":[3625,3595],"3625":[3623,3622,3624],"3626":[3622,3627],"3627":[3626],"3628":[3627],"3634":[103],"3687":[257],"3733":[1115],"3734":[3735,1912,1115],"3735":[3736,3734,1111],"3736":[1131,3735],"3737":[3738,1131],"3738":[1132,3737],"3740":[731],"3741":[175,12],"3758":[339,3759,6779,1137],"3759":[339,3760,1141,3761,3758],"3760":[3759,3762],"3761":[3762,3759],"3762":[3760,3763,3761],"3763":[3764,3762],"3764":[3763],"3765":[332,331],"3766":[331,6951,6947,268,226],"3776":[3777,574],"3777":[3776],"3839":[9,3342],"3869":[815,816],"3883":[202],"3890":[1323,1324],"4046":[1387],"4048":[4050,4053,4062,4052,1297,1202],"4049":[4050,1297],"4050":[4051,4049,4048],"4051":[4050,4270,4052],"4052":[4051,4270,4048,1293],"4053":[4060,4054,4058,4056,4048,4059,4061,4055],"4054":[8191,4053],"4055":[4053,8192],"4059":[4053,4061,4062],"4061":[4059,4053],"4062":[4063,4048,4059],"4063":[4062,4064],"4064":[4063],"4151":[361,2324,4528,8534],"4154":[4155,4156,214,361],"4155":[344,[7681,150,0],4154],"4156":[4154,[4157,0,55]],"4157":[4156],"4165":[574],"4168":[7463,3467,701],"4185":[576,1116],"4200":[35],"4262":[4550,179],"4263":[574],"4266":[3596],"4270":[4051,4271,4052],"4271":[8186,4270],"4403":[137],"4474":[35],"4546":[3402,5293,2536,156,155,154,4547],"4547":[2536,4546],"4548":[1106,4549,1730],"4549":[2063,4548],"4550":[4262,176,4582],"4582":[4550,176],"4734":[1850],"4764":[356,261,7470,4768,4767,4769,37,4765,7479,4770],"4765":[4766,4764],"4767":[4764],"4768":[4764],"4769":[4764],"4770":[4764],"4798":[1263],"4998":[229],"5293":[5948,4546],"5394":[5397,138],"5395":[5397],"5396":[138,5398],"5397":[[5395,0,71],5399,5394],"5398":[5396,5399],"5399":[5398,5397],"5653":[1924,5654],"5654":[5655,5653,1924],"5655":[5656,1924,5654],"5656":[5655,5657],"5657":[5656,5658],"5658":[1924,5657,5659],"5659":[5658,5660,1924],"5660":[5659,5661],"5661":[1924,5660],"5663":[1901,5664],"5664":[5663,5665,1901],"5665":[5664,5667,5666],"5666":[5665,5668],"5667":[5669,5665,5668],"5668":[5667,5666,5670,1901],"5669":[5667,5670],"5670":[5669,5668,5671,1901],"5671":[1901,5670],"5672":[1901],"5675":[1901],"5677":[5678,1926],"5678":[5677,5679],"5679":[5678,5680],"5680":[5681,5679],"5681":[5680,5682],"5682":[5681,5683],"5683":[5684,5682],"5684":[5683,5686],"5686":[5684],"5687":[5688,1926],"5688":[5687,5689],"5689":[5688,5690],"5690":[5691,5689],"5691":[5690,5692],"5692":[5691,5693],"5693":[5694,5692],"5694":[5693,[5695,0,271]],"5695":[5694],"5696":[5697,1926],"5697":[5698,5696],"5698":[5697,5699],"5699":[5698,5700],"5700":[5701,5699],"5701":[5700,5702],"5702":[5703,5701],"5703":[5704,5702],"5704":[5705,5703],"5705":[5704,5706],"5706":[5707,5705],"5707":[5706,5708],"5708":[[5709,245,271],5707],"5709":[5710,5708],"5710":[5709],"5733":[5736,5734,3,5737],"5734":[5733,5735],"5735":[3,5734],"5736":[5733,[5738,0,43]],"5737":[5733,5739],"5738":[5736],"5739":[5737,[5740,0,43]],"5740":[5739],"5744":[355],"5847":[5849,355],"5848":[355,5850],"5849":[5847,5851,5850],"5850":[5849,5848],"5851":[5849],"5852":[356,5854],"5853":[356,5854],"5854":[5852,5855,5853],"5855":[5854,[5856,0,173]],"5856":[5855],"5857":[5866,5858,357,5867],"5858":[5859,5861,5857,5860],"5859":[5858],"5860":[5858],"5861":[5862,5858],"5862":[5863,5865,5861,5864],"5863":[5862],"5864":[5862],"5865":[5862],"5866":[5868,5857],"5867":[5857,5869],"5868":[5870,5866],"5869":[5867,5871],"5870":[5872,5868],"5871":[5869,5872],"5872":[5870,5871],"5938":[7699,5939],"5939":[5938,5940,5941],"5940":[5939,5946],"5941":[5939,5942,5944],"5942":[5941,5946,5943,7694],"5943":[5942],"5944":[5941,5945],"5945":[5946,5944],"5946":[5940,5942,[6476,191,217],5945],"5947":[6476],"5948":[115,3402,5293],"5982":[6049,5983,5986,6050],"5983":[2020,5982,5984],"5984":[5983,5985,6054],"5985":[5986,6056,5984,[6477,164,190]],"5986":[2056,7347,5982,5985],"5987":[[5989,200,0],2063,[5988,200,0],114],"5988":[5989,5987,6062,6059,2020],"5989":[5987,6063,5988],"6049":[5982,6051],"6050":[6052,5982],"6051":[6053,6049,6052],"6052":[6051,[4196,176,215],6050],"6053":[6051],"6054":[5984,[6055,0,190]],"6055":[6054],"6056":[6057,5985],"6057":[6056],"6059":[5988,6060],"6060":[6059,6061],"6061":[6062,6060],"6062":[5988,6061],"6063":[5989,6064],"6064":[6065,6063],"6065":[6064],"6473":[6475,150,6474],"6474":[6475,6473],"6475":[6473,6474],"6476":[5946,5947],"6535":[[6537,0,83],6536,150],"6536":[6535,180],"6540":[2520,6542],"6541":[6543,2520],"6542":[6544,6540],"6543":[6541,6545],"6544":[6542,6546],"6545":[6546,6543],"6546":[6544,6545],"6608":[6609,180,6610],"6609":[6611,6608],"6610":[6608,6611],"6611":[6613,6609,6616,6610,6612],"6612":[6611],"6613":[6614,6611],"6614":[6621,6615,6613,6616],"6615":[6614],"6616":[6614,6611,6626],"6617":[6618,1387],"6618":[6617,6619],"6619":[6620,6618,6621],"6620":[[6623,0,93],6619],"6621":[6619,6622,6614],"6622":[1387,6621],"6623":[6620],"6624":[6625,1730],"6625":[6626,[6627,0,88],6624],"6626":[6616,6625],"6627":[6625],"6628":[6634,6629,6631,6630,180],"6629":[6771,6628],"6630":[6628,6631],"6631":[6628,6630,6632],"6632":[[6633,0,86],6631],"6633":[6632],"6634":[6628,6635],"6635":[6636,6634],"6636":[6635],"6771":[6772,6773,6775,6629],"6772":[6776,6773,6771],"6773":[6772,6771],"6775":[6771,7350,3459],"6776":[1355,6772],"6777":[246,6780],"6778":[339,6780],"6779":[6780,3758],"6780":[6778,6777,6781,6779],"6781":[6780],"6934":[358,6935],"6935":[6934,6936],"6936":[6935,6937],"6937":[6936,[6938,0,118]],"6938":[6937],"6939":[6941,330],"6940":[6943,1141],"6941":[6939,6942,6945],"6942":[6944,6941,6943],"6943":[6942,6940,6946],"6944":[6942],"6945":[6941],"6946":[6943],"6947":[6949,3766,6948],"6948":[6947],"6949":[[6950,88,114],6947],"6951":[3766,6952],"6952":[6951],"6953":[6955,2871,6954],"6954":[6953,7457],"6955":[6956,6953],"6956":[6955],"7055":[7056,1743,7058],"7056":[7057,7059,7058,7055],"7057":[7059,7056],"7058":[7059,7056,7060,7055,1743],"7059":[7057,7060,7056,7058],"7060":[7059,[7061,118,144],7058],"7063":[7064,2865],"7064":[7063,7065],"7065":[[7066,0,125],7064],"7066":[7065],"7067":[2867,7068],"7068":[7069,7067],"7069":[7068],"7070":[1744,7071],"7071":[1744,7070],"7251":[12,1064,1071,1066,1108,707],"7334":[350],"7335":[7336,351],"7336":[7337,7335],"7337":[351,7336],"7338":[351],"7339":[7340,352],"7340":[7339],"7341":[7346,287],"7342":[10,7343],"7343":[7342,7345,7346,7344],"7344":[7343,7345,7346,7347],"7345":[7343,7344],"7346":[7343,7348,7344,7341],"7347":[7344,5986],"7348":[7349,7346],"7349":[7350,7348],"7350":[6775,7349],"7351":[[7352,0,148],2872],"7353":[1739],"7355":[7356,1739],"7356":[7357,7355],"7357":[7356],"7358":[7359,1740,7364,7363],"7359":[1740,7358,7365,7360],"7360":[7359,7365,7361],"7361":[7360,7366,7362],"7362":[7366,7363,7361,1740],"7363":[7358,7364,7362],"7364":[7365,7358,7367,7366,7363],"7365":[7359,7360,7367,7364,7366],"7366":[7365,7367,7364,7361,7362],"7367":[7365,7364,1740,7366],"7369":[1741],"7370":[7369],"7371":[7372,7374],"7372":[7373,7371,7375],"7373":[7372,7374],"7374":[7373,7371],"7375":[7372],"7423":[33],"7440":[7443,7448,[7441,0,163],1104,7442,7446],"7441":[7440],"7442":[7440],"7443":[7444,7440],"7444":[7445,1104,7443],"7445":[7444,1104],"7446":[7440,7447],"7447":[7446,1104],"7448":[7440],"7449":[1104],"7450":[7451,1104],"7451":[7450],"7452":[7453,1106],"7453":[7454,7452],"7454":[7453],"7455":[7456,701],"7456":[7458,7455,7459],"7457":[6954,7458],"7458":[7457,7456,7459],"7459":[7458,7456,7460],"7460":[7459,7462,7461],"7461":[7460,7462,7464],"7462":[7460,7461,7465],"7463":[4168,7464],"7464":[7461,7465,7463],"7465":[7462,7464,7469,[7466,0,152]],"7466":[7465,7469],"7467":[7468,1192],"7468":[7469,7467],"7469":[7465,7468,[7466,0,152]],"7470":[7471,4764],"7471":[7470,7472],"7472":[7473,7471,7475],"7473":[[7474,0,167],7476,7472],"7474":[7473],"7475":[7476,[7477,141,167],7472],"7476":[7473,7475],"7477":[7475],"7478":[7477],"7479":[7480,4764],"7480":[7479,7481,7482],"7481":[7480,7483,7482],"7482":[7481,7483,7480],"7483":[7481,7484,7482],"7484":[7483],"7680":[7681,7684,600],"7681":[7682,4155,7683,7684,7680],"7682":[530,7832,7683,7681],"7683":[7832,7833,7682,8537,7688,7681,7684],"7684":[7683,7681,8536,7685,7680,7686,730],"7685":[7687,7684],"7686":[7687,7684],"7687":[7685,7686],"7688":[7683,[7689,0,206]],"7690":[2020,7691],"7691":[7690,7692],"7692":[7693,7691],"7693":[7692],"7694":[5942],"7695":[7694],"7696":[7697,827,7698],"7697":[7696,7699,7698],"7698":[7697,7696,7699,978],"7699":[809,7697,5938,7698,7701,7700],"7700":[7699,7701,860],"7701":[7699,7700],"7714":[7751,7752,7750],"7750":[7714],"7783":[7784],"7784":[7783],"7824":[7825,576,7830],"7825":[7829,7827,7824,7826,7831],"7826":[7827,7825,3327,7831,7834],"7827":[7829,7828,7825,7826],"7828":[7829,7827],"7829":[2887,7828,7825,7827],"7830":[7824,7831,1116],"7831":[7825,7841,7826,7838,7830,7834,7837,7835,7832],"7832":[7831,530,7844,7833,7682,7683],"7833":[7834,7847,7832,7683,8537],"7834":[7826,7850,7831,7851,7833],"7835":[7831,7836],"7836":[7837,7839,7835],"7837":[7838,7840,7831,7836],"7838":[7840,7831,7837],"7839":[7840,7836],"7840":[7841,7838,7842,7839,7837],"7841":[7831,7842,7840],"7842":[7841,[7843,0,244],7840],"7844":[7845,7832],"7845":[7844,7846],"7846":[7845],"7847":[[7848,218,244],7833],"7850":[7834,7852],"7851":[7853,7834],"7852":[7850,7853],"7853":[7852,7851],"7854":[7855,2056],"7855":[7856,7854],"7856":[7855,7857],"7857":[7858,7860,7856],"7858":[7857,[7859,0,231]],"7859":[7858],"7860":[7865,7857],"7861":[7862],"7862":[7861,7863,7865],"7863":[7862],"7865":[7860,7862],"8167":[8177,8175,8166,8176,8174,8168],"8168":[8167,8174,8179,8173,8169],"8169":[8168,1219,8172],"8171":[8172,8555],"8172":[8173,8169,8171],"8173":[8174,8182,8183,8168,8172],"8174":[8175,8167,8168,8173],"8175":[8167,8174],"8176":[8167,8178],"8177":[8167,8178],"8178":[8177,8176],"8179":[8180,8168],"8180":[8179,8181],"8181":[8180],"8182":[8173,8184],"8183":[8185,8173],"8184":[8182,8185],"8185":[8184,8183],"8186":[8187,4271],"8187":[8186],"8191":[4054,8193],"8192":[8193,4055],"8193":[8191,8192],"8530":[8533,8531],"8531":[8530,8532],"8532":[8533,8531,8535],"8533":[8534,8530,8532],"8534":[4151,8533,575,8535],"8535":[8534,8532],"8536":[8537,7684,8540,8541],"8537":[7833,7683,8539,8536],"8538":[8546,8547,8539],"8539":[8538,8537,8545,8544,8540],"8540":[8539,8536,8541],"8541":[8540,8536,8542],"8542":[8541],"8544":[8553,8539,8548],"8545":[8550,8539,8549],"8546":[8552,8553,8538],"8547":[8551,8538,8550],"8548":[8553,8544,8549],"8549":[8550,8548,8545],"8550":[8551,8553,8547,8545,8549],"8551":[[8554,0,283],8547,8552,8550],"8552":[[8554,0,283],8551,8553,8546],"8553":[8546,8552,8550,8548,8544],"8554":[8552,8551],"8555":[8171,8556],"8556":[8555]},"towns":{"1":"Ithan","2":"Torneg","9":"Werbin","33":"Eder","35":"Karka-han","114":"Thuzal","180":"Andarum Ilami","574":"Nithal","589":"Tuzmer"}};
  // Gateways missing from the survey data (seen in game): Przeklety Zamek p.2 <-> komnata (Astratus). Live gate coordinates come from the game.
  // Przeklęta Strażnica p.2 -> Orla Grań (gate 4,3) lands on an isolated tower, so it is a trap when leaving p.2: leave via p.1 instead.
  RT_GRAPH.adj[5735]=(RT_GRAPH.adj[5735]||[]).filter(e=>(Array.isArray(e)?e[0]:e)!==3);
  RT_GRAPH.adj[3]=(RT_GRAPH.adj[3]||[]).filter(e=>(Array.isArray(e)?e[0]:e)!==5735);
  (RT_GRAPH.adj[3741]||(RT_GRAPH.adj[3741]=[])).push(3742);RT_GRAPH.adj[3742]=[3741];
  const RT_TOWNS={2:'Torneg',33:'Eder'};
  const RT_HEALERS={
    2:{name:'Kapłanka Aoife',steps:[/ulecz/]},
    // Etrefan: "Jestem ranna..." -> "Dalej" -> "Że słuchasz?! Nie zbliżaj się..."; costs 500 gold in game
    33:{name:'Szalony Etrefan',fee:true,steps:[/jestem ranna/,/^dalej$/,/sluchasz/]}
  };
  const RT_KEY='ABBY_E1_RETURN_V1:'+location.hostname;
  const MAIL_DEFAULT_NAMES=['Rotwokac','Abichuela','Abichia','Abichu','Abichan','Abibeba','Abichiu'];
  const rtCfg={afterDeath:true,healOnTown:false,townMap:0,allowFee:true,lootFilter:true,defend:true,mailGo:true,mailUnique:'',mailHeroic:'',mailNames:[...MAIL_DEFAULT_NAMES],mailAuto:true,potOn:true,potStacks:21,dcUrl:'',dcUser:'',dcOn:true,hcKey:'',pmTopic:'',deathPolicy:'wait2',dpv:2,backups:{}};
  try{
    const c=JSON.parse(localStorage.getItem(RT_KEY+':cfg')||'null');
    if(c&&typeof c==='object'){
      if(typeof c.afterDeath==='boolean')rtCfg.afterDeath=c.afterDeath;
      if(typeof c.healOnTown==='boolean')rtCfg.healOnTown=c.healOnTown;
      if(typeof c.allowFee==='boolean')rtCfg.allowFee=c.allowFee;
      if(typeof c.lootFilter==='boolean')rtCfg.lootFilter=c.lootFilter;
      if(typeof c.defend==='boolean')rtCfg.defend=c.defend;
      if(typeof c.mailGo==='boolean')rtCfg.mailGo=c.mailGo;
      if(typeof c.mailUnique==='string')rtCfg.mailUnique=c.mailUnique.slice(0,40);
      if(typeof c.mailHeroic==='string')rtCfg.mailHeroic=c.mailHeroic.slice(0,40);
      if(typeof c.mailAuto==='boolean')rtCfg.mailAuto=c.mailAuto;
      if(typeof c.potOn==='boolean')rtCfg.potOn=c.potOn;
      if(integer(c.potStacks)&&c.potStacks>=0&&c.potStacks<=60)rtCfg.potStacks=c.potStacks;
      if(typeof c.dcUrl==='string')rtCfg.dcUrl=c.dcUrl.trim().slice(0,200);
      if(typeof c.dcUser==='string'&&/^\d{5,25}$/.test(c.dcUser.trim()))rtCfg.dcUser=c.dcUser.trim();
      if(typeof c.dcOn==='boolean')rtCfg.dcOn=c.dcOn;
      if(typeof c.pmTopic==='string'&&/^[\w-]{12,60}$/.test(c.pmTopic.trim()))rtCfg.pmTopic=c.pmTopic.trim();
      if(typeof c.hcKey==='string'&&/^[\w-]{8,60}$/.test(c.hcKey.trim()))rtCfg.hcKey=c.hcKey.trim();
      if(Array.isArray(c.mailNames)){
        const a=c.mailNames.filter(x=>typeof x==='string'&&x.trim()&&x.length<=40).map(x=>x.trim()).slice(0,12);
        rtCfg.mailNames=a;
      }else if(typeof c.mailHeroic==='string'&&c.mailHeroic.trim()&&!MAIL_DEFAULT_NAMES.some(n=>n.toLowerCase()===c.mailHeroic.trim().toLowerCase())){
        rtCfg.mailNames=[c.mailHeroic.trim().slice(0,40),...MAIL_DEFAULT_NAMES];   // keep the old single recipient as the first name
      }
      if(integer(c.townMap)&&(c.townMap===0||RT_TOWNS[c.townMap]))rtCfg.townMap=c.townMap;
      if(c.dpv===2&&['off','wait2','backup'].includes(c.deathPolicy))rtCfg.deathPolicy=c.deathPolicy;
      if(c.backups&&typeof c.backups==='object')for(const [k,v] of Object.entries(c.backups))if(typeof v==='string'&&k.length<200&&v.length<200)rtCfg.backups[k]=v;
    }
  }catch{}
  // v.50: these three are fixed and no longer shown in the GUI.
  rtCfg.defend=true;rtCfg.lootFilter=true;rtCfg.healOnTown=false;
  // v.68: fixed as well and removed from the GUI: healer fee allowed, nearest town, walk to the mailbox on Town trips.
  rtCfg.allowFee=true;rtCfg.townMap=0;rtCfg.mailGo=true;
  const rt={phase:'IDLE',kind:null,stage:null,hero:null,target:0,town:0,startedAt:0,stageAt:0,msg:'Idle',
    lastKey:'',progressAt:0,lastMap:null,readyAt:0,moveAt:0,gateTried:new Set(),destTried:new Set(),
    stableKey:'',stableAt:0,deadSeen:false,lastRunningAt:0,loaded:false,healerMap:0,arriveAt:0,token:0,heal:null};
  const rtActive=()=>rt.phase==='RUN';
  const rtTargetMap=()=>planningMode==='circuit'?groupMap():CFG.map;
  const rtPendingKey=()=>RT_KEY+':pending:'+String(E()?.hero?.d?.account??'')+':'+heroId();
  const rtCheb=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
  const rtNorm=s=>String(s??'').replace(/<[^>]*>/g,' ').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ł/g,'l').replace(/\s+/g,' ').trim().toLowerCase();
  function rtSaveCfg(){try{localStorage.setItem(RT_KEY+':cfg',JSON.stringify(rtCfg));}catch{}}
  const chain={on:false,step:'',auto:false,daily:false};
  function rtSave(){
    try{
      if(rt.phase==='RUN')localStorage.setItem(rtPendingKey(),JSON.stringify({v:2,kind:rt.kind,stage:rt.stage,target:rt.target,town:rt.town,at:rt.startedAt,dc:rt.dc===true?1:0,mr:(chain.on&&rt.kind==='TOWN')?1:0,ma:(chain.on&&chain.daily)?2:(chain.on&&chain.auto)?1:0}));
      else localStorage.removeItem(rtPendingKey());
    }catch{}
  }
  function rtResetTravel(){
    rt.lastKey='';rt.progressAt=now();rt.lastMap=null;rt.readyAt=0;rt.moveAt=0;rt.gateTried=new Set();rt.destTried=new Set();
    rt.stableKey='';rt.healerMap=0;rt.arriveAt=0;rt.token++;
    rt.heal={phase:'START',step:0,attempts:0,busy:false,started:0,sentAt:0,npc:0,command:null,ok:false,retry:false,note:'',closeAt:0};
    rt.pot=null;
  }
  function rtStage(stage){rt.stage=stage;rt.stageAt=now();rtResetTravel();rtSave();log('RETURN_STAGE',{kind:rt.kind,stage});}
  function rtBegin(kind,stage,extra={}){
    if(rt.phase==='RUN')return false;
    rt.phase='RUN';rt.kind=kind;rt.stage=stage;rt.hero=heroId();rt.target=extra.target||rtTargetMap();rt.town=extra.town||0;
    rt.startedAt=extra.at||now();rt.stageAt=now();rt.dc=false;rt.noStrip=false;rtResetTravel();rtSave();
    log('RETURN_BEGIN',{kind,stage,target:rt.target,town:rt.town});return true;
  }
  // "Mail run": Town -> mailbox -> send items -> Back to E1, as one button.
  function chainOff(why){
    const was={on:chain.on,auto:chain.auto,step:chain.step};
    if(chain.on)log('MAILRUN_END',{why:String(why||'').slice(0,160),step:chain.step});
    // An unattended run must never leave the hero standing in town: after a failure on the way, walk back to the E1.
    const text=String(why||'');
    if(was.on&&was.step!=='BACK'&&!/^(Cancelled|Stopped by you)/.test(text)&&!/Manual movement/.test(text)){
      try{maNote('Ended early: '+text,true);}catch{}
      setTimeout(()=>{try{if(rt.phase!=='RUN'&&!chain.on&&mapId()!==rtTargetMap())rtReturnNow(rtCfg.potOn!==false&&rtPotTarget()>0&&!!RT_POTION_NPC[mapId()]&&!schedHeroDead());}catch{}},800);
    }
    chain.on=false;chain.step='';chain.auto=false;chain.daily=false;
  }
  function rtEnd(msg){
    rt.phase='IDLE';rt.stage=null;rt.kind=null;rt.msg=msg;rt.token++;rtSave();log('RETURN_END',{msg});
    if(chain.on&&!/^At the mailbox/.test(String(msg)))chainOff(msg);
  }
  function rtHold(msg){rt.phase='HOLD';rt.msg=msg;rt.token++;rtSave();log('RETURN_HOLD',{msg});chainOff(msg);try{issueAttention(msg);}catch{}}

  // ---- graph ----
  function rtLevel(){return Number(E()?.hero?.d?.lvl);}
  function rtLevelOk(min,max,lvl){return (!min||lvl>=min)&&(!max||lvl<=max);}
  function rtRoute(from,to){
    if(from===to)return [from];
    const lvl=rtLevel(),prev=new Map([[from,null]]),queue=[from];
    for(let i=0;i<queue.length;i++){
      const u=queue[i];
      for(const e of RT_GRAPH.adj[u]||[]){
        const v=Array.isArray(e)?e[0]:e;
        if(prev.has(v))continue;
        if(Array.isArray(e)&&!rtLevelOk(e[1],e[2],lvl))continue;
        prev.set(v,u);
        if(v===to){const path=[v];for(let p=u;p!==null;p=prev.get(p))path.push(p);return path.reverse();}
        queue.push(v);
      }
    }
    return null;
  }
  function rtNearest(candidates){
    const from=mapId();let best=0,bestLen=Infinity;
    for(const id of candidates){const r=rtRoute(from,Number(id));if(r&&r.length<bestLen){bestLen=r.length;best=Number(id);}}
    return best;
  }
  function rtPickTown(){
    if(rtCfg.townMap){return rtRoute(mapId(),rtCfg.townMap)?rtCfg.townMap:0;}
    return rtNearest(Object.keys(RT_TOWNS));
  }
  function rtGates(){
    try{
      const list=E()?.map?.gateways?.getList?.();
      if(!Array.isArray(list))return [];
      return list.map(g=>({to:Number(g?.d?.id),x:Number(g?.d?.x??g?.rx),y:Number(g?.d?.y??g?.ry),lvl:Number(g?.d?.lvl)||0,key:g?.d?.key??0}))
        .filter(g=>integer(g.to)&&integer(g.x)&&integer(g.y));
    }catch{return [];}
  }
  function rtGateLevelOk(g,lvl){
    const n=g.lvl,min=n>=65536?n%65536:n,max=n>=65536?(Math.floor(n/65536)===1000?0:Math.floor(n/65536)):0;
    return rtLevelOk(min,max,lvl);
  }

  // ---- walking ----
  // One native request, then inspect the road it produced. Any road that would cross a gateway
  // other than its destination is cancelled, so a path can never leave the map by accident.
  function rtRoadCrossing(road,gateKeys){
    const here=pos();
    if(!Array.isArray(road))return null;
    for(let i=1;i<road.length;i++){
      const x=Number(road[i]?.x),y=Number(road[i]?.y);
      if(x===here.x&&y===here.y)continue;
      if(gateKeys.has(x+','+y))return {x,y};
    }
    return null;
  }
  function rtBfs(goal,gateKeys,diag){
    const e=E(),col=e?.map?.col;
    if(typeof col?.check!=='function')return null;
    const d=e.map?.d||{},W=Number(d.x||d.w||d.width)||300,H=Number(d.y||d.h||d.height)||300,s=pos();
    const k=(x,y)=>y*1024+x,prev=new Map([[k(s.x,s.y),null]]),q=[[s.x,s.y]];
    let found=null;
    for(let i=0;i<q.length&&q.length<200000;i++){
      const [x,y]=q[i];
      if(Math.abs(x-goal.x)<=0&&Math.abs(y-goal.y)<=0){found=[x,y];break;}
      for(const [dx,dy] of (diag?[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1]])){
        const nx=x+dx,ny=y+dy;
        if(nx<0||ny<0||nx>=W||ny>=H||prev.has(k(nx,ny)))continue;
        const isGoal=nx===goal.x&&ny===goal.y;
        if(!isGoal&&gateKeys.has(nx+','+ny))continue;
        let c;try{c=col.check(nx,ny);}catch{continue;}
        if(c&&!isGoal)continue;
        prev.set(k(nx,ny),[x,y]);q.push([nx,ny]);
      }
    }
    if(!found)return null;
    const out=[];let c=found;
    while(c){out.push({x:c[0],y:c[1]});c=prev.get(k(c[0],c[1]));}
    return out.reverse();
  }
  function rtWalkTo(goal,allGates,destTo){
    const h=E()?.hero;
    if(typeof h?.autoGoTo!=='function')return 'NO_AUTOGOTO';
    const gateKeys=new Set(allGates.filter(g=>destTo===undefined||g.to!==destTo).map(g=>g.x+','+g.y));
    const go=(target,gk=gateKeys)=>{
      const before=h.autoPath;
      try{h.autoGoTo(target,false);}catch{return {r:'CALL_FAILED'};}
      const path=h.autoPath;
      if(!path||typeof path.count!=='function'||path.count()<=0||(path===before&&before.count?.()===0))return {r:'NO_PATH'};
      const bad=rtRoadCrossing(path.road,gk);
      if(bad){const tiles=Array.isArray(path.road)?path.road.slice(0,8).map(q=>q.x+','+q.y).join(' '):null;try{path.clear?.();}catch{}return {r:'UNSAFE_ROAD',bad,len:tiles?tiles.split(' ').length:0,tiles};}
      return {r:'OK'};
    };
    const first=go(goal);
    if(first.r!=='UNSAFE_ROAD')return first.r;
    // Standing on a gate tile whose only way out crosses the NEIGHBOURING tile of the same gate strip (e.g. arriving through a
    // 2-tile gate at the map edge): allow crossing tiles that lead to the same map as ours, once per trip and tile.
    try{
      const hp=pos(),hg=allGates.filter(g=>g.x===hp.x&&g.y===hp.y&&(destTo===undefined||g.to!==destTo));
      if(hg.length){
        const stripTo=new Set(hg.map(g=>g.to)),sk=rt.startedAt+':'+mapId()+':'+hp.x+','+hp.y;
        rt.stripTried=rt.stripTried||new Set();
        if(!rt.stripTried.has(sk)&&!rt.noStrip){
          rt.stripTried.add(sk);
          const gk2=new Set(allGates.filter(g=>(destTo===undefined||g.to!==destTo)&&!stripTo.has(g.to)).map(g=>g.x+','+g.y));
          const route2=rtBfs(goal,gk2,false);
          log('RETURN_STRIP_EXIT',{from:hp,strip:[...stripTo],bfs:route2?route2.length:null,path:route2?route2.slice(0,10).map(q=>q.x+','+q.y).join(' '):null});
          if(route2&&route2.length>=2){
            let run2=1;
            while(run2+1<route2.length&&(route2[run2+1].x-route2[run2].x===route2[1].x-route2[0].x)&&(route2[run2+1].y-route2[run2].y===route2[1].y-route2[0].y))run2++;
            for(let i=run2;i>=1;i=i>6?i-3:i-1){
              const r=go(route2[i],gk2);
              if(r.r==='OK'){log('RETURN_STRIP_STEP',{to:route2[i],idx:i});return 'OK';}
            }
          }
        }
      }
    }catch(e){log('RETURN_STRIP_ERROR',{e:String(e?.message||e)});}
    // Own safe route: BFS around foreign gates, then walk to the farthest waypoint whose native road stays safe.
    let route=rtBfs(goal,gateKeys,false),usedDiag=false;
    if(!route){route=rtBfs(goal,gateKeys,true);usedDiag=!!route;}
    let grid=null;
    try{
      const col=E().map.col,p0=pos(),rows=[];
      for(let yy=p0.y-6;yy<=p0.y+6;yy++){let r='';for(let xx=p0.x-12;xx<=p0.x+12;xx++){
        r+=(xx===p0.x&&yy===p0.y)?'@':gateKeys.has(xx+','+yy)?'G':(xx<0||yy<0)?'#':(col.check(xx,yy)?'#':'.');}
        rows.push(r);}
      grid=rows.join('|');
    }catch{}
    log('RETURN_DETOUR',{crossed:first.bad,road:first.tiles,diag:usedDiag,bfs:route?route.length:null,path:route?route.slice(0,14).map(q=>q.x+','+q.y).join(' '):null,grid,mapD:(()=>{try{return JSON.stringify(E().map.d).slice(0,160);}catch{return null;}})()});
    if(!route||route.length<2)return 'UNSAFE_ROAD';
    // The native pathfinder moves in 4 directions and breaks ties through foreign gates, so only walk straight runs / single steps.
    let run=1;
    while(run+1<route.length&&(route[run+1].x-route[run].x===route[1].x-route[0].x)&&(route[run+1].y-route[run].y===route[1].y-route[0].y))run++;
    const tries=[];
    for(let i=run;i>=1;i=i>6?i-3:i-1)tries.push(i);
    for(const i of tries){
      const r=go(route[i]);
      if(r.r!=='OK'&&i<=2)log('RETURN_DETOUR_FAIL',{idx:i,to:route[i],r:r.r,bad:r.bad,road:r.tiles});
      if(r.r==='OK'){log('RETURN_DETOUR_STEP',{to:route[i],idx:i});return 'OK';}
    }
    return 'UNSAFE_ROAD';
  }
  function rtMoving(){
    const e=E(),h=e?.hero;
    return Number(h?.autoPath?.count?.()||0)>0||Number(e?.stepsToSend?.steps?.length||0)>0||!!e?.inputParser?.getMoveDirection?.();
  }
  // NPC doors: maps connected through an NPC (type 6) instead of a gateway. Keyed "from>to".
  const RT_DOORS={'3741>3742':{npc:191519,name:'Przeklety Zamek - komnata'}};
  function rtFindNpcById(id){
    try{
      for(const n of Array.from(E()?.npcs?.getDrawableList?.()||[])){
        const nid=Number(n.getId?.()??n.d?.id);
        if(nid===id){const x=Number(n.getX?.()??n.d?.x),y=Number(n.getY?.()??n.d?.y);if(integer(x)&&integer(y))return {id,x,y};}
      }
    }catch{}
    return null;
  }
  function rtDoorTalk(D,id,command){
    const token=++rt.token;
    if(typeof PAGE._g!=='function'){D.failed='game request API unavailable';return;}
    D.busy=true;D.sentAt=now();D.steps++;
    const query='talk&id='+encodeURIComponent(id)+(command===null?'':'&c='+encodeURIComponent(command));
    log('RETURN_DOOR_REQUEST',{query});
    const timer=setTimeout(()=>{if(rt.token===token&&D.busy){D.busy=false;D.failed='door did not answer';}},12000);
    try{
      PAGE._g(query,r=>{
        if(rt.token!==token||!D.busy)return;
        clearTimeout(timer);D.busy=false;
        const d=r&&Array.isArray(r.d)?r.d:null;
        log('RETURN_DOOR_REPLY',{e:r?.e,t:r?.t,d:d?d.slice(0,30):null});
        D.next=null;
        if(!d||d.length%3!==0)return;
        for(let i=0;i<d.length;i+=3){
          const flags=Number(d[i]),text=rtNorm(d[i+1]),c=d[i+2];
          if(!(flags&2)||typeof c!=='string'||!/^\d+(?:\.\d+)+$/.test(c))continue;
          if(/(zakoncz|zegnaj|do widzenia|nie |anuluj)/.test(text))continue;
          D.next=c;break;
        }
      });
    }catch(e){clearTimeout(timer);D.busy=false;D.failed='door request failed';}
  }
  function rtDoorStep(def){
    const t=now(),here=mapId();
    if(!rt.door||rt.door.map!==here){rt.door={map:here,busy:false,steps:0,next:undefined,failed:null,sentAt:0};}
    const D=rt.door;
    if(D.failed)return 'ERR:'+D.failed+' ('+def.name+')';
    if(D.busy)return 'WAIT';
    const n=rtFindNpcById(def.npc);
    if(!n)return t-rt.progressAt>20000?'ERR:Door NPC '+def.npc+' not found on map '+here:'WAIT';
    if(rtCheb(pos(),n)<=1){
      // Walk-on door: stepping onto the NPC's own tile opens it.
      if(rtMoving())return 'WAIT';
      if(t-rt.moveAt<2500)return 'WAIT';
      if(D.steps>=6)return 'ERR:Could not step onto the door NPC';
      D.steps++;rt.moveAt=t;
      const r=rtWalkTo({x:n.x,y:n.y},rtGates());
      log('RETURN_DOOR_STEP',{from:pos(),to:{x:n.x,y:n.y},result:r,n:D.steps});
      return 'WAIT';
    }
    if(rtMoving())return 'MOVING:1';
    const goals=rtHealerNeighbours(n).filter(c=>!rt.destTried.has(c.x+','+c.y));
    if(!goals.length)return 'ERR:No free tile next to the door NPC';
    const r=rtWalkTo(goals[0],rtGates());rt.moveAt=t;
    if(r!=='OK')rt.destTried.add(goals[0].x+','+goals[0].y);
    return 'WAIT';
  }
  // The normal "Zakończ rozmowę" click found nothing for 8 s: try Escape, and release a stale dialogue lock when no window is visible.
  function rtForceCloseDialogue(open){
    const e=E();
    const snap={open,lock:Array.isArray(e?.lock?.list)?e.lock.list.slice(0,8):null,
      win:!!document.querySelector('.dialogue-window'),vis:!!document.querySelector('.dialogue-window.is-open'),
      text:String(document.querySelector('.dialogue-window')?.textContent||'').replace(/\s+/g,' ').slice(0,200)};
    try{
      const w=document.querySelector('.dialogue-window.is-open');
      if(w){snap.hidden=getComputedStyle(w).visibility==='hidden'||!!w.closest('.interface-layer > *')&&getComputedStyle(w).visibility!=='visible';
        snap.answers=Array.from(w.querySelectorAll('.dialogue-window-answer')).map(a=>a.className.replace('dialogue-window-answer answer ','')+':'+String(a.textContent||'').trim().slice(0,30));
        const x=w.querySelector('.line_exit');if(x){rtPress(x);x.click();}}
      snap.liteHiding=document.documentElement.getAttribute('data-abby-lite-panels')==='on';
    }catch{}
    try{for(const t of ['keydown','keyup'])document.dispatchEvent(new KeyboardEvent(t,{key:'Escape',code:'Escape',keyCode:27,which:27,bubbles:true}));}catch{}
    try{
      if(!snap.vis&&open>20000&&Array.isArray(e?.lock?.list)&&e.lock.list.includes('npcdialog')&&typeof e.lock.remove==='function'){
        e.lock.remove('npcdialog');snap.lockRemoved=true;
      }
    }catch{}
    log('RETURN_DIALOGUE_FORCE_CLOSE',snap);
  }
  function rtTravel(goal){
    const t=now(),here=mapId(),p=pos();
    if(here!==rt.lastMap){rt.lastMap=here;rt.readyAt=t+1200;rt.gateTried=new Set();rt.destTried=new Set();rt.moveAt=0;rt.progressAt=t;rt.gateRetries=0;}
    const key=here+':'+p.x+','+p.y;
    if(key!==rt.lastKey){rt.lastKey=key;rt.progressAt=t;}
    if(t<rt.readyAt)return 'WAIT';
    if(rtDialogueOpen()){
      if(!rt.dlgSince)rt.dlgSince=t;
      const open=t-rt.dlgSince;
      rtCloseDialogue();
      if(open>8000&&t-(rt.dlgEsc||0)>4000){rt.dlgEsc=t;rtForceCloseDialogue(open);}
      if(open>90000)return 'ERR:A dialogue window stays open and cannot be closed; close it by hand';
      rt.progressAt=t;return 'WAIT';
    }
    rt.dlgSince=0;
    if(t-rt.progressAt>45000)return 'ERR:No movement for 45 seconds on map '+here+' ('+p.x+','+p.y+')';
    const path=rtRoute(here,goal);
    if(!path)return 'ERR:No verified route from map '+here+' to map '+goal;
    if(rtMoving())return 'MOVING:'+path.length;
    if(t-rt.moveAt<1200)return 'WAIT';
    const next=path[1],lvl=rtLevel(),all=rtGates();
    if(RT_DOORS[here+'>'+next])return rtDoorStep(RT_DOORS[here+'>'+next]);
    const options=all.filter(g=>g.to===next&&!g.key&&rtGateLevelOk(g,lvl)&&!rt.gateTried.has(g.x+','+g.y))
      .sort((a,b)=>rtCheb(a,p)-rtCheb(b,p));
    if(!options.length){
      // Every candidate was rejected once (e.g. a road not computed yet at high ping): retry a few times before giving up.
      if(rt.gateTried.size&&(rt.gateRetries=(rt.gateRetries||0)+1)<=4){rt.gateTried=new Set();rt.moveAt=t+2500;return 'WAIT';}
      log('RETURN_NO_EXIT',{map:here,next,lvl,gates:all.map(g=>g.to+'@'+g.x+','+g.y+(g.key?' key':'')+' lvl'+g.lvl+(rtGateLevelOk(g,lvl)?'':' LVL_NO'))});
      return 'ERR:No usable exit on map '+here+' towards map '+next;
    }
    // Standing on the exit tile itself (we arrived through it, or stopped on it): the game only fires a gateway on a step onto it,
    // so step off to a free neighbour first; the next pass then walks back onto the exit.
    const onGate=options.find(o=>o.x===p.x&&o.y===p.y);
    if(onGate){
      const off=rtHealerNeighbours({x:p.x,y:p.y}).filter(c=>!rt.destTried.has('off:'+c.x+','+c.y))[0];
      if(off){
        rt.destTried.add('off:'+off.x+','+off.y);
        const r0=rtWalkTo(off,all);rt.moveAt=t;
        log('RETURN_STEP_OFF_GATE',{from:p,to:off,result:r0});
        return 'WAIT';
      }
    }
    const g=options[0],r=rtWalkTo({x:g.x,y:g.y},all,g.to);
    rt.moveAt=t;
    if(r!=='OK'){rt.gateTried.add(g.x+','+g.y);log('RETURN_GATE_REJECTED',{map:here,to:next,x:g.x,y:g.y,result:r});return 'WAIT';}
    return 'MOVING:'+path.length;
  }
  function rtFreeTile(q,gateKeys){
    try{
      if(!integer(q.x)||!integer(q.y)||q.x<0||q.y<0)return false;
      if(E()?.map?.col?.check?.(q.x,q.y))return false;
      if(gateKeys.has(q.x+','+q.y))return false;
      if(npcList().some(n=>same(npcPos(n),q)))return false;
      return true;
    }catch{return false;}
  }
  function rtDestinations(){
    const p=pos(),out=[];
    if(state.home&&safeTile(state.home))out.push({x:state.home.x,y:state.home.y});
    if(!state.afkMovement){
      const extra=[];
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
        if(!dx&&!dy)continue;
        const q={x:CFG.spawn.x+dx,y:CFG.spawn.y+dy};
        if(safeTile(q)&&!out.some(o=>same(o,q)))extra.push(q);
      }
      extra.sort((a,b)=>rtCheb(a,p)-rtCheb(b,p));out.push(...extra);
    }
    return out;
  }
  function rtArrive(){
    const t=now(),p=pos();
    if(planningMode==='circuit')return rtEnd('Back on the E1 map; E1 auto-resume takes over');
    const onCamp=state.afkMovement?(same(p,state.home)||same(p,state.away)):safeTile(p);
    if(onCamp&&!rtMoving())return rtEnd('Back at the E1 camp; E1 auto-resume takes over');
    const key=mapId()+':'+p.x+','+p.y;
    if(key!==rt.lastKey){rt.lastKey=key;rt.progressAt=t;}
    if(t-rt.progressAt>45000)return rtHold('Could not reach a camp tile next to the spawn');
    if(rtMoving()){rt.msg='Walking to the camp tile';return;}
    if(t-rt.moveAt<1200)return;
    const goals=rtDestinations().filter(c=>!rt.destTried.has(c.x+','+c.y));
    if(!goals.length)return rtEnd('On the E1 map, but no safe tile next to the spawn is free; position manually');
    const r=rtWalkTo(goals[0],rtGates());rt.moveAt=t;
    if(r!=='OK'){rt.destTried.add(goals[0].x+','+goals[0].y);return;}
    rt.msg='Walking to the camp tile';
  }

  // ---- healer ----
  function rtVitals(){
    const d=E()?.hero?.d;
    for(const s of [d?.warrior_stats,d]){const hp=Number(s?.hp),mx=Number(s?.maxhp);if(Number.isFinite(hp)&&Number.isFinite(mx)&&mx>0&&hp>=0&&hp<=mx)return {hp,mx};}
    return null;
  }
  function rtFindHealer(def){
    try{
      const rows=Array.from(E()?.npcs?.getDrawableList?.()||[]).filter(n=>rtNorm(n.getNick?.()??n.d?.nick)===rtNorm(def.name));
      if(rows.length!==1)return null;
      const n=rows[0],id=Number(n.getId?.()??n.d?.id),x=Number(n.getX?.()??n.d?.x),y=Number(n.getY?.()??n.d?.y);
      return integer(id)&&id>0&&integer(x)&&integer(y)?{id,x,y}:null;
    }catch{return null;}
  }
  function rtDialogueOpen(){
    const l=E()?.lock?.list;
    return !!document.querySelector('.dialogue-window.is-open')||(Array.isArray(l)&&l.includes('npcdialog'));
  }
  // Clicks the dialogue's own "Zakończ rozmowę" entry, exactly like pressing it by hand.
  // Real mouse-event sequence: works on elements hidden by visibility:hidden (e.g. another addon hiding panels), where plain .click() may be ignored.
  function rtPress(el){
    try{
      for(const t of ['pointerdown','mousedown','pointerup','mouseup','click'])
        el.dispatchEvent(new (PAGE.MouseEvent||MouseEvent)(t,{bubbles:true,cancelable:true,button:0}));
      return true;
    }catch{return false;}
  }
  function rtCloseDialogue(){
    try{
      const root=document.querySelector('.dialogue-window.is-open')||document.querySelector('.dialogue-window');
      if(!root)return false;
      const ex=root.querySelector('.dialogue-window-answer.line_exit, .line_exit');
      if(ex){ex.click();rtPress(ex);return true;}
      let best=null;
      for(const n of root.querySelectorAll('*')){
        if(rtNorm(n.textContent)==='zakoncz rozmowe'&&(!best||n.querySelectorAll('*').length<best.querySelectorAll('*').length))best=n;
      }
      if(best){best.click();return true;}
      let bye=null;
      for(const n of root.querySelectorAll('*')){
        const tx=rtNorm(n.textContent);
        if(tx&&tx.length<140&&/(zegnaj|do widzenia|na razie|dowidzenia)/.test(tx)&&(!bye||n.querySelectorAll('*').length<bye.querySelectorAll('*').length))bye=n;
      }
      if(bye){bye.click();return true;}
      const x=root.querySelector('.close-button, .close, [class*="close"]')||document.querySelector('.dialogue-window .close-button, .dialogue-window [class*="close"]');
      if(x){x.click();return true;}
    }catch{}
    return false;
  }
  // Each dialogue step is answered with exactly one option whose text matches that step's pattern.
  function rtHealOption(d,npcId,re){
    if(!Array.isArray(d)||d.length===0||d.length%3!==0)return {error:'dialogue data missing or incomplete'};
    for(let i=0;i<d.length;i+=3)if(Number(d[i])===0&&String(d[i+2])!==String(npcId))return {error:'dialogue belongs to another NPC'};
    const found=[];
    for(let i=0;i<d.length;i+=3){
      const flags=Number(d[i]),text=rtNorm(d[i+1]),c=d[i+2];
      if(!(flags&2)||(flags&(4|8|16|64|65536))||typeof c!=='string'||!/^\d+(?:\.\d+)+$/.test(c))continue;
      if(re.test(text))found.push({text,c});
    }
    if(found.length!==1)return {error:found.length?'several matching options':'expected dialogue option not found'};
    return {command:found[0].c};
  }
  function rtAfterHeal(note){
    rt.msg=note;log('RETURN_HEAL_DONE',{note});
    if(rt.kind==='DEATH'){
      let act='GO';try{act=dpAfterHeal();}catch{}
      if(act==='PAUSE')return rtEnd('Waiting 1 hour after repeated deaths; the bot returns to E1 by itself');
      if(act==='FAIL')return rtHold('Could not switch to the backup E1');
      return rtStage('TO_E1');
    }
    if(rt.kind==='TOWN'&&(rtCfg.mailGo||chain.on)&&RT_TOWNS[mapId()])return rtStage('TO_MAIL');
    return rtEnd(note);
  }
  function rtHealerNeighbours(n){
    const gateKeys=new Set(rtGates().map(g=>g.x+','+g.y)),out=[];
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
      if(!dx&&!dy)continue;
      const q={x:n.x+dx,y:n.y+dy};
      if(rtFreeTile(q,gateKeys))out.push(q);
    }
    const p=pos();out.sort((a,b)=>rtCheb(a,p)-rtCheb(b,p));return out;
  }
  function rtToHealer(){
    const t=now(),here=mapId();
    if(!rt.healerMap){
      rt.healerMap=RT_HEALERS[here]?here:rtNearest(Object.keys(RT_HEALERS));
      if(!rt.healerMap)return rtAfterHeal('No route to a healer; continuing without healing');
    }
    if(here!==rt.healerMap){
      const r=rtTravel(rt.healerMap);
      if(r.startsWith('ERR:'))return rtAfterHeal(r.slice(4)+'; continuing without healing');
      rt.msg='Going to the healer ('+RT_TOWNS[rt.healerMap]+')';return;
    }
    const n=rtFindHealer(RT_HEALERS[here]);
    if(!n){
      if(t-rt.stageAt>8000)return rtAfterHeal('Healer not found; continuing without healing');
      rt.msg='Looking for the healer';return;
    }
    if(rtCheb(pos(),n)<=1&&!rtMoving()){
      if(!rt.arriveAt)rt.arriveAt=t;
      if(t-rt.arriveAt>=500)return rtStage('HEALING');
      rt.msg='At the healer';return;
    }
    rt.arriveAt=0;
    const key=here+':'+pos().x+','+pos().y;
    if(key!==rt.lastKey){rt.lastKey=key;rt.progressAt=t;}
    if(t-rt.progressAt>45000)return rtAfterHeal('Could not reach the healer; continuing without healing');
    if(rtMoving()){rt.msg='Walking to the healer';return;}
    if(t-rt.moveAt<1200)return;
    const goals=rtHealerNeighbours(n).filter(c=>!rt.destTried.has(c.x+','+c.y));
    if(!goals.length)return rtAfterHeal('No free tile next to the healer; continuing without healing');
    const r=rtWalkTo(goals[0],rtGates());rt.moveAt=t;
    if(r!=='OK')rt.destTried.add(goals[0].x+','+goals[0].y);else rt.msg='Walking to the healer';
  }
  function rtHealContext(){
    const n=rtFindHealer(RT_HEALERS[mapId()]||{name:''});
    return heroId()===rt.hero&&!schedHeroDead()&&!!n&&n.id===rt.heal.npc&&rtCheb(pos(),n)<=1;
  }
  function rtSendTalk(command){
    const H=rt.heal,token=++rt.token;
    if(typeof PAGE._g!=='function'){H.ok=false;H.note='game request API unavailable';H.phase='CLOSE';H.closeAt=now();return;}
    H.busy=true;H.sentAt=now();
    const query='talk&id='+encodeURIComponent(H.npc)+(command===null?'':'&c='+encodeURIComponent(command));
    log('RETURN_HEAL_REQUEST',{query});
    const timer=setTimeout(()=>{
      if(rt.token!==token||!H.busy)return;
      H.busy=false;H.ok=false;H.retry=false;H.note='healer did not answer';H.phase='CLOSE';H.closeAt=now();
    },12000);
    try{
      PAGE._g(query,r=>{
        if(rt.token!==token||!H.busy)return;
        clearTimeout(timer);H.busy=false;
        if(rt.phase!=='RUN'||rt.stage!=='HEALING')return;
        if(!rtHealContext()){H.ok=false;H.retry=false;H.note='game state changed during healing';H.phase='CLOSE';H.closeAt=now();return;}
        if(!r||typeof r!=='object'||r.e!=='ok'||r.error||r.alert||r.alert2||['stop','reload','force_reload'].includes(r.t)){
          H.ok=false;H.retry=false;H.note='healer request rejected';H.phase='CLOSE';H.closeAt=now();return;
        }
        const steps=(RT_HEALERS[mapId()]||{}).steps||[];
        if(command!==null)H.step++;
        if(H.step<steps.length){
          const o=rtHealOption(r.d,H.npc,steps[H.step]);
          if(o.error){H.ok=false;H.retry=false;H.note=o.error;H.phase='CLOSE';H.closeAt=now();log('RETURN_HEAL_OPTIONS',{error:o.error,step:H.step,dialogue:Array.isArray(r.d)?r.d.slice(0,60):null});return;}
          H.command=o.command;H.phase='CHOOSE';
        }else{H.phase='VERIFY';H.sentAt=now();}
      });
    }catch(e){clearTimeout(timer);H.busy=false;H.ok=false;H.retry=false;H.note='healer request failed';H.phase='CLOSE';H.closeAt=now();}
  }
  function rtHeal(){
    const t=now(),H=rt.heal,v=rtVitals();
    if(!H.started)H.started=t;
    if(t-H.started>60000){H.busy=false;rt.token++;rtCloseDialogue();return rtAfterHeal('Healing timed out; continuing');}
    if(H.busy){rt.msg='Talking to the healer';return;}
    if(H.phase==='START'){
      if(v&&v.hp>=v.mx*0.98)return rtAfterHeal('HP already full; no healing needed');
      const n=rtFindHealer(RT_HEALERS[mapId()]||{name:''});
      if(!n||rtCheb(pos(),n)>1)return rtAfterHeal('Healer not found or too far; continuing without healing');
      if(RT_HEALERS[mapId()]?.fee&&!rtCfg.allowFee)return rtAfterHeal('This healer charges gold and paying is switched off; continuing without healing');
      H.npc=n.id;H.attempts++;H.step=0;H.phase='TALK';rt.msg='Talking to the healer';return;
    }
    if(H.phase==='TALK'){rtSendTalk(null);return;}
    if(H.phase==='CHOOSE'){rt.msg='Choosing the heal option';rtSendTalk(H.command);return;}
    if(H.phase==='VERIFY'){
      if(v&&v.hp>=v.mx*0.98){H.ok=true;H.note='Healed to full HP';H.phase='CLOSE';H.closeAt=t;return;}
      if(t-H.sentAt>8000){H.ok=false;H.retry=H.attempts<2;H.note='HP did not rise after the heal';H.phase='CLOSE';H.closeAt=t;return;}
      rt.msg='Waiting for the heal';return;
    }
    if(H.phase==='CLOSE'){
      if(!rtDialogueOpen()||t-H.closeAt>4000){
        if(H.retry){H.retry=false;H.phase='START';return;}
        return rtAfterHeal(H.ok?H.note:H.note+'; continuing');
      }
      if(t-(H.lastClose||0)>700){H.lastClose=t;rtCloseDialogue();}
      rt.msg='Closing the dialogue';return;
    }
    return rtAfterHeal('Unknown healing phase; continuing');
  }

  // ---- gating ----
  function rtBlocker(allowOwnDialogue,ignoreLock){
    const e=E(),h=e?.hero;
    if(!h?.d||!e?.map?.d)return 'game objects unavailable';
    // tickSuccess is false for the whole round trip of every request, so at high ping a strict check starves the trip.
    // Only the healer dialogue (own request/response handling) still waits for it; walking just needs the game initialised.
    if(e.allInit!==true)return 'game not ready';
    if(schedHeroDead())return 'dead';
    if(e.logOff)return 'logging out';
    if(sched.switching)return 'relog pending';
    if(activeBattle().active||Object.keys(e.battle?.warriorsList||{}).length)return 'battle open';
    if(puzzleActive())return 'verification (Zagadka) open; solve it manually';
    const locks=e.lock?.list;
    if(!ignoreLock&&e.lock?.check?.()&&!(Array.isArray(locks)&&locks.length&&locks.every(k=>k==='npcdialog')))return 'game busy/loading';
    if(h.d.trade)return 'trade window open';
    const pvp=standalonePvp.report();
    if(pvp.effectsInstalled||pvp.encounter?.inFlightUncancelable||pvp.phase==='HOLD'&&pvp.encounter)return 'PvP unresolved';
    if(pvpRelayHeld())return 'PvP relay held';
    if(otherBotActive())return 'another ABBY bot active';
    return null;
  }
  function rtPauseHunter(reason){
    // The circuit must be stood down cleanly: left active, it sees the map change and ends in a FAILURE hold, which blocks auto-resume.
    if(circuit.active){circuit.active=false;circuit.stage='OFF';circuit.road=null;circuit.goal=null;circuit.afkMove=null;
      if(!state.running&&!state.verificationResumeArmed){noteHunterStop('RECOVERABLE',reason);state.phase='PAUSED';state.message=reason;}
      log('CIRCUIT_STOOD_DOWN',{reason});}
    if(!state.running&&!state.verificationResumeArmed)return;
    standalonePvp.interrupt('RETURN_TRIP');
    noteHunterStop('RECOVERABLE',reason);
    state.running=false;state.phase='PAUSED';state.message=reason;
    state.verificationResumeArmed=false;state.verificationClearSince=0;
    state.movement=null;singleMovementRoad=null;reviewArmed=false;
    log('PAUSED',{message:reason});
  }

  // ---- state machine ----
  function rtRun(){
    const t=now();
    if(heroId()!==rt.hero)return rtEnd('Character changed; return cancelled');
    if(t-rt.startedAt>30*60*1000)return rtHold('Took longer than 30 minutes');
    if(planningMode==='single'&&selectionKnown)rt.target=CFG.map;
    if(schedHeroDead()&&rt.stage!=='WAIT_REVIVAL'){rt.kind='DEATH';rtStage('WAIT_REVIVAL');dpCount();}
    if(rt.stage==='WAIT_REVIVAL'){
      if(schedHeroDead()){rt.msg='Dead; waiting for revival';rt.stableKey='';return;}
      const why=rtBlocker(false);if(why){rt.msg='Waiting: '+why;return;}
      const key=mapId()+':'+pos().x+','+pos().y;
      if(rt.stableKey!==key){rt.stableKey=key;rt.stableAt=t;rt.msg='Waiting for the respawn position to settle';return;}
      if(t-rt.stableAt<1500)return;
      return rtStage('TO_HEALER');
    }
    const why=rtBlocker(rt.stage==='HEALING'||rt.stage==='POTIONS',rt.stage==='POTIONS');
    if(why){rt.msg='Waiting: '+why;rt.progressAt=t;return;}
    if(rt.stage==='TO_HEALER')return rtToHealer();
    if(rt.stage==='HEALING')return rtHeal();
    if(rt.stage==='TO_MAIL')return rtToMailbox();
    if(rt.stage==='TO_POTIONS')return rtToPotions();
    if(rt.stage==='POTIONS')return rtPotions();
    if(rt.stage==='TO_TOWN'||rt.stage==='TO_E1'){
      const goal=rt.stage==='TO_TOWN'?rt.town:rt.target;
      if(mapId()===goal){
        if(rt.stage==='TO_TOWN'){
          if(rtCfg.healOnTown)return rtStage('TO_HEALER');
          if((rtCfg.mailGo||chain.on)&&RT_TOWNS[goal])return rtStage('TO_MAIL');
          return rtEnd('In '+(RT_TOWNS[goal]||'town')+'. Press "Back to E1" when you want to return');
        }
        return rtArrive();
      }
      const r=rtTravel(goal);
      if(r.startsWith('ERR:'))return rtHold(r.slice(4));
      rt.msg=(rt.stage==='TO_TOWN'?'Going to '+(RT_TOWNS[goal]||'town'):'Going to E1 (map '+goal+')')+(r.startsWith('MOVING:')?'; '+(Number(r.slice(7))-1)+' map(s) left':'');
      return;
    }
    return rtHold('Unknown return stage '+rt.stage);
  }
  // ---- death policy (v.49) ---------------------------------------------------------------------------------------
  // rtCfg.deathPolicy: 'off' = heal and return as before; 'wait2' = two deaths with no own kill between them stop the
  // hero for one hour (it waits where it healed), then it returns to the same E1 by itself; 'backup' = a death sends the
  // hero to the backup E1 chosen for that E1, a second death there within 10 minutes starts the one-hour wait, and
  // after the hour it returns to the original E1. Backup E1s work for single E1 profiles; groups use 'wait2' rules.
  const DP_PAUSE_MS=60*60*1000,DP_PAIR_MS=10*60*1000;
  // PvP is off from 06:00 Warsaw time, so a death wait never runs past that moment.
  const DP_WARSAW=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Warsaw',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function dpCapAtSix(start,end){
    try{
      for(let m=Math.ceil((start+1)/60000)*60000;m<=end;m+=60000){
        const parts=DP_WARSAW.formatToParts(new Date(m)),h=Number(parts.find(x=>x.type==='hour')?.value),mi=Number(parts.find(x=>x.type==='minute')?.value);
        if(h===6&&mi===0)return m;
      }
    }catch{}
    return end;
  }
  let dpCache={key:'',rec:null};
  const dpKey=()=>RT_KEY+':dp:'+String(E()?.hero?.d?.account??'')+':'+heroId();
  function dpLoad(){
    const key=dpKey();
    if(dpCache.key===key&&dpCache.rec)return dpCache.rec;
    let rec=null;
    try{rec=JSON.parse(localStorage.getItem(key)||'null');}catch{}
    if(!rec||typeof rec!=='object')rec={};
    rec={lastKillAt:Number(rec.lastKillAt)||0,deaths:Array.isArray(rec.deaths)?rec.deaths.slice(-3):[],pauseUntil:Number(rec.pauseUntil)||0,main:typeof rec.main==='string'?rec.main:'',pending:rec.pending&&typeof rec.pending==='object'?rec.pending:null,countedTrip:Number(rec.countedTrip)||0};
    dpCache={key,rec};return rec;
  }
  function dpSave(rec){dpCache={key:dpKey(),rec};try{localStorage.setItem(dpKey(),JSON.stringify(rec));}catch{}}
  function dpNoteKill(){if(!/^\d+$/.test(heroId()))return;const rec=dpLoad();rec.lastKillAt=now();dpSave(rec);}
  const dpPid=()=>planningMode==='circuit'?String(activePresetId||''):profileId(CFG);
  function dpOnDeath(){
    const mode=rtCfg.deathPolicy;
    if(mode==='off')return true;
    if(!/^\d+$/.test(heroId())){log('DEATH_POLICY_SKIPPED',{mode,hero:heroId()});return false;}
    const rec=dpLoad(),t=now(),pid=dpPid(),prev=rec.deaths[rec.deaths.length-1]||null;
    rec.pending=null;
    const pause=to=>{rec.pauseUntil=dpCapAtSix(t,t+DP_PAUSE_MS);rec.deaths=[];rec.pending={action:'PAUSE',to:to||''};log('DEATH_PAUSE',{until:new Date(rec.pauseUntil).toISOString(),to:to||null});};
    const backup=planningMode==='single'?rtCfg.backups[pid]:'';
    const backupOk=backup&&backup!==pid&&profiles.some(p=>profileId(p)===backup);
    if(mode==='backup'&&planningMode==='single'&&rec.main&&pid!==rec.main&&profiles.some(p=>profileId(p)===rec.main)){
      // died on the backup E1
      if(prev&&t-prev.at<=DP_PAIR_MS)pause(rec.main);
      else{rec.deaths=[{at:t,pid}];rec.pending={action:'SWITCH',to:rec.main};log('DEATH_BACK_TO_MAIN',{to:rec.main});}
    }else if(mode==='backup'&&backupOk){
      rec.main=pid;rec.deaths=[{at:t,pid}];rec.pending={action:'SWITCH',to:backup};log('DEATH_TO_BACKUP',{from:pid,to:backup});
    }else if(prev&&rec.lastKillAt<prev.at)pause('');
    else{rec.deaths=[{at:t,pid}];log('DEATH_NOTED',{pid});}
    dpSave(rec);
    return true;
  }
  // Each death is counted once: rt.dc says the current death was counted and is saved with the trip, so a reload does not count it twice.
  function dpCount(){
    try{if(dpOnDeath()!==false){rt.dc=true;rtSave();}}catch(e){log('DEATH_POLICY_ERROR',{error:String(e?.message||e)});}
  }
  function dpSwitch(id){
    if(!id||id===profileId(CFG))return true;
    let ok=false;try{ok=selectProfile(id)===true;}catch{}
    log(ok?'DEATH_PROFILE_SWITCHED':'DEATH_PROFILE_SWITCH_FAILED',{to:id});return ok;
  }
  // After healing: 'PAUSE' = stay here, otherwise continue to the (possibly switched) E1.
  function dpAfterHeal(){
    const rec=dpLoad(),pend=rec.pending;if(!pend)return 'GO';
    if(pend.action==='PAUSE')return 'PAUSE';
    if(pend.action==='SWITCH'){if(!dpSwitch(pend.to))return 'FAIL';rec.pending=null;dpSave(rec);}
    return 'GO';
  }
  function dpManualOverride(){
    const rec=dpLoad();if(!rec.pauseUntil&&!rec.pending)return true;
    const pend=rec.pending;rec.pauseUntil=0;rec.pending=null;dpSave(rec);
    if(pend?.action==='SWITCH'||(pend?.action==='PAUSE'&&pend.to))return dpSwitch(pend.to);
    return true;
  }
  function dpTick(){
    const rec=dpLoad();if(!rec.pauseUntil||rt.phase==='RUN')return;
    const left=rec.pauseUntil-now();
    if(left>0){
      if(rt.phase==='IDLE'){const m=Math.floor(left/60000),sec=Math.floor(left/1000)%60;rt.msg='Waiting after repeated deaths; returning to E1 in '+m+':'+String(sec).padStart(2,'0');}
      return;
    }
    if(schedHeroDead()||!/^\d+$/.test(heroId())||E()?.allInit!==true)return;
    if(manualStopped||explicitCharacterStop){rec.pauseUntil=0;rec.pending=null;dpSave(rec);return;}
    const pend=rec.pending;rec.pauseUntil=0;rec.pending=null;dpSave(rec);
    log('DEATH_PAUSE_OVER',{to:pend?.to||null});
    if(pend?.to&&!dpSwitch(pend.to)){rt.msg='Could not switch back to the original E1; pick it and press Back to E1';return;}
    rtReturnNow();
  }
  function rtWatchDeath(){
    const t=now(),dead=schedHeroDead();
    if(!dead&&state.running)rt.lastRunningAt=t;
    if(dead&&!rt.deadSeen){
      rt.deadSeen=true;
      if(rt.phase!=='RUN'&&rtCfg.afterDeath&&runIntent&&!manualStopped&&!explicitCharacterStop&&/^\d+$/.test(heroId())&&
         (mapId()===rtTargetMap()||t-rt.lastRunningAt<60000)){
        if(rtBegin('DEATH','WAIT_REVIVAL')){rt.msg='Died; waiting for revival';dpCount();}
      }
    }
    if(!dead)rt.deadSeen=false;
    // Fallback: the death was missed (e.g. the dead state was never sampled). The hunter's own stop record still says
    // "Confirmed death", the hero is alive and away from the E1 map, so run the same heal-and-return trip.
    try{
      const L=lastStopRecord;
      // While the 1-hour wait is active the earlier death is already handled: never start another death trip from the old stop record.
      if(!dead&&rt.phase!=='RUN'&&!(dpLoad().pauseUntil>t)&&L&&!L.resolvedAt&&/^Confirmed death/.test(String(L.reason))&&rt.fallbackFor!==L.at&&
         String(L.character)===heroId()&&t-L.at<12*60*60*1000&&rtCfg.afterDeath&&runIntent&&!manualStopped&&!explicitCharacterStop&&
         selectionKnown&&mapId()!==rtTargetMap()&&rtRoute(mapId(),rtTargetMap())){
        rt.fallbackFor=L.at;
        if(rtBegin('DEATH','TO_HEALER')){rt.msg='Died earlier; healing and returning';if(t-L.at>20*60*1000){rt.dc=true;rtSave();log('DEATH_RECOVERED_LATE',{ageMin:Math.round((t-L.at)/60000)});}else dpCount();}
      }
    }catch{}
  }
  function rtRestore(){
    if(rt.loaded||!E()?.hero?.d||!/^\d+$/.test(heroId()))return;
    rt.loaded=true;
    try{
      const key=rtPendingKey(),raw=localStorage.getItem(key);if(!raw)return;
      const p=JSON.parse(raw);
      if(p?.v!==2||!integer(p.at)||now()-p.at>30*60*1000||!['DEATH','TOWN','BACK'].includes(p.kind)||
         !['WAIT_REVIVAL','TO_HEALER','HEALING','TO_TOWN','TO_E1','TO_MAIL','TO_POTIONS','POTIONS'].includes(p.stage)||!integer(p.target)||!integer(p.town)){localStorage.removeItem(key);return;}
      // After a reload an interrupted dialogue is not resumed: go back to walking to the healer.
      const stage=p.stage==='HEALING'?'TO_HEALER':p.stage==='POTIONS'?'TO_POTIONS':p.stage;
      if(rtBegin(p.kind,stage,{target:p.target,town:p.town,at:p.at})){
        rt.msg='Resumed after reload';
        rt.dc=p.dc===1;
        if(p.kind==='DEATH'&&!rt.dc)dpCount();
        // A Mail run survives a reload: keep sending items and going back.
        if(p.mr===1&&p.kind==='TOWN'){chain.on=true;chain.step='TOWN';chain.auto=p.ma===1||p.ma===2;chain.daily=p.ma===2;rtSave();log('MAILRUN_RESUMED',{stage});}
      }
    }catch{}
  }
  // Someone else attacked us: press the game's own Auto Fight, once per battle, after a short grace period
  // so the hunter / PvP modules can handle fights they started themselves.
  const rtDefend={seenAt:0,called:false};
  function rtDefendTick(){
    if(!rtCfg.defend)return;
    const e=E(),b=e?.battle,t=now();
    let ab;try{ab=activeBattle();}catch{return;}
    if(!ab.active||ab.ended){rtDefend.seenAt=0;rtDefend.called=false;return;}
    if(!rtDefend.seenAt){rtDefend.seenAt=t;return;}
    if(rtDefend.called||t-rtDefend.seenAt<1500)return;
    if(state.pending||state.autoFightCalled)return;
    try{const r=standalonePvp.report();if(r.encounter||r.effectsInstalled||['ARMED','ENGAGED','ATTACKING'].includes(r.phase))return;}catch{}
    if(typeof b?.autoFight!=='function'||b.getAutoFightWasCallInBattle?.())return;
    rtDefend.called=true;
    try{b.autoFight();log('DEFEND_AUTOFIGHT',{map:mapId()});}catch(error){log('DEFEND_AUTOFIGHT_FAILED',{error:String(error?.message||error)});}
  }

  // A finished battle whose screen never closes (typically after dying) keeps the hero from being revived and leaves the
  // bot idle. Once the battle is over and the screen has stayed up for 12 s, press the game's own close.
  const rtBc={since:0,last:0,n:0};
  function rtBattleCloseTick(){
    const b=E()?.battle,t=now();
    let shown=false,ended=false;
    try{shown=b?.getShow?.()===true;ended=b?.endBattleForMe===true||b?.getEndBattle?.()===true;}catch{}
    if(!shown||!ended){rtBc.since=0;rtBc.n=0;return;}
    if(!rtBc.since){rtBc.since=t;return;}
    if(t-rtBc.since<12000||t-rtBc.last<6000||rtBc.n>=8)return;
    if(typeof b?.close!=='function')return;
    rtBc.last=t;rtBc.n++;
    try{b.close();log('BATTLE_SCREEN_CLOSE',{try:rtBc.n,dead:!!E()?.dead,map:mapId()});}
    catch(error){log('BATTLE_SCREEN_CLOSE_ERROR',{error:String(error?.message??error)});}
  }
  // A dialogue left open while nothing of ours uses it (Return idle, no mailing) blocks the hunter and movement: close it after 25 s.
  const rtIdleDlg={since:0,last:0,n:0};
  function rtIdleDialogueTick(){
    const t=now();
    if(rt.phase==='RUN'||ml.phase==='RUN'||!rtDialogueOpen()||activeBattle().active){rtIdleDlg.since=0;rtIdleDlg.n=0;return;}
    if(!rtIdleDlg.since)rtIdleDlg.since=t;
    const open=t-rtIdleDlg.since;
    if(open<25000||t-rtIdleDlg.last<5000)return;
    rtIdleDlg.last=t;rtIdleDlg.n++;
    rtCloseDialogue();
    if(rtIdleDlg.n>=2)rtForceCloseDialogue(open);
    log('IDLE_DIALOGUE_CLOSE',{open,n:rtIdleDlg.n,map:mapId()});
  }
  function rtTick(){
    if(e2Active()){try{rtRender();}catch{}return;}
    try{
      if(destroyed||!E()?.hero?.d||!E()?.map?.d){rtRender();return;}
      try{rtIdleDialogueTick();}catch{}
      try{rtDefendTick();}catch{}
      try{rtBattleCloseTick();}catch{}
      try{mlTick();}catch(error){mlFail('Mail error: '+String(error?.message??error));}
      try{maTick();}catch(error){log('MAIL_DAILY_ERROR',{error:String(error?.message??error)});}
      try{alTick();}catch(error){log('ALERT_ERROR',{error:String(error?.message??error)});}
      try{if(ml.phase!=='RUN'&&(rt.phase==='RUN'||chain.on))mlCloseWindow('trip needs the window closed');else if(ml.phase==='RUN'||rt.phase!=='RUN')mlCloseState.n=0;}catch{}
      rtRestore();rtWatchDeath();try{dpTick();}catch{}
      if(rt.phase==='RUN')rtRun();
    }catch(error){if(rt.phase==='RUN')rtHold('Return module error: '+String(error?.message??error));else rt.msg='Return module error: '+String(error?.message??error);}
    rtRender();
  }

  // ---- buttons ----
  // The Back to E1 button is a real click: when the hero was stopped by hand, it clears that stop like Start does, so the
  // bot hunts again by itself on arrival instead of standing idle at the E1.
  function rtBackButton(event){
    try{
      if((manualStopped||explicitCharacterStop)&&planningMode==='single'&&selectionKnown&&rt.phase!=='RUN'&&
         event?.isTrusted===true&&mapId()!==rtTargetMap()&&rtRoute(mapId(),rtTargetMap())&&E()?.allInit===true){
        const binding=standaloneSessionKey();
        if(binding&&pvpRetireForE1Start()&&writeAccountStop(false)){
          manualStopped=false;explicitCharacterStop=false;manualInputUntil=0;
          standaloneSessionIdentity=binding;standaloneSessionAuthorized=true;
          saveCharacterPreference(true);runIntent=true;
          log('BACK_CLEARED_STOP',{map:mapId()});
        }
      }
    }catch(error){log('BACK_CLEAR_STOP_ERROR',{error:String(error?.message??error)});}
    return rtReturnNow();
  }
  function rtReturnNow(viaPotions){
    if(rt.phase==='RUN')return;
    if(!/^\d+$/.test(heroId())||!selectionKnown){rt.msg='Select an E1 profile first';return rtRender();}
    if(mapId()===rtTargetMap()&&planningMode==='single'){rt.msg='Already on the E1 map';return rtRender();}
    if(!rtRoute(mapId(),rtTargetMap())){rt.msg='No verified route from map '+mapId()+' to map '+rtTargetMap();return rtRender();}
    try{if(!dpManualOverride()){rt.msg='Could not switch E1 profile';return rtRender();}}catch{}
    rtPauseHunter('Return to E1');
    if(rtBegin('BACK',schedHeroDead()?'WAIT_REVIVAL':(viaPotions?'TO_POTIONS':'TO_E1')))rt.msg=viaPotions?'Going to buy potions':'Returning to E1';
    rtRender();
  }
  function rtTownNow(){
    if(rt.phase==='RUN')return;
    if(!/^\d+$/.test(heroId())){rt.msg='Character not ready';return rtRender();}
    if(state.pending||activeBattle().active){rt.msg='Finish the current attack/battle first';return rtRender();}
    const why=rtBlocker(false);if(why){rt.msg='Cannot start now: '+why;return rtRender();}
    const town=rtPickTown();
    if(!town){rt.msg='No verified route to a town from map '+mapId();return rtRender();}
    rtPauseHunter('Town trip');
    if(rtBegin('TOWN','TO_TOWN',{town}))rt.msg='Going to '+RT_TOWNS[town];
    rtRender();
  }
  function rtMailRun(mode){
    if(rt.phase==='RUN'||ml.phase==='RUN'||chain.on){rt.msg='Already busy; press Cancel first';return rtRender();}
    const auto=mode==='daily'||mode==='heroic';
    const plan=mlPlan(auto);
    if(!plan.un&&!plan.he){rt.msg='Mail run: enter at least one recipient name first';return rtRender();}
    chain.on=true;chain.step='TOWN';chain.auto=auto;chain.daily=mode==='daily';log('MAILRUN_START',{map:mapId(),mode:mode||'manual'});
    const n=RT_TOWNS[mapId()]?rtFindHealer(RT_MAILBOX_DEF):null;
    if(n&&rtCheb(pos(),n)<=1&&!state.running){
      // Already next to a mailbox: skip the trip.
      chain.step='MAIL';mlStart();
      if(ml.phase!=='RUN'){const m=ml.msg;chain.auto=false;chain.daily=false;chainOff('Mail not started: '+m);}
      return rtRender();
    }
    rtTownNow();
    if(rt.phase!=='RUN'){const m=rt.msg;chain.auto=false;chain.daily=false;chainOff('Town trip not started: '+m);}
    rtRender();
  }
  function rtCancel(){
    chainOff('Cancelled by you');if(ml.phase==='RUN')mlFinish('Stopped by you. Sent '+ml.sent);
    if(rt.phase==='IDLE'){rt.msg='Nothing to cancel';return rtRender();}
    rtEnd('Cancelled by you');rtRender();
  }
  function rtUserInput(event){
    if(!event?.isTrusted||rt.phase!=='RUN'||!['TO_TOWN','TO_E1','TO_HEALER','TO_MAIL'].includes(rt.stage))return;
    const target=event.target;
    if(root?.contains?.(target))return;
    if(target?.closest?.('input, textarea, select, button, a, [contenteditable="true"], [role="button"], .captcha-window'))return;
    const note='Manual movement detected; return paused. Use "Back to E1" to continue.';
    if(event.type==='keydown'){if(/^(ArrowUp|ArrowDown|ArrowLeft|ArrowRight|KeyW|KeyA|KeyS|KeyD)$/i.test(event.code||''))rtHold(note);return;}
    if(event.type==='pointerdown'&&(event.button===0||event.button===2)&&
       target?.closest?.('#map, #ground, #game-map, canvas, .minimap, .mini-map, .map-canvas'))rtHold(note);
  }

  // ---- panel ----
  let rtStatus=null,rtTimer=null,rtLastText='',rtWorker=null,rtWorkerURL=null,rtLastPulse=0;
  function rtRender(){
    if(!rtStatus)return;
    const text=(rt.phase==='RUN'?'['+rt.kind+' / '+rt.stage+'] ':rt.phase==='HOLD'?'[HOLD] ':'')+rt.msg;
    if(text!==rtLastText){rtLastText=text;rtStatus.textContent=text;}
  }

  // ---- Loot filter ("Filtr lupow"): set per E1 when the bot is running on it -------------------------------------
  // Settings id 32: v = filter on/off; soloEq / soloNeutral / soloTalisman = 1 ("Uwzglednij wartosc i range");
  // soloByPrice = minimal loot value. Only these fields are touched, only the single-player column.
  const LF_ID=32;
  const LF_PRICES={'astratus':3000,'karhu':3000,'tigrios':3000,'mrowcza krolowa':3000,'mrowka krolowa':3000,
    'paladynski apostata':3500,'mula furla':6000,'zulu furla':6000,'nuna furla':6000,'cerber':7000,
    'herszt rozbojnikow':8000,'zakuty goblin':7600,'nocny puff':2500,'dowodca ghuli':9500,
    'wilcza paszcza':11000,'wilcza jagoda':11000};
  const lf={key:'',done:'',sentAt:0,item:'',tries:0,msg:'Waiting for an E1 to start',failed:false};
  const lfName=n=>rtNorm(n).replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();
  function lfTargetPrice(){
    let names;
    try{names=planningMode==='circuit'?(circuitStops()||[]).map(p=>p.name):[CFG.name];}catch{names=[CFG.name];}
    names=names.filter(Boolean);
    if(!names.length)return {error:'no E1 selected'};
    const prices=[];
    for(const n of names){const p=LF_PRICES[lfName(n)];if(!Number.isFinite(p))return {error:'no loot value known for "'+n+'" - filter left unchanged'};prices.push(p);}
    return {price:Math.min(...prices),names};
  }
  function lfStorage(){const s=E()?.settingsStorage;return s&&typeof s.getValue==='function'&&typeof s.sendRequest==='function'?s:null;}
  function lfGet(S,key){try{return key==='v'?S.getValue(LF_ID):S.getValue(LF_ID,key);}catch{return undefined;}}
  function lfWanted(price){return [['v',true],['soloEq',1],['soloNeutral',1],['soloTalisman',1],['soloByPrice',price]];}
  const lfMatch=(key,cur,want)=>key==='v'?cur===true||cur===1:Number(cur)===Number(want);
  function lfApplicable(){
    if(!state.running||rtActive())return false;
    if(planningMode==='circuit')return mapId()===groupMap();
    if(mapId()!==CFG.map)return false;
    return state.afkMovement?!!(state.home&&state.away):true;
  }
  function lfTick(){
    if(!rtCfg.lootFilter||destroyed)return;
    if(!lfApplicable())return;
    const S=lfStorage();
    if(!S||E()?.allInit!==true)return;
    const t=lfTargetPrice();
    if(t.error){if(lf.msg!==t.error){lf.msg=t.error;log('LOOT_FILTER_SKIP',{reason:t.error});}return;}
    const key=t.names.map(lfName).join('|')+'='+t.price;
    if(key!==lf.key){lf.key=key;lf.done='';lf.item='';lf.tries=0;lf.failed=false;}
    if(lf.done===key||lf.failed)return;
    for(const [k,want] of lfWanted(t.price)){
      const cur=lfGet(S,k);
      if(cur===undefined||cur===null){lf.msg='Loot filter setting "'+k+'" unreadable - left unchanged';lf.failed=true;log('LOOT_FILTER_UNREADABLE',{key:k});return;}
      if(lfMatch(k,cur,want))continue;
      // One request at a time; wait for the game to confirm the previous one.
      if(lf.item===k&&now()-lf.sentAt<5000)return;
      if(lf.item===k&&++lf.tries>3){lf.msg='Loot filter: the game did not accept "'+k+'" - left as is';lf.failed=true;log('LOOT_FILTER_FAILED',{key:k,want,cur});return;}
      if(lf.item!==k){lf.item=k;lf.tries=1;}
      try{S.sendRequest(LF_ID,k,k==='v'?1:want);lf.sentAt=now();lf.msg='Setting loot filter: '+k;log('LOOT_FILTER_SET',{key:k,value:want,e1:t.names});}
      catch(err){lf.msg='Loot filter request failed: '+String(err?.message||err);lf.failed=true;}
      return;
    }
    lf.done=key;lf.msg='Loot filter set for '+t.names.join(', ')+': min value '+t.price;
    log('LOOT_FILTER_DONE',{e1:t.names,price:t.price});
  }
  function lfApplyNow(){lf.done='';lf.key='';lf.failed=false;lf.item='';lf.tries=0;lf.msg='Applying...';lfTick();}
  const lfTimer=setInterval(()=>{try{lfTick();}catch(error){log('LOOT_FILTER_ERROR',{error:String(error?.message||error)});}},1500);

  // ---- mailbox (Poczta): walk next to it after a Town trip; sending is started by a button ----
  // ---- potions on the mail trip (v.70) -----------------------------------------------------------------------------
  // After the mail: walk to the town's potion seller, open his shop, top "Krople na drobne rany" up to the set number of
  // stacks of 15 (only the missing part is bought), then walk back to E1. Any problem ends the step and the hero still goes back.
  const RT_POTION_NPC={
    33:{name:'Szalony Etrefan',re:/obejrze sobie te buteleczki/},
    2:{name:'Kapłanka Aoife',re:/buteleczki|sklep|oferta|towar/}   // Aoife's shop option is unverified: if it is not found the step is skipped
  };
  const RT_POTION={tpl:41879,name:'Krople na drobne rany',cap:15,reserve:2000,maxReq:8,chunk:20,heal:1000};
  let rtPotLast='';
  const rtPotTarget=()=>(integer(rtCfg.potStacks)&&rtCfg.potStacks>0?Math.min(60,rtCfg.potStacks):0)*RT_POTION.cap;
  const rtPotStats=x=>Object.fromEntries(String(x||'').split(';').filter(Boolean).map(v=>{const p=v.indexOf('=');return p<0?[v,true]:[v.slice(0,p),v.slice(p+1)];}));
  function rtPotBag(){
    let have=0,partial=0,stacks=0;
    try{
      for(const i of Array.from(E()?.items?.fetchLocationItems?.('g')||[])){
        if(Number(i.st)!==0)continue;
        if(Number(i.tpl)!==RT_POTION.tpl&&String(i.name||'')!==RT_POTION.name)continue;
        const st=rtPotStats(i.stat),n=Number(st.amount),cap=Number(st.capacity)||RT_POTION.cap;
        if(!Number.isFinite(n)||n<1)continue;
        have+=n;stacks++;partial+=Math.max(0,cap-n);
      }
    }catch{return null;}
    return {have,partial,stacks};
  }
  function rtFreeSlots(){
    const bags=E()?.bags;if(!bags)return null;let free=0,found=false;
    for(const k of [0,1,2]){const b=bags[k];if(!b)continue;
      const total=Number(b[0]),used=Number(b[1]);
      if(!Number.isInteger(total)||!Number.isInteger(used)||total<0||used<0||used>total)return null;
      free+=total-used;found=true;}
    return found?free:null;
  }
  function rtPotSkip(note){
    log('POTIONS_SKIPPED',{note});rtPotLast='Skipped: '+note;
    if(chain.on)chain.step='BACK';
    return rtStage('TO_E1');
  }
  function rtPotFinish(note){
    const P=rt.pot;if(!P||P.phase==='CLOSE')return;
    const bag=rtPotBag();
    P.note=note+(P.start!=null?' ('+P.start+' → '+(bag?bag.have:'?')+' potions)':'');
    P.phase='CLOSE';P.closeAt=now();P.busy=false;rt.token++;
    rtPotLast=P.note;log('POTIONS_DONE',{note:P.note,bought:P.bought,requests:P.reqs});
  }
  function rtToPotions(){
    const t=now(),here=mapId(),def=RT_POTION_NPC[here];
    if(!def)return rtPotSkip('No potion seller on this map');
    const n=rtFindHealer(def);
    if(!n){
      if(t-rt.stageAt>8000)return rtPotSkip('Potion seller not found');
      rt.msg='Looking for the potion seller';return;
    }
    if(rtCheb(pos(),n)<=1&&!rtMoving()){
      if(!rt.arriveAt)rt.arriveAt=t;
      if(t-rt.arriveAt>=500)return rtStage('POTIONS');
      rt.msg='At the potion seller';return;
    }
    rt.arriveAt=0;
    const key=here+':'+pos().x+','+pos().y;
    if(key!==rt.lastKey){rt.lastKey=key;rt.progressAt=t;}
    if(t-rt.progressAt>45000)return rtPotSkip('Could not reach the potion seller');
    if(rtMoving()){rt.msg='Walking to the potion seller';return;}
    if(t-rt.moveAt<1200)return;
    const goals=rtHealerNeighbours(n).filter(c=>!rt.destTried.has(c.x+','+c.y));
    if(!goals.length)return rtPotSkip('No free tile next to the potion seller');
    const r=rtWalkTo(goals[0],rtGates());rt.moveAt=t;
    if(r!=='OK')rt.destTried.add(goals[0].x+','+goals[0].y);else rt.msg='Walking to the potion seller';
  }
  function rtPotTalk(def,command){
    const P=rt.pot,token=++rt.token;
    if(typeof PAGE._g!=='function')return rtPotFinish('Game request API unavailable');
    P.busy=true;P.sentAt=now();
    const query='talk&id='+encodeURIComponent(P.npc)+(command===null?'':'&c='+encodeURIComponent(command));
    log('POTIONS_TALK',{query});
    const timer=setTimeout(()=>{if(rt.token!==token||!P.busy)return;P.busy=false;rtPotFinish('Seller did not answer');},12000);
    try{
      PAGE._g(query,r=>{
        if(rt.token!==token||!P.busy)return;
        clearTimeout(timer);P.busy=false;
        if(rt.phase!=='RUN'||rt.stage!=='POTIONS')return;
        if(!r||typeof r!=='object'||r.e!=='ok'||r.error||r.alert||r.alert2||['stop','reload','force_reload'].includes(r.t))return rtPotFinish('Seller request rejected');
        if(command!==null||E()?.shop){P.phase='WAITSHOP';P.shopAt=now();return;}
        const o=rtHealOption(r.d,P.npc,def.re);
        if(o.error){log('POTIONS_OPTIONS',{error:o.error,npc:def.name,options:(()=>{const out=[];try{for(let i=0;i<r.d.length;i+=3)if(Number(r.d[i])&2)out.push(String(r.d[i+1]).slice(0,70)+' ['+r.d[i+2]+']');}catch{}return out;})()});return rtPotFinish('Shop option not found: '+o.error);}
        P.command=o.command;P.phase='CHOOSE';
      });
    }catch(e){clearTimeout(timer);P.busy=false;rtPotFinish('Seller request failed');}
  }
  function rtPotBuy(P){
    const t=now(),e=E(),shop=e?.shop;
    if(!shop||!shop.getData?.())return rtPotFinish('Shop closed');
    if(P.reqs>=RT_POTION.maxReq)return rtPotFinish('Stopped after '+P.reqs+' purchases');
    const bag=rtPotBag(),target=rtPotTarget();
    if(!bag)return rtPotFinish('Could not read the bag');
    if(bag.have>=target)return rtPotFinish(P.bought>0?'Topped up':'Already full');
    const offers=Object.values(shop.getItems?.()||{}).filter(i=>String(i.name||'')===RT_POTION.name&&i.prc==='zl'&&Number(i.pr)>0&&i.offerId!=null);
    if(offers.length!==1)return rtPotFinish(offers.length?'Several matching potion offers':'Potion offer not found in the shop');
    const o=offers[0],st=rtPotStats(o.stat),per=Number(st.amount)||Number(o.quantity)||5;
    if(Number(st.leczy)!==RT_POTION.heal||!(per>=1&&per<=RT_POTION.cap))return rtPotFinish('Potion offer changed; nothing bought');
    const price=Number(o.pr),gold=Number(e.hero?.d?.gold);
    if(!Number.isFinite(gold)||!Number.isFinite(price)||price<=0)return rtPotFinish('Gold or price unreadable');
    const need=Math.ceil((target-bag.have)/per),byGold=Math.floor((gold-RT_POTION.reserve)/price),free=rtFreeSlots();
    const byRoom=free===null?need:Math.floor((bag.partial+free*RT_POTION.cap)/per);
    const copies=Math.min(need,byGold,byRoom,RT_POTION.chunk);
    if(copies<1)return rtPotFinish(byGold<1?'Not enough gold for more potions':'No bag space for more potions');
    P.busy=true;P.reqs++;P.before=bag.have;
    const token=++rt.token,query='shop&buy='+encodeURIComponent(o.offerId)+','+copies+'&sell=';
    log('POTIONS_BUY',{offer:o.offerId,copies,price,per,have:bag.have,target,gold});
    const timer=setTimeout(()=>{if(rt.token!==token||!P.busy)return;P.busy=false;rtPotFinish('Purchase request timed out; not retried');},12000);
    try{
      PAGE._g(query,r=>{
        if(rt.token!==token||!P.busy)return;
        clearTimeout(timer);P.busy=false;
        if(rt.phase!=='RUN'||rt.stage!=='POTIONS')return;
        r=r||{};
        const spaceWarn=r.e==='ok'&&r.shop?.buyAction==='FINALIZED'&&!r.error&&r.alert==='Brak wolnego miejsca w torbie!';
        if(!spaceWarn&&((r.e!==undefined&&r.e!=='ok')||r.error||r.alert||r.alert2||r.tstop||['stop','reload','force_reload'].includes(r.t)))
          return rtPotFinish('Purchase rejected: '+String(r.error||r.alert||r.alert2||r.e||r.tstop||r.t).slice(0,120));
        if(r.shop?.buyAction!=='FINALIZED')return rtPotFinish('Purchase not confirmed');
        P.phase='VERIFY';P.verifyAt=now();P.spaceWarn=spaceWarn;
      });
    }catch(err){clearTimeout(timer);P.busy=false;rtPotFinish('Purchase request failed');}
  }
  function rtPotions(){
    const t=now();let P=rt.pot;
    if(!P)P=rt.pot={phase:'START',started:t,npc:0,busy:false,sentAt:0,command:null,reqs:0,bought:0,start:null,note:'',closeAt:0,lastClose:0,shopAt:0,before:0,verifyAt:0,spaceWarn:false};
    const def=RT_POTION_NPC[mapId()];
    if(!def)return rtPotSkip('No potion seller on this map');
    if(P.phase==='CLOSE'){
      const open=!!E()?.shop||rtDialogueOpen();
      if(!open||t-P.closeAt>5000){if(chain.on)chain.step='BACK';return rtStage('TO_E1');}
      if(t-P.lastClose>700){P.lastClose=t;try{E()?.shop?.close?.();}catch{}try{rtCloseDialogue();}catch{}}
      rt.msg='Closing the shop';return;
    }
    if(t-P.started>90000)return rtPotFinish('Potion buying timed out');
    if(P.busy){rt.msg='Buying potions';return;}
    if(P.phase==='START'){
      const n=rtFindHealer(def);
      if(!n||rtCheb(pos(),n)>1)return rtPotFinish('Potion seller not found or too far');
      const bag=rtPotBag(),target=rtPotTarget();
      if(!bag)return rtPotFinish('Could not read the bag');
      P.start=bag.have;
      if(bag.have>=target)return rtPotFinish('Potions already full');
      P.npc=n.id;P.phase='TALK';log('POTIONS_START',{have:bag.have,target});rt.msg='Talking to the potion seller';return;
    }
    if(P.phase==='TALK'){rtPotTalk(def,null);return;}
    if(P.phase==='CHOOSE'){rt.msg='Opening the shop';rtPotTalk(def,P.command);return;}
    if(P.phase==='WAITSHOP'){
      const sh=E()?.shop;
      if(sh&&typeof sh.getItems==='function'&&sh.getData?.()){P.phase='BUY';return;}
      if(t-P.shopAt>8000)return rtPotFinish('Shop did not open');
      rt.msg='Waiting for the shop';return;
    }
    if(P.phase==='BUY'){rt.msg='Buying potions';return rtPotBuy(P);}
    if(P.phase==='VERIFY'){
      const bag=rtPotBag();
      if(bag&&bag.have>P.before){
        P.bought+=bag.have-P.before;
        log('POTIONS_BOUGHT',{gained:bag.have-P.before,have:bag.have,gold:Number(E()?.hero?.d?.gold)});
        if(P.spaceWarn)return rtPotFinish('Bag full');
        P.phase='BUY';return;
      }
      if(t-P.verifyAt>4000)return rtPotFinish('Purchase not confirmed in the bag; not retried');
      rt.msg='Checking the purchase';return;
    }
    return rtPotFinish('Unknown potion phase');
  }
  const RT_MAILBOX_DEF={name:'Skrzynka pocztowa'};
  function rtToMailbox(){
    const t=now(),here=mapId();
    if(!RT_TOWNS[here]){
      // v.75: the strip-exit step can walk onto the edge gate and bounce the hero back out of town. Try again once, without that trick.
      if(rt.kind==='TOWN'&&!rt.noStrip&&(chain.on||rtCfg.mailGo)){rt.noStrip=true;log('RETURN_BOUNCED_OUT_RETRY',{map:here});return rtStage('TO_TOWN');}
      return rtEnd('Town reached; no mailbox here');
    }
    const n=rtFindHealer(RT_MAILBOX_DEF);
    if(!n){
      if(t-rt.stageAt>30000)return rtEnd('In '+RT_TOWNS[here]+'. Mailbox not found');
      rt.msg='Looking for the mailbox';return;
    }
    if(rtCheb(pos(),n)<=1&&!rtMoving()){
      if(!rt.arriveAt)rt.arriveAt=t;
      if(t-rt.arriveAt>=500){
        rtEnd('At the mailbox in '+RT_TOWNS[here]+'. Press "Send items" when ready, or "Back to E1"');
        if(chain.on){chain.step='MAIL';mlStart();if(ml.phase!=='RUN'){if(chain.auto&&/^Nothing to send/.test(ml.msg)){log('MAIL_NOTHING',{msg:ml.msg.slice(0,80)});try{maNote('Nothing to mail',false);}catch{}chainAfterMail();}else chainOff('Mail not started: '+ml.msg);}}
        return;
      }
      rt.msg='At the mailbox';return;
    }
    rt.arriveAt=0;
    const key=here+':'+pos().x+','+pos().y;
    if(key!==rt.lastKey){rt.lastKey=key;rt.progressAt=t;}
    if(t-rt.progressAt>45000)return rtEnd('Could not reach the mailbox');
    if(rtMoving()){rt.msg='Walking to the mailbox';return;}
    if(t-rt.moveAt<1200)return;
    const goals=rtHealerNeighbours(n).filter(c=>!rt.destTried.has(c.x+','+c.y));
    if(!goals.length)return rtEnd('No free tile next to the mailbox');
    const res=rtWalkTo(goals[0],rtGates());rt.moveAt=t;
    if(res!=='OK')rt.destTried.add(goals[0].x+','+goals[0].y);else rt.msg='Walking to the mailbox';
  }
  const ml={phase:'IDLE',queue:[],idx:0,sent:0,step:'',stepAt:0,nextAt:0,msg:'Idle',cur:null,hero:'',map:0,openTries:0,full:new Set(),bad:new Set(),kept:0,fullSeen:false,preSeen:false,lastRecipient:''};
  function mlInfo(it){
    const stat=String(it?.stat??'');
    const rar=(stat.match(/(?:^|;)rarity=([a-z]+)/)||[])[1]||'';
    const bound=/(?:^|;)(?:permbound|soulbound)(?:;|$)/.test(stat);
    return {it,id:String(it.id),name:String(it.name||''),rar,bound};
  }
  // Read-only: item ids come from the bag icons on screen, the data from the game's own item store.
  function mlBag(){
    const found=new Map();
    try{
      for(const x of document.querySelectorAll('[class*="item-id-"]')){
        const m=String(x.className).match(/item-id-(\d+)/);if(!m)continue;
        const it=E()?.items?.getItemById?.(m[1]);
        if(it&&it.loc==='g'&&it.id!==undefined)found.set(String(it.id),mlInfo(it));
      }
    }catch{}
    return [...found.values()];
  }
  const mlNames=()=>(Array.isArray(rtCfg.mailNames)?rtCfg.mailNames:[]).map(x=>String(x).trim()).filter(Boolean);
  function mlPickName(q){
    const own=rtNorm(E()?.hero?.d?.nick||'');
    return (q.names||[]).find(n=>{const k=rtNorm(n);return k&&k!==own&&!ml.full.has(k)&&!ml.bad.has(k);})||null;
  }
  // The game shows "Ten Gracz ma zbyt wiele przedmiotow w skrzynce!" as a text overlay when the recipient's mailbox is full.
  let mlWatch=null;
  function mlBodyHasFull(){
    try{const t=String(document.body?.innerText||'').toLowerCase();return t.includes('zbyt wiele przedmiot')&&t.includes('skrzynce');}catch{return false;}
  }
  function mlWatchStart(){
    mlWatchStop();ml.fullSeen=false;ml.preSeen=mlBodyHasFull();
    try{
      mlWatch=new MutationObserver(list=>{
        for(const m of list){
          const nodes=[...m.addedNodes];if(m.type==='characterData')nodes.push(m.target);
          for(const n of nodes){
            const txt=n.nodeType===3?n.nodeValue:n.textContent;
            if(txt&&txt.length<600&&/zbyt wiele przedmiot/.test(rtNorm(txt))&&/skrzynce/.test(rtNorm(txt))){ml.fullSeen=true;return;}
          }
        }
      });
      mlWatch.observe(document.body,{childList:true,subtree:true,characterData:true});
    }catch{}
  }
  function mlWatchStop(){try{mlWatch?.disconnect();}catch{}mlWatch=null;}
  function mlPlan(heroicOnly){
    const bag=mlBag(),un=heroicOnly?'':rtCfg.mailUnique.trim(),names=mlNames(),he=names.join(', ');
    const U=bag.filter(i=>i.rar==='unique'&&!i.bound),H=bag.filter(i=>i.rar==='heroic'&&!i.bound);
    const skipped=bag.filter(i=>(i.rar==='unique'||i.rar==='heroic')&&i.bound).length;
    const queue=[...(un?U.map(i=>({...i,to:un})):[]),...(names.length?H.map(i=>({...i,names,to:names[0]})):[])];
    return {queue,U:U.length,H:H.length,skipped,un,he,bagSeen:bag.length};
  }
  function mlClick(el){
    if(!el)return false;
    const o={bubbles:true,cancelable:true,button:0};
    for(const t of ['pointerdown','mousedown','pointerup','mouseup','click'])el.dispatchEvent(new (PAGE.MouseEvent||MouseEvent)(t,o));
    return true;
  }
  function mlSetInput(el,val){
    const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;
    set.call(el,val);
    for(const t of ['input','change','keyup'])el.dispatchEvent(new Event(t,{bubbles:true}));
  }
  const mlWin=()=>{const w=document.querySelector('.mails-window');return w&&visible(w)?w:null;};
  function mlDump(){
    try{return [...document.querySelectorAll('.c-window')].filter(visible).map(w=>String(w.textContent||'').replace(/\s+/g,' ').slice(0,160)).slice(0,4);}catch{return [];}
  }
  function mlStep(step){ml.step=step;ml.stepAt=now();}
  // The mail window keeps the game "busy" (lock) and blocks every walk: close it with its own close button.
  const mlCloseState={last:0,n:0};
  function mlCloseWindow(why){
    const t=now();
    try{
      const w=document.querySelector('.mails-window');
      if(!w||!visible(w))return false;
      if(t-mlCloseState.last<3000)return true;
      mlCloseState.last=t;mlCloseState.n++;
      const root=w.closest('.border-window, .c-window, .window')||w.parentElement||w;
      const x=root.querySelector('.close-button, .close, [class*="close"]');
      let how='none';
      if(x){mlClick(x);try{x.click();}catch{}how='button';}
      else if(typeof E()?.mails?.close==='function'){E().mails.close();how='api';}
      if(mlCloseState.n>=2||how==='none')document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',keyCode:27,which:27,bubbles:true}));
      log('MAILWIN_CLOSE',{why,how,n:mlCloseState.n,lock:Array.isArray(E()?.lock?.list)?E().lock.list.slice(0,6):null});
      return true;
    }catch(e){log('MAILWIN_CLOSE_ERROR',{e:String(e?.message||e)});return false;}
  }
  // After the mail step (also when there was nothing to mail): buy potions first when switched on, then walk back to E1.
  function chainAfterMail(){
    const viaPotions=rtCfg.potOn!==false&&rtPotTarget()>0&&!!RT_POTION_NPC[mapId()]&&!schedHeroDead();
    chain.step=viaPotions?'POTIONS':'BACK';
    mlCloseWindow('mail run done');
    try{rtReturnNow(viaPotions);}catch(e){chainOff('Back to E1 failed: '+String(e?.message||e));}
    if(rt.phase!=='RUN')chainOff('Could not start the trip back: '+rt.msg);
  }
  function mlFinish(msg,fail){
    if(ml.phase==='IDLE'&&!fail)return;
    mlWatchStop();
    ml.phase='IDLE';ml.step='';ml.cur=null;ml.msg=msg;
    log(fail?'MAIL_FAILED':'MAIL_DONE',{msg,sent:ml.sent,kept:ml.kept,full:[...ml.full],bad:[...ml.bad],left:Math.max(0,ml.queue.length-ml.idx),windows:fail?mlDump():undefined});
    try{maNote(msg,!!fail);}catch{}
    if(chain.on&&chain.step==='MAIL'){
      if(fail&&!chain.auto){chainOff('Mail failed: '+msg);return;}
      chainAfterMail();
    }
  }
  function mlFail(msg){mlFinish(msg,true);}
  function mlStop(){chainOff('Stopped by you');if(ml.phase==='RUN')mlFinish('Stopped by you. Sent '+ml.sent);else ml.msg='Not sending';}
  function mlStart(){
    if(ml.phase==='RUN')return;
    if(!/^\d+$/.test(heroId())){ml.msg='Character not ready';return;}
    if(rt.phase==='RUN'){ml.msg='Wait until the Town trip finishes';return;}
    if(state.running){ml.msg='Stop the hunter first (use the Town button)';return;}
    if(schedHeroDead()||activeBattle().active||puzzleActive()){ml.msg='Not possible now (dead, in battle or verification)';return;}
    const n=rtFindHealer(RT_MAILBOX_DEF);
    if(!n||rtCheb(pos(),n)>1){ml.msg='Stand next to the mailbox first (Town button)';return;}
    const plan=mlPlan(chain.auto===true);
    if(!plan.un&&!plan.he){ml.msg='Enter at least one recipient name';return;}
    if(!plan.queue.length){ml.msg='Nothing to send. Open your bag. Bag items seen: '+plan.bagSeen+', bound items skipped: '+plan.skipped;return;}
    ml.queue=plan.queue;ml.idx=0;ml.sent=0;ml.full=new Set();ml.bad=new Set();ml.kept=0;ml.fullSeen=false;ml.lastRecipient='';ml.hero=heroId();ml.map=mapId();ml.openTries=0;ml.phase='RUN';ml.nextAt=0;
    mlStep('NEXT');ml.msg='Sending '+plan.queue.length+' item(s)';
    log('MAIL_START',{count:plan.queue.length,unique:plan.U,heroic:plan.H,skippedBound:plan.skipped});
  }
  function mlGold(){return Number(E()?.hero?.d?.gold);}
  function mlGone(c){
    try{const it=E()?.items?.getItemById?.(c.id);return !it||it.loc!=='g';}catch{return true;}
  }
  function mlTick(){
    if(ml.phase!=='RUN')return;
    const t=now();
    if(heroId()!==ml.hero||schedHeroDead()||activeBattle().active||mapId()!==ml.map||state.running||rt.phase==='RUN')return mlFail('Stopped: game state changed. Sent '+ml.sent);
    if(puzzleActive()){ml.msg='Waiting: verification is open';return;}
    if(t<ml.nextAt)return;
    const c=ml.cur;
    switch(ml.step){
      case 'NEXT':{
        if(ml.idx>=ml.queue.length)return mlFinish('Done. Sent '+ml.sent+' item(s)'+(ml.kept?', kept '+ml.kept+' (no free mailbox)':'')+(ml.lastRecipient?'; last to '+ml.lastRecipient:''));
        const q=ml.queue[ml.idx];
        if(mlGone(q)){ml.idx++;return;}
        if(q.names){
          const to=mlPickName(q);
          if(!to){ml.kept++;log('MAIL_KEPT',{id:q.id,name:q.name,full:[...ml.full],bad:[...ml.bad]});ml.idx++;return;}
          q.to=to;
        }
        if(!(mlGold()>=100))return mlFinish('Not enough gold for the mail fee (100). Sent '+ml.sent+', kept the rest',false);
        ml.cur=q;ml.openTries=0;ml.msg='Sending '+(ml.idx+1)+'/'+ml.queue.length+': '+q.name+' -> '+q.to;
        return mlStep('OPEN');
      }
      case 'OPEN':{
        if(mlWin())return mlStep('TAB');
        const n=rtFindHealer(RT_MAILBOX_DEF);
        if(!n||rtCheb(pos(),n)>1)return mlFail('Not next to the mailbox. Sent '+ml.sent);
        if(ml.openTries===0){
          ml.openTries=1;
          try{PAGE._g('talk&id='+n.id,r=>{try{log('MAIL_OPEN_RESPONSE',{r:JSON.stringify(r).slice(0,300)});}catch{}});}catch(e){log('MAIL_OPEN_ERROR',{e:String(e?.message||e)});}
          return mlStep('OPEN');
        }
        if(ml.openTries===1&&t-ml.stepAt>4000){
          ml.openTries=2;
          try{E()?.mails?.showMailCreator?.('');}catch(e){log('MAIL_OPEN_ERROR',{e:String(e?.message||e)});}
          return mlStep('OPEN');
        }
        if(ml.openTries===2&&t-ml.stepAt>4000)return mlFail('Could not open the mail window. Sent '+ml.sent);
        return;
      }
      case 'TAB':{
        const w=mlWin();if(!w)return mlStep('OPEN');
        const tab=w.querySelector('.new-tab');
        if(!tab)return mlFail('Mail window layout not recognised (new-message tab)');
        if(!tab.classList.contains('active')){
          if(t-ml.stepAt>3000)return mlFail('Could not switch to the new-message tab');
          mlClick(tab);ml.nextAt=t+400;return;
        }
        return mlStep('FILL');
      }
      case 'FILL':{
        const w=mlWin();if(!w)return mlStep('OPEN');
        const inp=w.querySelector('.new-content .mail-to input'),gold=w.querySelector('.new-content .money-amount input');
        if(!inp)return mlFail('Mail window layout not recognised (recipient field)');
        mlSetInput(inp,c.to);if(gold&&gold.value)mlSetInput(gold,'');
        if(inp.value!==c.to)return mlFail('Could not enter the recipient name');
        return mlStep('ATTACH');
      }
      case 'ATTACH':{
        const w=mlWin();if(!w)return mlStep('OPEN');
        if(!c.attached){
          if(c.retry){
            // After a refused mail the item usually stays in the composer: do not attach it twice.
            const s0=w.querySelector('.new-content .send-item');
            if(s0&&(s0.children.length>0||s0.innerHTML.trim().length>0)){c.retry=false;return mlStep('SEND');}
            c.retry=false;
          }
          try{E().mails.setSendItem(E().items.getItemById(c.id));c.attached=true;}catch(e){return mlFail('Attach failed: '+String(e?.message||e));}
          ml.nextAt=t+800;return;
        }
        const slot=w.querySelector('.new-content .send-item');
        if(slot&&(slot.children.length>0||slot.innerHTML.trim().length>0)){c.attached=false;return mlStep('SEND');}
        if(t-ml.stepAt>3500){log('MAIL_ATTACH_EMPTY',{id:c.id,name:c.name});return mlFail('The item did not attach to the mail');}
        return;
      }
      case 'SEND':{
        const w=mlWin();if(!w)return mlStep('OPEN');
        const btn=w.querySelector('.new-content .send-mail-buttons .button');
        if(!btn)return mlFail('Mail window layout not recognised (Send button)');
        mlWatchStart();mlClick(btn);log('MAIL_CLICK_SEND',{id:c.id,name:c.name,to:c.to});
        return mlStep('VERIFY');
      }
      case 'VERIFY':{
        if(mlGone(c)){
          mlWatchStop();ml.lastRecipient=c.to;
          ml.sent++;ml.idx++;log('MAIL_SENT',{id:c.id,name:c.name,to:c.to});
          ml.nextAt=t+4000+Math.floor(Math.random()*1000);   // 3 s game cooldown + margin
          ml.msg='Sent '+ml.sent+'/'+ml.queue.length+'; waiting before the next one';
          return mlStep('NEXT');
        }
        if(ml.fullSeen||(!ml.preSeen&&t-ml.stepAt>1200&&t-(ml.bodyAt||0)>900&&((ml.bodyAt=t),mlBodyHasFull()))){
          mlWatchStop();
          if(c.names){
            ml.full.add(rtNorm(c.to));log('MAIL_RECIPIENT_FULL',{to:c.to,id:c.id,name:c.name});
            c.retry=true;c.attached=false;ml.nextAt=t+2000;ml.msg=c.to+' has a full mailbox; trying the next name';return mlStep('NEXT');
          }
          // v.79: a unique's single recipient being full is usually temporary (the receiver is busy emptying it): wait and retry the same item, up to 10 min.
          if(!c.fullSince)c.fullSince=t;
          if(t-c.fullSince<10*60*1000){
            c.fullTries=(c.fullTries||0)+1;c.attached=false;
            if(c.fullTries===1||c.fullTries%20===0)log('MAIL_UNIQUE_FULL_WAIT',{to:c.to,id:c.id,name:c.name,tries:c.fullTries,waitedMin:Math.round((t-c.fullSince)/60000)});
            ml.nextAt=t+4000+Math.floor(Math.random()*1000);
            ml.msg=c.to+' mailbox is full; retrying every few seconds ('+Math.round((t-c.fullSince)/60000)+' min so far)';
            return mlStep('NEXT');
          }
          return mlFail('The recipient mailbox stayed full for 10 min ('+c.to+'). Sent '+ml.sent);
        }
        if(t-ml.stepAt>9000){
          mlWatchStop();
          if(c.names){
            ml.bad.add(rtNorm(c.to));log('MAIL_RECIPIENT_REFUSED',{to:c.to,id:c.id,reason:'no confirmation'});
            c.retry=true;c.attached=false;ml.nextAt=t+1500;return mlStep('NEXT');
          }
          return mlFail('The game did not confirm the mail for '+c.name+'. Sent '+ml.sent);
        }
        return;
      }
      default:return mlFail('Unknown mail step');
    }
  }

  // ---- Discord alerts (v.67): a message only when a hero needs you at the PC ----
  // 1) a hero's window went silent (closed, frozen, disconnected or not in game) and 2) the bot stopped itself and stays stopped.
  // Not alerted: Zagadka, death waits, manual Stop, stalls, mail results. One message per problem, repeated at most every 30 min.
  const AL_BEAT='ABBY_FLEET:'+location.hostname+':',AL_SENT='ABBY_FLEET_SENT:'+location.hostname+':';
  const AL_STOP_AFTER_MS=4*60*1000,AL_SILENT_MS=2*60*1000,AL_CLOSED_MS=10*60*1000,AL_REPEAT_MS=30*60*1000,AL_AWAY_MS=10*60*1000,AL_KEEP_MS=24*3600*1000;
  const al={tick:0,beat:0,check:0,stopSince:0,inputAt:Date.now(),status:'Discord alerts: not set up',lastMsg:''};
  const alUrlOk=()=>/^https:\/\/(?:discord|discordapp)\.com\/api\/webhooks\/\d+\/[\w-]+/.test(String(rtCfg.dcUrl||'').trim());
  const alOn=()=>rtCfg.dcOn!==false&&alUrlOk();
  const alHm=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
  function alInput(e){if(e&&e.isTrusted)al.inputAt=now();}
  function alPost(text){
    const user=rtCfg.dcUser;
    const data=JSON.stringify({content:(user?'<@'+user+'> ':'')+text,allowed_mentions:{parse:[],users:user?[user]:[]}});
    const url=String(rtCfg.dcUrl).trim();
    const ok=()=>{al.status='Discord: last alert sent '+alHm();};
    const bad=(w)=>{al.status='Discord: send failed ('+w+')';log('DISCORD_FAILED',{why:String(w).slice(0,80)});};
    try{
      if(typeof GM_xmlhttpRequest==='function'){
        GM_xmlhttpRequest({method:'POST',url,headers:{'Content-Type':'application/json'},data,timeout:15000,
          onload:r=>{(r.status>=200&&r.status<300)?ok():bad('HTTP '+r.status);},onerror:()=>bad('network'),ontimeout:()=>bad('timeout')});
        return;
      }
    }catch(e){bad(String(e?.message||e));return;}
    try{fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:data}).then(r=>r.ok?ok():bad('HTTP '+r.status)).catch(()=>bad('network'));}catch(e){bad(String(e?.message||e));}
  }
  function alSend(key,text,force){
    if(!force&&!alOn())return false;
    if(force&&!alUrlOk()){al.status='Discord: paste a valid webhook link first';return false;}
    const sk=AL_SENT+key;let last=0;try{last=Number(localStorage.getItem(sk)||0);}catch{}
    if(!force&&now()-last<AL_REPEAT_MS)return false;
    try{localStorage.setItem(sk,String(now()));}catch{}
    al.lastMsg=text;log('DISCORD_ALERT',{key,text:text.slice(0,160)});alPost(text);return true;
  }
  const alMon=()=>runIntent&&!manualStopped&&!explicitCharacterStop&&selectionKnown===true;
  function alBeatWrite(closing){
    try{
      const id=heroId();if(!/^\d+$/.test(id)||!E()?.hero?.d)return;
      localStorage.setItem(AL_BEAT+id,JSON.stringify({t:now(),hero:id,name:String(E().hero.d.nick||id),mon:alMon()?1:0,closing:closing?1:0}));
    }catch{}
  }
  // The bot is expected to run but is not, nothing explains it, nobody is at the PC.
  function alStoppedReason(){
    // A PvP hold keeps state.running true although the hero no longer fights: it counts as stopped for the alert.
    const pvpHold=state.running&&state.phase==='PVP_HOLD';
    // v.78: after a reload the PvP checkpoint is orphaned and the bot waits in PVP_REVIEW for a manual click; runIntent is gone, so alMon() is false. Still alert.
    const pvpReview=state.phase==='PVP_REVIEW'&&!manualStopped&&!explicitCharacterStop&&!state.running;
    if(!pvpReview&&(!alMon()||(state.running&&!pvpHold)||state.verificationResumeArmed))return null;
    // v.78: a PvP hold also blocks the death-return module ("Waiting: PvP unresolved"), so that module being RUN must not silence the alert.
    const pvpHoldPhase=state.phase==='PVP_HOLD';
    if(!pvpHoldPhase&&(rt.phase==='RUN'||chain.on||ml.phase==='RUN'))return null;
    try{if(dpLoad().pauseUntil>now())return null;}catch{}
    if(sched.switching||puzzleActive()||(!pvpHoldPhase&&schedHeroDead()))return null;
    if(E()?.allInit!==true)return null;
    return String(pvpHold?(state.message||'PvP hold'):rt.phase==='HOLD'?rt.msg:state.message||'stopped').slice(0,140);
  }
  // v.90: heartbeat to healthchecks.io. A window that cannot load (proxy error page, closed, frozen, PC asleep) cannot run
  // this script, so the silence is what raises the alarm there. Needs only the project's ping key, never the Discord link.
  const hc={at:0,status:'Heartbeat: not set up'};
  const hcUuid=k=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(k||'').trim());
  const hcKeyOk=()=>/^[\w-]{8,60}$/.test(String(rtCfg.hcKey||'').trim())&&!hcUuid(rtCfg.hcKey);
  function hcBeat(id,failWhy){
    const t=now();
    if(!hcKeyOk()){hc.status=hcUuid(rtCfg.hcKey)?'Heartbeat: that is a check UUID; per-hero needs the project Ping Key':rtCfg.hcKey?'Heartbeat: the key looks wrong':'Heartbeat: not set up';return;}
    if(t-hc.at<60000)return;hc.at=t;
    const url='https://hc-ping.com/'+String(rtCfg.hcKey).trim()+'/abby-'+id+(failWhy?'/fail':'')+'?create=1';
    const ok=()=>{hc.status='Heartbeat OK '+alHm()+(failWhy?' (reported stopped)':'');};
    const bad=w=>{hc.status='Heartbeat failed ('+w+')';};
    try{
      if(typeof GM_xmlhttpRequest==='function'){
        GM_xmlhttpRequest({method:failWhy?'POST':'GET',url,data:failWhy?String(failWhy).slice(0,200):undefined,timeout:15000,
          onload:r=>{(r.status>=200&&r.status<300)?ok():bad('HTTP '+r.status);},onerror:()=>bad('network'),ontimeout:()=>bad('timeout')});
      }else bad('no GM_xmlhttpRequest');
    }catch(e){bad(String(e?.message||e).slice(0,40));}
  }
  // v.94: private message to one player from every open window at once. One click, one message per window, random 2-8 s delay.
  const PM_KEY='ABBY_E1_PM_V1',PM_COOLDOWN_MS=60000;
  const pm={status:'',seen:'',busy:false,relay:''};
  const pmNameOk=v=>/^[\p{L}\p{N}_ .'-]{2,30}$/u.test(v);
  const pmClean=v=>String(v||'').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,150);
  function pmTypeAndSend(name,msg){
    const box=document.querySelector('.new-chat-window .magic-input');
    if(!box)return 'chat box not found';
    const text='@'+name.replace(/ /g,'_')+' '+msg;
    try{
      box.focus();
      try{const sel=getSelection();const r=document.createRange();r.selectNodeContents(box);sel.removeAllRanges();sel.addRange(r);document.execCommand('delete');}catch{}
      let ok=false;try{ok=document.execCommand('insertText',false,text);}catch{}
      if(!ok||!String(box.textContent||'').includes(msg.slice(0,10))){box.textContent=text;}
      box.dispatchEvent(new InputEvent('input',{bubbles:true,data:text,inputType:'insertText'}));
      for(const type of ['keydown','keypress','keyup'])box.dispatchEvent(new KeyboardEvent(type,{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true,cancelable:true}));
    }catch(e){return 'send failed: '+String(e?.message||e).slice(0,60);}
    return '';
  }
  function pmHandle(p){
    if(!p||typeof p!=='object'||!p.id||p.id===pm.seen)return;
    if(Math.abs(now()-Number(p.at))>180000)return;
    const name=String(p.name||''),msg=pmClean(p.msg);
    if(!pmNameOk(name)||!msg||/^[\/@]/.test(msg))return;
    pm.seen=p.id;
    const delay=200+Math.floor(Math.random()*1600);
    pm.status='PM queued, sending in '+Math.round(delay/1000)+' s';
    setTimeout(()=>{
      const err=pmTypeAndSend(name,msg);
      log(err?'PM_FAILED':'PM_SENT',{to:name,why:err||undefined,box:(document.querySelector('.new-chat-window .magic-input')?.textContent||'').slice(0,40)});
      pm.status=err?('PM not sent: '+err):('PM sent '+alHm()+' to '+name);
    },delay);
  }
  // v.94-96: windows in different Brave profiles do not share storage, so the message also travels through a free ntfy.sh topic
  // (the topic name is the shared secret; every window polls it every few seconds).
  const pmTopicOk=()=>/^[\w-]{12,60}$/.test(String(rtCfg.pmTopic||'').trim());
  function pmPublish(p){
    if(!pmTopicOk()||typeof GM_xmlhttpRequest!=='function')return;
    try{GM_xmlhttpRequest({method:'POST',url:'http://127.0.0.1:8765/'+String(rtCfg.pmTopic).trim(),headers:{'Content-Type':'text/plain'},data:JSON.stringify(p),timeout:15000,
      onload:r=>{if(!(r.status>=200&&r.status<300))pm.status='Relay send failed (HTTP '+r.status+')';},onerror:()=>{pm.status='Relay send failed (network)';},ontimeout:()=>{pm.status='Relay send failed (timeout)';}});}catch{}
  }
  // v.100: one open streaming connection per window (ntfy pushes the message instantly); reconnects by itself.
  const pmBootAt=Math.floor(Date.now()/1000)-2;
  let pmStreamReq=null,pmStreamLen=0,pmStreamBuf='',pmStreamAt=0,pmRetryAt=0,pmLastSeen=0,pmFails=0;
  function pmStreamLine(line){
    if(!line.trim())return;
    let ev;try{ev=JSON.parse(line);}catch{return;}
    pmStreamAt=now();pmFails=0;
    if(typeof ev.time==='number'&&ev.time>pmLastSeen&&ev.event!=='open')pmLastSeen=ev.time;
    if(ev.event==='open'||ev.event==='keepalive'){pm.relay='live '+alHm();return;}
    if(ev.event==='message'&&typeof ev.message==='string'){
      pm.relay='live '+alHm();
      try{pmHandle(JSON.parse(ev.message));}catch{}
    }
  }
  function pmStreamEnd(why,backoffMs){
    pmStreamReq=null;
    pmFails++;
    const wait=backoffMs||Math.min(20000,1000*pmFails)+Math.floor(Math.random()*1000);
    pmRetryAt=now()+wait;
    pm.relay='reconnecting ('+why+') '+alHm();
  }
  let pmBusyAt=0;
  function pmPoll(){
    if(!pmTopicOk()||typeof GM_xmlhttpRequest!=='function'){pm.relay='off (no topic)';return;}
    const t=now();
    if(t<pmRetryAt)return;
    if(pmStreamReq&&t-pmBusyAt<7000)return;
    pmStreamReq=true;pmBusyAt=t;
    const since=(pmLastSeen||pmBootAt)-5;
    try{
      GM_xmlhttpRequest({method:'GET',timeout:5000,url:'http://127.0.0.1:8765/'+String(rtCfg.pmTopic).trim()+'/json?poll=1&since='+since,
        onload:r=>{
          pmStreamReq=null;
          if(r.status===429){pmRetryAt=now()+60000+Math.floor(Math.random()*60000);pm.relay='limited (HTTP 429) '+alHm();return;}
          if(r.status<200||r.status>=300){pmRetryAt=now()+10000;pm.relay='check failed (HTTP '+r.status+') '+alHm();return;}
          pmFails=0;pm.relay='live '+alHm();
          String(r.responseText||'').split('\n').forEach(line=>{
            if(!line.trim())return;let ev;try{ev=JSON.parse(line);}catch{return;}
            if(typeof ev.time==='number'&&ev.time>pmLastSeen)pmLastSeen=ev.time;
            if(ev.event==='message'&&typeof ev.message==='string'){try{pmHandle(JSON.parse(ev.message));}catch{}}
          });
        },
        onerror:e=>{pmStreamReq=null;pmFails++;pmRetryAt=now()+Math.min(10000,2000*pmFails);pm.relay='check failed (network '+String((e&&(e.error||e.statusText))||'').slice(0,40)+') '+alHm();},
        ontimeout:()=>{pmStreamReq=null;pmFails++;pmRetryAt=now()+Math.min(10000,2000*pmFails);pm.relay='check failed (timeout) '+alHm();}});
    }catch(e){pmStreamReq=null;pm.relay='check failed ('+String(e?.message||e).slice(0,30)+')';}
  }
  function pmLoop(){try{pmPoll();}catch{}setTimeout(pmLoop,800+Math.floor(Math.random()*400));}
  setTimeout(pmLoop,1500);
    addEventListener('storage',e=>{
    if(e.key!==PM_KEY||!e.newValue)return;
    try{pmHandle(JSON.parse(e.newValue));}catch{}
  });
  function pmBroadcast(name,msg){
    name=String(name||'').trim();msg=pmClean(msg);
    if(!pmNameOk(name))return 'Player name looks wrong';
    if(!msg)return 'Type a message first';
    if(/^[\/@]/.test(msg))return 'The message cannot start with / or @';
    let last=0;try{last=Number(localStorage.getItem(PM_KEY+':last')||0);}catch{}
    if(now()-last<PM_COOLDOWN_MS)return 'Wait '+Math.ceil((PM_COOLDOWN_MS-(now()-last))/1000)+' s before the next one';
    const p={id:now()+'-'+Math.random().toString(36).slice(2,8),at:now(),name,msg};
    try{localStorage.setItem(PM_KEY+':last',String(now()));localStorage.setItem(PM_KEY,JSON.stringify(p));}catch{return 'Browser storage unavailable';}
    pmHandle(p);pmPublish(p);
    return '';
  }
  function alTick(){
    const t=now();
    if(t-al.tick<5000)return;al.tick=t;
    const id=heroId();if(!/^\d+$/.test(id)||!E()?.hero?.d)return;
    if(t-al.beat>=10000){al.beat=t;alBeatWrite(false);}
    try{
      const whyHc=alStoppedReason();
      hcBeat(id,whyHc&&al.stopSince&&t-al.stopSince>=AL_STOP_AFTER_MS&&t-al.inputAt>=AL_AWAY_MS?(String(E().hero.d.nick||id)+': '+whyHc):'');
    }catch{}
    if(!alUrlOk()){al.status=rtCfg.dcUrl?'Discord: the webhook link looks wrong':'Discord alerts: not set up';return;}
    if(rtCfg.dcOn===false){al.status='Discord alerts are off';return;}
    if(!/^Discord: (last|send)/.test(al.status))al.status='Discord alerts ON';
    // 1) own stop
    const why=alStoppedReason();
    if(!why)al.stopSince=0;
    else{
      if(!al.stopSince)al.stopSince=t;
      if(t-al.stopSince>=AL_STOP_AFTER_MS&&t-al.inputAt>=AL_AWAY_MS){
        alSend('stop:'+id,'⚠️ '+String(E().hero.d.nick||id)+': the bot stopped and needs you - '+why);
      }
    }
    // 2) silent windows: only the freshest window with the lowest hero id looks, so one message goes out
    if(t-al.check<15000)return;al.check=t;
    const beats=[];
    try{
      for(let i=0;i<localStorage.length;i++){
        const k=localStorage.key(i);if(!k||!k.startsWith(AL_BEAT))continue;
        let b=null;try{b=JSON.parse(localStorage.getItem(k)||'null');}catch{}
        if(!b||!Number.isFinite(b.t)||!/^\d+$/.test(String(b.hero))){continue;}
        if(t-b.t>AL_KEEP_MS){try{localStorage.removeItem(k);}catch{}continue;}
        beats.push(b);
      }
    }catch{return;}
    const fresh=beats.filter(b=>!b.closing&&t-b.t<30000);
    if(!fresh.length)return;
    const lead=fresh.reduce((m,b)=>Number(b.hero)<Number(m.hero)?b:m);
    if(String(lead.hero)!==id)return;
    for(const b of beats){
      if(!b.mon||String(b.hero)===id)continue;
      const age=t-b.t,gone=b.closing?age>AL_CLOSED_MS:age>AL_SILENT_MS;
      if(!gone)continue;
      alSend('off:'+b.hero,'\u{1f534} '+b.name+': no news for '+Math.round(age/60000)+' min - window closed, frozen or not in the game');
    }
  }
  function alStatus(){return {on:alOn(),heartbeat:hc.status,pmRelay:pm.relay,pmStatus:pm.status,pmTopicSet:pmTopicOk(),status:al.status,lastMsg:al.lastMsg,stopSince:al.stopSince,away:now()-al.inputAt>=AL_AWAY_MS};}
  document.addEventListener('pointerdown',alInput,true);document.addEventListener('keydown',alInput,true);
  addEventListener('pagehide',()=>alBeatWrite(true));
  // ---- Daily heroic mail: 09:00 Europe/Warsaw, each hero starts at its own random minute within 10 minutes ----
  const MA_FMT=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
  const MA_START=9*3600,MA_SPREAD=600,MA_END=12*3600;
  function maWarsaw(ms){const o={};for(const x of MA_FMT.formatToParts(new Date(ms)))o[x.type]=x.value;return {date:o.year+'-'+o.month+'-'+o.day,sec:(+o.hour)*3600+(+o.minute)*60+(+o.second)};}
  const maKey=()=>RT_KEY+':mailday:'+String(E()?.hero?.d?.account??'')+':'+heroId();
  function maOffset(date){let h=2166136261;const q=heroId()+':'+date;for(let i=0;i<q.length;i++){h^=q.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h%MA_SPREAD;}
  function maRead(){try{const r=JSON.parse(localStorage.getItem(maKey())||'null');return r&&typeof r==='object'?r:null;}catch{return null;}}
  function maWrite(rec){try{localStorage.setItem(maKey(),JSON.stringify(rec));}catch{}}
  const ma={lastTry:0,fails:0,empty:0,msg:''};
  function maNote(msg,fail){
    if(!chain.daily)return;
    const w=maWarsaw(now());
    maWrite({date:w.date,state:fail?'failed':'done',note:String(msg).slice(0,160),at:now()});
    log('MAIL_DAILY_RESULT',{state:fail?'failed':'done',note:String(msg).slice(0,160)});
  }
  function maStatus(){
    try{
      const w=maWarsaw(now()),rec=maRead(),off=/^\d+$/.test(heroId())?maOffset(w.date):0,st=MA_START+off;
      const hh=String(Math.floor(st/3600)).padStart(2,'0')+':'+String(Math.floor(st%3600/60)).padStart(2,'0');
      return {enabled:!!rtCfg.mailAuto,names:mlNames(),todayStart:hh,today:rec&&rec.date===w.date?rec:null,warsawDate:w.date};
    }catch(e){return {error:String(e?.message||e)};}
  }
  function maTick(){
    if(!rtCfg.mailAuto)return;
    const t=now();
    if(t-ma.lastTry<5000)return;
    ma.lastTry=t;
    if(!/^\d+$/.test(heroId())||!E()?.hero?.d||!E()?.map?.d)return;
    if(chain.on||rt.phase!=='IDLE'||ml.phase==='RUN')return;
    const w=maWarsaw(t),start=MA_START+maOffset(w.date);
    if(w.sec<start||w.sec>=MA_END)return;
    const rec=maRead();
    if(rec&&rec.date===w.date)return;                       // one attempt per hero per day
    const skip=(why)=>{maWrite({date:w.date,state:'skipped',note:why,at:t});log('MAIL_DAILY_SKIPPED',{why});};
    if(manualStopped||explicitCharacterStop)return skip('bot stopped manually');
    try{if(dpLoad().pauseUntil>t)return;}catch{}              // waiting out a death pause: try again later
    if(state.pending||activeBattle().active)return;
    if(rtBlocker(false))return;                              // transient: battle, loading, verification...
    const names=mlNames();
    if(!names.length)return skip('no recipient names set');
    const plan=mlPlan(true);
    if(!plan.bagSeen){if(++ma.empty>=6)return skip('bag empty or unreadable');return;}
    ma.empty=0;
    if(!plan.H)return skip('no unbound heroic items');
    const before=rt.msg;
    rtMailRun('daily');
    if(chain.on){maWrite({date:w.date,state:'run',note:'started, '+plan.H+' heroic item(s)',at:t});ma.fails=0;return;}
    ma.fails++;ma.lastTry=t+15000;
    log('MAIL_DAILY_NOT_STARTED',{msg:rt.msg,fails:ma.fails,before});
    if(ma.fails>=4){maWrite({date:w.date,state:'failed',note:'could not start: '+String(rt.msg).slice(0,100),at:t});}
  }
  function rtMountPanel(){
    const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
    rtTabBtn=el('button','','Return');rtTabBtn.type='button';
    rtTabBtn.onclick=()=>selectAbbyTab(rtTabBtn);
    document.querySelector('#abby-e1-universal-v03141 .abby-tabs')?.append(rtTabBtn);
    rtTabPanel=el('section');rtTabPanel.id='abby-e1-return-panel';rtTabPanel.hidden=true;
    rtStatus=el('div','abby-status');rtStatus.setAttribute('role','status');rtStatus.style.maxWidth='100%';rtStatus.style.textAlign='left';
    const actions=el('div','abby-actions');actions.style.marginTop='10px';
    for(const [label,cb] of [['Town',rtTownNow],['Mail run',()=>rtMailRun()],['Back to E1',rtBackButton],['Cancel',rtCancel]]){
      const b=el('button','',label);b.type='button';b.onclick=cb;if(label==='Mail run')b.title='Town, send the items, then back to E1, in one go';actions.append(b);
    }
    const sec=el('div','abby-section');
    const sw=(key,label)=>{
      const line=el('div','abby-line');line.style.margin='6px 0';
      const t=el('button','abby-switch',rtCfg[key]?'ON':'OFF');t.type='button';t.setAttribute('role','switch');t.setAttribute('aria-label',label);t.setAttribute('aria-checked',String(!!rtCfg[key]));
      t.onclick=()=>{rtCfg[key]=!rtCfg[key];rtSaveCfg();t.setAttribute('aria-checked',String(!!rtCfg[key]));t.textContent=rtCfg[key]?'ON':'OFF';};
      line.append(el('span','',label),t);return line;
    };
    const selWrap=el('div','abby-selector');selWrap.style.marginTop='8px';
    const select=el('select');
    select.append(new Option('Town: AUTO (nearest)','0'));
    for(const [id,name] of Object.entries(RT_TOWNS))select.append(new Option('Town: '+name,id));
    select.value=String(rtCfg.townMap);select.onchange=()=>{rtCfg.townMap=Number(select.value);rtSaveCfg();};
    selWrap.append(select);
    const dpWrap=el('div','abby-selector');dpWrap.style.marginTop='8px';
    const dpSel=el('select');
    dpSel.append(new Option('On deaths: normal (heal and return)','off'),new Option('On deaths: wait 1 h after 2 deaths with no kill','wait2'),new Option('On deaths: backup E1, then wait 1 h','backup'));
    dpSel.value=rtCfg.deathPolicy;dpSel.onchange=()=>{rtCfg.deathPolicy=dpSel.value;rtSaveCfg();dpRefreshUi();};
    const bkWrap=el('div','abby-selector');bkWrap.style.marginTop='6px';
    const bkSel=el('select');bkWrap.append(bkSel);
    const dpNote=el('div','abby-muted','');dpNote.style.margin='4px 0';
    function dpRefreshUi(){
      const single=planningMode==='single'&&selectionKnown,cur=single?profileId(CFG):'';
      bkWrap.style.display=rtCfg.deathPolicy==='backup'&&single?'':'none';
      if(bkSel.dataset.cur!==cur+'|'+profiles.length){
        bkSel.dataset.cur=cur+'|'+profiles.length;bkSel.textContent='';
        bkSel.append(new Option('Backup E1 for '+(single?CFG.name+' ('+CFG.mapName+')':'-')+': none','' ));
        for(const p of profiles){const id=profileId(p);if(id===cur)continue;bkSel.append(new Option('Backup: '+p.name+' - '+p.mapName,id));}
        bkSel.value=rtCfg.backups[cur]||'';
      }
      let t='';
      if(rtCfg.deathPolicy==='backup'&&planningMode!=='single')t='Backup E1s apply to single E1 profiles; groups use the 2-deaths rule.';
      else if(rtCfg.deathPolicy==='backup')t='A death sends the hero to the backup E1; a second death within 10 min there starts the 1 h wait, then it returns to the original E1.';
      else if(rtCfg.deathPolicy==='wait2')t='Two deaths with no kill between them: wait 1 h where the hero healed, then return to the same E1.';
      if(dpNote.textContent!==t)dpNote.textContent=t;
    }
    bkSel.onchange=()=>{if(planningMode==='single'&&selectionKnown){rtCfg.backups[profileId(CFG)]=bkSel.value;rtSaveCfg();}};
    dpWrap.append(dpSel);
    setInterval(()=>{if(dpSel.isConnected)dpRefreshUi();},1000);
    sec.append(sw('afterDeath','After death: heal, then return to E1'),dpWrap,bkWrap);
    const lfSec=el('div','abby-section');lfSec.style.marginTop='10px';
    const lfLine=el('div','abby-muted','');lfLine.style.margin='4px 0';
    const lfBtn=el('button','','Apply loot filter now');lfBtn.type='button';lfBtn.onclick=lfApplyNow;
    const mailSec=el('div','abby-section');mailSec.style.marginTop='10px';
    const nameRow=(label,key)=>{
      const line=el('div','abby-line');line.style.margin='6px 0';
      const inp=el('input');inp.type='text';inp.value=rtCfg[key];inp.placeholder='character name';inp.style.width='140px';inp.maxLength=40;
      inp.autocomplete='off';
      for(const ev of ['keydown','keyup','keypress'])inp.addEventListener(ev,e=>e.stopPropagation());
      inp.oninput=()=>{rtCfg[key]=inp.value;rtSaveCfg();};
      line.append(el('span','',label+' '),inp);return line;
    };
    const mailLine=el('div','abby-muted','');mailLine.style.margin='4px 0';
    const mailActions=el('div','abby-actions');
    const sendBtn=el('button','','Send items');sendBtn.type='button';sendBtn.onclick=mlStart;
    const stopBtn=el('button','','Stop sending');stopBtn.type='button';stopBtn.onclick=mlStop;
    mailActions.append(sendBtn,stopBtn);
    const namesLine=el('div','abby-line');namesLine.style.margin='6px 0';
    const namesInp=el('input');namesInp.type='text';namesInp.value=mlNames().join(', ');namesInp.placeholder='name1, name2, name3';namesInp.style.width='100%';namesInp.maxLength=400;namesInp.autocomplete='off';
    for(const ev of ['keydown','keyup','keypress'])namesInp.addEventListener(ev,e=>e.stopPropagation());
    namesInp.oninput=()=>{rtCfg.mailNames=namesInp.value.split(/[,;\n]/).map(x=>x.trim()).filter(Boolean).map(x=>x.slice(0,40)).slice(0,12);rtSaveCfg();};
    const namesCap=el('div','abby-muted','Heroic recipients in order (next name is used when a mailbox is full):');namesCap.style.margin='6px 0 2px';
    namesLine.append(namesInp);
    const maLine=el('div','abby-muted','');maLine.style.margin='4px 0';
    const heroicBtn=el('button','','Send heroic now');heroicBtn.type='button';heroicBtn.title='Town, send unbound heroic items to the list above, then back to E1';heroicBtn.onclick=()=>rtMailRun('heroic');
    mailActions.append(heroicBtn);
    const potLine=el('div','abby-line');potLine.style.margin='6px 0';
    const potInp=el('input');potInp.type='number';potInp.min='0';potInp.max='60';potInp.step='1';potInp.value=String(rtCfg.potStacks);potInp.style.width='56px';
    for(const ev of ['keydown','keyup','keypress'])potInp.addEventListener(ev,e=>e.stopPropagation());
    potInp.oninput=()=>{const v=Math.round(Number(potInp.value));if(Number.isFinite(v)&&v>=0&&v<=60){rtCfg.potStacks=v;rtSaveCfg();}};
    potLine.append(el('span','','Potions to hold (stacks of 15): '),potInp);
    mailSec.append(nameRow('Send unique items to:','mailUnique'),namesCap,namesLine,sw('mailAuto','Daily heroic mail at 09:00 (Warsaw)'),sw('potOn','Buy potions on the mail trip'),potLine,maLine,mailLine,mailActions);
    setInterval(()=>{
      if(!maLine.isConnected)return;
      const s=maStatus();let text='';
      if(s.error)text=s.error;
      else if(!s.enabled)text='Daily mail: off';
      else{const r=s.today;text='Daily mail '+s.todayStart+': '+(r?r.state+(r.note?' - '+r.note:''):'waiting');}
      if(maLine.textContent!==text)maLine.textContent=text;
    },1000);
    setInterval(()=>{
      if(!mailLine.isConnected)return;
      let text=ml.msg;
      if(ml.phase!=='RUN'&&ml.msg==='Idle')text='';
      if(mailLine.textContent!==text){mailLine.textContent=text;mailLine.style.display=text?'':'none';}
    },1000);
    const alSec=el('div','abby-section');alSec.style.marginTop='10px';
    const alCap=el('div','abby-muted','Discord alerts: only when a hero is offline or the bot stopped by itself and you are away.');alCap.style.margin='6px 0 2px';
    const alUrl=el('input');alUrl.type='password';alUrl.value=rtCfg.dcUrl||'';alUrl.placeholder='Discord webhook link';alUrl.style.width='100%';alUrl.maxLength=200;alUrl.autocomplete='off';
    const alUser=el('input');alUser.type='text';alUser.value=rtCfg.dcUser||'';alUser.placeholder='your Discord user ID (for the phone ping)';alUser.style.width='100%';alUser.maxLength=25;alUser.autocomplete='off';
    for(const inp of [alUrl,alUser])for(const ev of ['keydown','keyup','keypress'])inp.addEventListener(ev,e=>e.stopPropagation());
    alUrl.oninput=()=>{rtCfg.dcUrl=alUrl.value.trim();rtSaveCfg();};
    alUser.oninput=()=>{const v=alUser.value.trim();rtCfg.dcUser=/^\d{5,25}$/.test(v)?v:'';rtSaveCfg();};
    const hcIn=el('input');hcIn.type='password';hcIn.value=rtCfg.hcKey||'';hcIn.placeholder='healthchecks.io project ping key (heartbeat)';hcIn.style.width='100%';hcIn.maxLength=60;hcIn.autocomplete='off';
    for(const ev of ['keydown','keyup','keypress'])hcIn.addEventListener(ev,e=>e.stopPropagation());
    hcIn.oninput=()=>{rtCfg.hcKey=hcIn.value.trim();rtSaveCfg();hc.at=0;};
    const hcLine=el('div','abby-muted','');hcLine.style.margin='4px 0';
    setInterval(()=>{if(!hcLine.isConnected)return;if(hcLine.textContent!==hc.status)hcLine.textContent=hc.status;},1000);
    const alLine=el('div','abby-muted','');alLine.style.margin='4px 0';
    const alTest=el('button','','Send test message');alTest.type='button';
    alTest.onclick=()=>{alSend('test:'+now(),'✅ ABBY test from '+String(E()?.hero?.d?.nick||'this window')+' - alerts work',true);};
    const alActions=el('div','abby-actions');alActions.append(alTest);
    alSec.append(sw('dcOn','Discord alerts'),alUrl,alUser,alLine,alActions,hcIn,hcLine);
    setInterval(()=>{if(!alLine.isConnected)return;const s=al.status+(rtCfg.dcUser?'':' (no user ID: no phone ping)');if(alLine.textContent!==s)alLine.textContent=s;},1000);
    const pmSec=el('div','abby-section');pmSec.style.marginTop='10px';pmSec.style.paddingBottom='70px';
    const pmCap=el('div','abby-muted','Private message from every open window (one click = one message per window, all within ~2 s).');pmCap.style.margin='6px 0 2px';
    const pmName=el('input');pmName.type='text';pmName.placeholder='Player name';pmName.style.width='100%';pmName.maxLength=30;pmName.autocomplete='off';
    const pmTopic=el('input');pmTopic.type='password';pmTopic.value=rtCfg.pmTopic||'';pmTopic.placeholder='Relay topic (the same in every window)';pmTopic.style.width='100%';pmTopic.maxLength=60;pmTopic.autocomplete='off';
    pmTopic.oninput=()=>{rtCfg.pmTopic=pmTopic.value.trim();rtSaveCfg();};
    const pmMsg=el('input');pmMsg.type='text';pmMsg.placeholder='Message';pmMsg.style.width='100%';pmMsg.maxLength=150;pmMsg.autocomplete='off';
    for(const inp of [pmTopic,pmName,pmMsg])for(const ev of ['keydown','keyup','keypress'])inp.addEventListener(ev,e=>e.stopPropagation());
    const pmLine=el('div','abby-muted','');pmLine.style.margin='4px 0';
    const pmBtn=el('button','','Send from all windows');pmBtn.type='button';
    pmBtn.onclick=()=>{const err=pmBroadcast(pmName.value,pmMsg.value);if(err)pm.status=err;};
    const pmActions=el('div','abby-actions');pmActions.append(pmBtn);
    pmSec.append(pmCap,pmTopic,pmName,pmMsg,pmLine,pmActions);
    setInterval(()=>{if(!pmLine.isConnected)return;const tx=(pm.status?pm.status+' | ':'')+'Relay: '+(pm.relay||'waiting');if(pmLine.textContent!==tx)pmLine.textContent=tx;},1000);
    rtTabPanel.append(rtStatus,actions,sec,mailSec,alSec,pmSec);
    root.append(rtTabPanel);rtRender();
  }
  // A Web Worker keeps this module ticking when the tab is in the background; a plain interval is the fallback.
  function rtPulse(){const t=Date.now();if(t-rtLastPulse<250)return;rtLastPulse=t;rtTick();}
  function rtStopWorker(){try{rtWorker?.terminate();}catch{}rtWorker=null;try{if(rtWorkerURL)URL.revokeObjectURL(rtWorkerURL);}catch{}rtWorkerURL=null;}
  function rtStartTimers(){
    rtTimer=setInterval(rtPulse,1000);
    try{
      rtWorkerURL=URL.createObjectURL(new Blob(['setInterval(function(){postMessage(0)},400);'],{type:'application/javascript'}));
      rtWorker=new Worker(rtWorkerURL);
      rtWorker.onmessage=()=>rtPulse();
      rtWorker.onerror=()=>rtStopWorker();
    }catch{rtStopWorker();}
  }
  rtMountPanel();
  document.addEventListener('keydown',rtUserInput,true);
  document.addEventListener('pointerdown',rtUserInput,true);
  rtStartTimers();
  const rtPreviousDestroy=PAGE.ABBY_E1_UNIVERSAL_V03141.destroy;
  PAGE.ABBY_E1_UNIVERSAL_V03141.destroy=()=>{
    clearInterval(rtTimer);clearInterval(lfTimer);rtStopWorker();rtTabBtn?.remove();rtTabPanel?.remove();
    document.removeEventListener('keydown',rtUserInput,true);document.removeEventListener('pointerdown',rtUserInput,true);
    document.removeEventListener('keydown',alInput,true);document.removeEventListener('pointerdown',alInput,true);
    rtPreviousDestroy();
  };
  PAGE.ABBY_E1_UNIVERSAL_V03141.returnModule={status:()=>({phase:rt.phase,kind:rt.kind,stage:rt.stage,msg:rt.msg,target:rt.target,town:rt.town,cfg:{...rtCfg}}),
    town:rtTownNow,mailRun:()=>rtMailRun(),back:rtReturnNow,cancel:rtCancel,route:(from,to)=>rtRoute(from,to)};
  // ===== end Return module =====

  // ===== v.74 load watchdog: a window whose game never finished loading (white/black page) reloads itself =====
  // Per tab (sessionStorage), because all windows share one profile. Waits 90 s at first, then backs off, and alerts on Discord
  // when a window stays blank after several tries. A healthy window for 5 minutes resets the counter.
  const WD_KEY='ABBY_E1_LOADWD',WD_T0=Date.now();
  let wdBadSince=0,wdGoodSince=0,wdWait=0;
  function wdRead(){try{return JSON.parse(sessionStorage.getItem(WD_KEY)||'{}')||{};}catch{return {};}}
  function wdWrite(o){try{sessionStorage.setItem(WD_KEY,JSON.stringify(o));}catch{}}
  // v.76: a loaded window can still freeze. Running hero, no trip, no puzzle, and nothing at all has changed (map, tile, attacks, fights,
  // AFK moves) for 20 minutes: the bot's own AFK keep-alive moves the hero every ~14 minutes, so this means the page is frozen.
  let wdLifeKey='',wdLifeAt=Date.now();
  function wdFreezeCheck(st){
    const t=Date.now();
    const key=[mapId(),pos().x,pos().y,state.attacks,state.confirmedFights,state.movements,state.afkRecoveries,circuit.legs,circuit.arrivals,state.completedAppearances].join(':');
    if(key!==wdLifeKey){wdLifeKey=key;wdLifeAt=t;return;}
    const active=state.running&&rt.phase==='IDLE'&&!chain.on&&ml.phase==='IDLE'&&!puzzleActive()&&!state.verificationResumeArmed&&E()?.dead!==true;
    if(!active){wdLifeAt=t;return;}
    if(t-wdLifeAt<20*60*1000)return;
    const fr=Array.isArray(st.fr)?st.fr.filter(x=>t-x<3600*1000):[];
    if(fr.length>=3){alSend('frozen:'+st.id,'⚠️ A game window keeps freezing after reloads (tab '+st.id+') - needs you or a new IP');wdLifeAt=t;return;}
    fr.push(t);st.fr=fr;wdWrite(st);
    log('FREEZE_WATCHDOG_RELOAD',{idleMin:Math.round((t-wdLifeAt)/60000),map:mapId()});
    try{location.reload();}catch{}
  }
  // v.78: a PvP hold that stays for 6 minutes with no battle open does not clear by itself (it also blocks the death return). Reload once, like the manual F5.
  let wdPvpSince=0;
  function wdPvpHoldCheck(st){
    const t=Date.now();
    if(state.phase!=='PVP_HOLD'){wdPvpSince=0;return;}
    if(!wdPvpSince){wdPvpSince=t;return;}
    if(t-wdPvpSince<60*1000||activeBattle().active||puzzleActive())return;
    const pr=Array.isArray(st.pr)?st.pr.filter(x=>t-x<30*60*1000):[];
    if(pr.length>=1){wdPvpSince=t;return;}
    pr.push(t);st.pr=pr;wdWrite(st);
    log('PVP_HOLD_AUTO_RELOAD',{heldMin:Math.round((t-wdPvpSince)/60000),message:String(state.message||'').slice(0,100)});
    try{location.reload();}catch{}
  }
  function wdTick(){
    const t=Date.now(),ready=E()?.allInit===true;
    const st=wdRead();
    if(!st.id){st.id=Math.random().toString(36).slice(2,8);st.n=0;wdWrite(st);}
    if(ready){
      wdBadSince=0;if(!wdGoodSince)wdGoodSince=t;
      try{wdFreezeCheck(st);}catch{}
      try{wdPvpHoldCheck(st);}catch{}
      try{autoStalePvpReview();}catch{}
      if(st.n&&t-wdGoodSince>5*60*1000){st.n=0;wdWrite(st);log('LOAD_WATCHDOG_RESET',{});}
      return;
    }
    wdGoodSince=0;
    if(!wdBadSince){wdBadSince=t;wdWait=[90,90,180,300,600][Math.min(st.n||0,4)]*1000+Math.random()*20000;}
    const bad=t-wdBadSince;
    // Alert once the window has failed 3 reloads in a row and is still blank.
    if((st.n||0)>=3&&bad>60000)alSend('blank:'+st.id,'⚠️ A game window is stuck on a blank/not-loaded page (tab '+st.id+', '+(st.n)+' reloads tried) - needs you or a new IP');
    if(bad<wdWait)return;
    st.n=(st.n||0)+1;st.last=t;wdWrite(st);
    log('LOAD_WATCHDOG_RELOAD',{n:st.n,badSec:Math.round(bad/1000)});
    try{location.reload();}catch{}
  }
  setInterval(()=>{try{wdTick();}catch{}},10000);
  // ===== end load watchdog =====

  schedTimer=setInterval(()=>{try{if(!e2Active())schedTick();schedRender();}catch(error){sched.enabled=false;sched.manualStop=true;
    sched.error='Scheduler exception: '+String(error?.message||error);schedPersist();schedRender();}},1000);
  standaloneSchedulerSessionReady();schedRender();

  timer=setInterval(tick,CFG.tickMs);renderTimer=setInterval(render,1000);render();
})();