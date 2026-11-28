import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetGaPageViewStateForTests, sendGaPageView } from "../ga-page-view";
import { track } from "../track";

const ID = "4fc055db-1234-5678-9abc-def012345678";
const ORIGIN = "https://example.com";

describe("sendGaPageView（手動 page_view）", () => {
  const gtag = vi.fn();

  beforeEach(() => {
    resetGaPageViewStateForTests();
    gtag.mockReset();
    vi.stubGlobal("window", { gtag });
    vi.stubGlobal("document", { title: "Test Title", referrer: "" });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    resetGaPageViewStateForTests();
  });

  it("同じパスで再描画しても page_view は 1 回", () => {
    const href = `${ORIGIN}/goal-fit`;
    expect(sendGaPageView("/goal-fit", "", href, ORIGIN, "")).toBe(true);
    expect(sendGaPageView("/goal-fit", "", href, ORIGIN, "")).toBe(false);
    expect(gtag.mock.calls.filter((c) => c[0] === "event" && c[1] === "page_view")).toHaveLength(1);
  });

  it("パスが変わると 1 回増える（結果ページへの移動）", () => {
    sendGaPageView("/goal-fit", "", `${ORIGIN}/goal-fit`, ORIGIN, "");
    sendGaPageView(`/goal-fit/result/${ID}`, "", `${ORIGIN}/goal-fit/result/${ID}`, ORIGIN, "");
    const pageViews = gtag.mock.calls.filter((c) => c[0] === "event" && c[1] === "page_view");
    expect(pageViews).toHaveLength(2);
    expect(pageViews[1][2]).toMatchObject({
      page_location: `${ORIGIN}/goal-fit/result/[id]`,
      page_path: "/goal-fit/result/[id]",
      page_referrer: `${ORIGIN}/goal-fit`,
    });
  });

  it("gtag に渡した全引数に UUID を含まない", () => {
    sendGaPageView(`/goal-fit/result/${ID}`, "?x=1", `${ORIGIN}/goal-fit/result/${ID}?x=1#hash`, ORIGIN, `${ORIGIN}/goal-fit/result/${ID}`);
    const dumped = JSON.stringify(gtag.mock.calls);
    expect(dumped).not.toContain(ID);
    expect(dumped).toContain("/goal-fit/result/[id]");
  });
});

describe("track（GA イベントの UUID 漏れ防止）", () => {
  const gtag = vi.fn();
  const fetchMock = vi.fn().mockResolvedValue({ ok: true });

  beforeEach(() => {
    gtag.mockReset();
    fetchMock.mockClear();
    vi.stubGlobal("window", {
      gtag,
      location: { href: `${ORIGIN}/goal-fit/result/${ID}`, origin: ORIGIN, pathname: `/goal-fit/result/${ID}`, search: "" },
    });
    vi.stubGlobal("fetch", fetchMock);
    vi.stubGlobal("localStorage", {
      getItem: () => null,
      setItem: () => {},
    });
    vi.stubGlobal("crypto", { randomUUID: () => "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee" });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("gtag へ渡す引数に UUID を含まず、自社 API には assessment_id を残す", () => {
    track("learning_path_viewed", { goal_id: "frontend-developer", assessment_id: ID });
    const dumped = JSON.stringify(gtag.mock.calls);
    expect(dumped).not.toContain(ID);
    expect(dumped).toContain("/goal-fit/result/[id]");
    expect(gtag).toHaveBeenCalledWith(
      "event",
      "learning_path_viewed",
      expect.objectContaining({
        goal_id: "frontend-developer",
        page_location: `${ORIGIN}/goal-fit/result/[id]`,
        page_path: "/goal-fit/result/[id]",
      }),
    );
    expect(JSON.stringify(gtag.mock.calls[0][2])).not.toContain("assessment_id");

    const body = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(body.event_data.assessment_id).toBe(ID);
  });
});
