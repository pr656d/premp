// Google's OAuth consent screen for Cadence links to /privacy; publishing the
// app depends on that page existing and keeping these statements.
import { describe, expect, it } from "vitest";
import { screen, within } from "@testing-library/react";
import { PAGES } from "@/components/notebook/PageNav";
import { renderAt } from "./render";

describe("Cadence privacy policy", () => {
  it("renders the policy with its required links", async () => {
    await renderAt("/privacy");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Privacy");
    expect(screen.queryByText("this page was torn out")).toBeNull();

    const text = document.body.textContent ?? "";
    expect(text).toContain("Cadence");
    expect(text).toMatch(/not offered to the public/);
    expect(text).toMatch(/don't sell your data/);
    expect(text).toMatch(/Limited Use requirements/);

    const href = (name: RegExp) => screen.getByRole("link", { name }).getAttribute("href");
    expect(href(/User Data Policy/)).toBe(
      "https://developers.google.com/terms/api-services-user-data-policy",
    );
    expect(href(/myaccount\.google\.com\/permissions/)).toBe(
      "https://myaccount.google.com/permissions",
    );
    const removing = screen.getByRole("heading", { level: 2, name: "Removing access" })
      .parentElement!;
    expect(
      within(removing).getByRole("link", { name: "hello@premp.in" }).getAttribute("href"),
    ).toBe("mailto:hello@premp.in");
  });

  it("keeps the hidden Contents page under it out of the tab order", async () => {
    await renderAt("/privacy");
    const hidden = [...document.querySelectorAll('[aria-hidden="true"] a')];
    expect(hidden.length).toBeGreaterThan(0);
    for (const link of hidden) expect(link.getAttribute("tabindex")).toBe("-1");
  });

  it("stays out of the notebook's contents", async () => {
    expect(PAGES.map((p) => p.to)).not.toContain("/privacy");
    await renderAt("/index-page");
    expect(screen.queryByRole("link", { name: /privacy/i })).toBeNull();
  });
});
