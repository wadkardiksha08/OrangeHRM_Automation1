import { LoginPage } from "../PageObjects/LoginPageObject.spec.js";

export class LoginAction extends LoginPage{

      /**
 * @param {import('playwright').Page} page
 * @param {import('playwright').expect} expect
 */



    constructor(page,expect){
        super(page,expect);

    }

    async enterusername(username){
        await this.username.scrollIntoViewIfNeeded();
        await this.username.fill(username);

    }

    async enterpassword(password){
        await this.password.scrollIntoViewIfNeeded();
        await this.password.fill(password);
    }

    async clickonloginbutton(){
        await this.loginbutton.scrollIntoViewIfNeeded();
        await this.loginbutton.click();
    }

    async waitforsometime(seconds){
        await this.page.waitForTimeout(seconds*1000);
    }


}