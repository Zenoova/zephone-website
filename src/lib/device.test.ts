import assert from "node:assert/strict";
import { test } from "node:test";

import { detectPlatform } from "./device.ts";

const ua = {
  mac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15",
  iphone: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
  ipad: "Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
  android: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36",
  samsung: "Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36",
  huawei: "Mozilla/5.0 (Linux; Android 12; HUAWEI P40 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Mobile Safari/537.36",
  harmony: "Mozilla/5.0 (Phone; OpenHarmony 5.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36 ArkWeb/4.1.6.1 Mobile HuaweiBrowser/5.0.1.300",
  windows: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
  linux: "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:127.0) Gecko/20100101 Firefox/127.0",
};

test("tells the platforms apart; a Huawei phone is an Android phone", () => {
  assert.equal(detectPlatform({ userAgent: ua.mac, maxTouchPoints: 0 }), "macos");
  assert.equal(detectPlatform({ userAgent: ua.iphone }), "ios");
  assert.equal(detectPlatform({ userAgent: ua.ipad }), "ios");
  assert.equal(detectPlatform({ userAgent: ua.android }), "android");
  assert.equal(detectPlatform({ userAgent: ua.samsung }), "android");
  assert.equal(detectPlatform({ userAgent: ua.huawei }), "android");
  assert.equal(detectPlatform({ userAgent: ua.harmony }), "android");
  assert.equal(detectPlatform({ userAgent: ua.windows }), "windows");
  assert.equal(detectPlatform({ userAgent: ua.linux }), "linux");
});

test("an iPad in desktop mode (a Mac with a touch screen) is an iPad, a real Mac is a Mac", () => {
  assert.equal(detectPlatform({ userAgent: ua.mac, maxTouchPoints: 5 }), "ios");
  assert.equal(detectPlatform({ userAgent: ua.mac, maxTouchPoints: 0 }), "macos");
});
