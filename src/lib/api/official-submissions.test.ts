import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchOfficialSubmissions } from "./official-submissions";

afterEach(() => vi.unstubAllGlobals());

describe("Codeforces history", () => {
  it("distinguishes an actual empty history from an upstream failure", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ status: "OK", result: [] })))
      .mockResolvedValueOnce(new Response(JSON.stringify({ status: "FAILED", comment: "Unavailable" })))
      .mockResolvedValueOnce(new Response("Bad gateway", { status: 502 }));
    vi.stubGlobal("fetch", fetchMock);
    expect(await fetchOfficialSubmissions("test")).toEqual([]);
    expect(await fetchOfficialSubmissions("test")).toBeNull();
    expect(await fetchOfficialSubmissions("test")).toBeNull();
  });
  it("marks results from Codeforces explicitly", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: "OK", result: [{ id: 1, verdict: "OK" }] }))));
    expect(await fetchOfficialSubmissions("test")).toEqual([{ id: 1, verdict: "OK", source: "codeforces" }]);
  });
});
