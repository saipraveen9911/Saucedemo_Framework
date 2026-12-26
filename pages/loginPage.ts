import { Page, Locator } from "@playwright/test";

export class loginPage {
  readonly webPage: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;

  //creating the constructor for variables
  constructor(page: Page) {
    this.webPage = page;
    this.username = page.getByPlaceholder("Username");
    this.password = page.getByPlaceholder("Password");
    this.loginButton = page.getByRole("button", { name: "Login" });
  }

  //function to fill username in webpage
  async fillUsername(user: string): Promise<void> {
    await this.username.fill(user);
  }

  //function to fill password in loginPage
  async fillPassword(pswd: string): Promise<void> {
    await this.password.fill(pswd);
  }

  //function to click login button
  async loginBtnClick(): Promise<void> {
    await this.loginButton.click();
  }

  //complete function to login iclude username fill
  async loginfunction(user: string, pswd: string) {
    await this.fillUsername(user);
    await this.fillPassword(pswd);
    await this.loginBtnClick();
  }
}
