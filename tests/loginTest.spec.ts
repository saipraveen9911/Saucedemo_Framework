import { test, expect } from "@playwright/test";
import { allure } from "allure-playwright";
import { loginPage } from "../pages/loginPage";
import { setAllureMeta } from "../utils/allureHelper";

test.beforeEach(async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
});

test.describe(() => {
  test("Login with valid data @smoke", async ({ page }) => {
    const accessPage = new loginPage(page);
    /*
    await setAllureMeta({
      epic: "SauceDemo",
      feature: "Authentication",
      story: "Valid Login",
      severity: "critical",
      owner: "QA Team",
      description:
        "Verifies that a standard user can log in with valid credentials and is redirected to the inventory page.",
    });
    */
    await test.step("fill username", async () => {
      await accessPage.fillUsername("standard_user");
    });

    await test.step("fill Password", async () => {
      await accessPage.fillPassword("secret_sauce");
    });

    await test.step("clicking the login button", async () => {
      await accessPage.loginBtnClick();
    });

    expect(page.url()).toContain("inventory.html");
  });
});
