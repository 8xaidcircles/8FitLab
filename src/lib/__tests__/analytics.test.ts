import { describe, expect, it } from "vitest";
import {
  ga4InitScript,
  gaConfigParams,
  isResultPath,
  sanitizeAnalyticsPath,
  sanitizeAnalyticsUrl,
  sanitizeReferrer,
  toAnalyticsEventData,
} from "../analytics";

const ID = "0b9f2c1e-4d5a-4b6c-8d7e-9f0a1b2c3d4e";
const ORIGIN = "https://example.com";

describe("sanitizeAnalyticsPath（GA に送るパス）", () => {
  it("結果ページの UUID を [id] に置き換え、以降のパスは残す", () => {
    expect(sanitizeAnalyticsPath(`/goal-fit/result/${ID}`)).toBe("/goal-fit/result/[id]");
    expect(sanitizeAnalyticsPath(`/goal-fit/result/${ID}/learning-path`)).toBe("/goal-fit/result/[id]/learning-path");
    expect(sanitizeAnalyticsPath(`/goal-fit/result/${ID.toUpperCase()}/`)).toBe("/goal-fit/result/[id]/");
  });

  it("結果ページ以外・UUID でない ID はそのまま", () => {
    expect(sanitizeAnalyticsPath("/")).toBe("/");
    expect(sanitizeAnalyticsPath("/goal-fit")).toBe("/goal-fit");
    expect(sanitizeAnalyticsPath(`/blog/${ID}`)).toBe(`/blog/${ID}`);
    expect(sanitizeAnalyticsPath("/goal-fit/result/abc")).toBe("/goal-fit/result/abc");
    expect(sanitizeAnalyticsPath(`/goal-fit/result/${ID}x`)).toBe(`/goal-fit/result/${ID}x`);
  });

  it("isResultPath は結果ページ配下だけ true", () => {
    expect(isResultPath(`/goal-fit/result/${ID}`)).toBe(true);
    expect(isResultPath(`/goal-fit/result/${ID}/learning-path`)).toBe(true);
    expect(isResultPath("/goal-fit/result/[id]")).toBe(true);
    expect(isResultPath("/goal-fit")).toBe(false);
  });
});

describe("sanitizeAnalyticsUrl", () => {
  it("結果ページの UUID を [id] にし、学習ロードマップも同様", () => {
    expect(sanitizeAnalyticsUrl(`${ORIGIN}/goal-fit/result/${ID}`, ORIGIN)).toEqual({
      page_location: `${ORIGIN}/goal-fit/result/[id]`,
      page_path: "/goal-fit/result/[id]",
    });
    expect(sanitizeAnalyticsUrl(`${ORIGIN}/goal-fit/result/${ID}/learning-path`, ORIGIN)).toEqual({
      page_location: `${ORIGIN}/goal-fit/result/[id]/learning-path`,
      page_path: "/goal-fit/result/[id]/learning-path",
    });
  });

  it("大文字の UUID も置き換え、ハッシュは取り除く", () => {
    const upper = ID.toUpperCase();
    expect(sanitizeAnalyticsUrl(`${ORIGIN}/goal-fit/result/${upper}#section`, ORIGIN)).toEqual({
      page_location: `${ORIGIN}/goal-fit/result/[id]`,
      page_path: "/goal-fit/result/[id]",
    });
  });

  it("結果ページのクエリはすべて取り除く", () => {
    expect(sanitizeAnalyticsUrl(`${ORIGIN}/goal-fit/result/${ID}?utm_source=x&foo=1`, ORIGIN)).toEqual({
      page_location: `${ORIGIN}/goal-fit/result/[id]`,
      page_path: "/goal-fit/result/[id]",
    });
  });

  it("/blog・/ などは変化しない", () => {
    expect(sanitizeAnalyticsUrl(`${ORIGIN}/`, ORIGIN)).toEqual({
      page_location: `${ORIGIN}/`,
      page_path: "/",
    });
    expect(sanitizeAnalyticsUrl(`${ORIGIN}/blog/hello`, ORIGIN)).toEqual({
      page_location: `${ORIGIN}/blog/hello`,
      page_path: "/blog/hello",
    });
  });

  it("utm_* は残り、internal は取り除かれる", () => {
    expect(sanitizeAnalyticsUrl(`${ORIGIN}/goal-fit?utm_source=x&internal=1&utm_medium=cpc`, ORIGIN)).toEqual({
      page_location: `${ORIGIN}/goal-fit?utm_source=x&utm_medium=cpc`,
      page_path: "/goal-fit",
    });
  });
});

describe("sanitizeReferrer", () => {
  it("結果ページのリファラーも UUID を [id] にする", () => {
    expect(sanitizeReferrer(`${ORIGIN}/goal-fit/result/${ID}?x=1`)).toBe(`${ORIGIN}/goal-fit/result/[id]`);
  });

  it("空や不正な値は空文字", () => {
    expect(sanitizeReferrer("")).toBe("");
    expect(sanitizeReferrer("not-a-url")).toBe("");
  });
});

describe("gaConfigParams / ga4InitScript（GA 初期化）", () => {
  it("config の引数に send_page_view: false が含まれる", () => {
    const params = gaConfigParams(`${ORIGIN}/goal-fit/result/${ID}`, ORIGIN);
    expect(params).toEqual({
      send_page_view: false,
      page_location: `${ORIGIN}/goal-fit/result/[id]`,
      page_path: "/goal-fit/result/[id]",
    });
  });

  it("初期化スクリプト本文に send_page_view:false と測定 ID が含まれる", () => {
    const script = ga4InitScript("G-TEST123");
    expect(script).toContain('gtag("config","G-TEST123"');
    expect(script).toContain("send_page_view:false");
    expect(script).toContain("/goal-fit/result/[id]");
  });
});

describe("toAnalyticsEventData（GA に送る event_data）", () => {
  it("assessment_id を取り除き、元のオブジェクトは変更しない", () => {
    const data = { goal_id: "frontend-developer", assessment_id: ID, stage: "learning" };
    expect(toAnalyticsEventData(data)).toEqual({ goal_id: "frontend-developer", stage: "learning" });
    expect(data).toEqual({ goal_id: "frontend-developer", assessment_id: ID, stage: "learning" });
  });

  it("assessment_id が無ければ同じ内容を返す", () => {
    expect(toAnalyticsEventData({ path: "/" })).toEqual({ path: "/" });
  });
});
