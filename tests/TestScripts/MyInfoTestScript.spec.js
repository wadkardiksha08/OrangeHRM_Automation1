
import { test, expect } from '@playwright/test';

import { LoginAction } from '../PageActions/LoginPageAction.spec.js';
import { MyInfoAction } from '../PageActions/MyInfoAction.spec.js';

test.describe('My Info Module Tests', () => {

    test('Verify My Info Page Filters', async ({ page }) => {
        const loginRef = new LoginAction(page, expect);

        await loginRef.launchbrowserandgotourl(
            'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );

        await loginRef.enterusername('Admin');

        await loginRef.enterpassword('admin123');

        await loginRef.clickonloginbutton();

        const myInfoRef = new MyInfoAction(page, expect);

        await myInfoRef.ClickOnMyInfoMenu();
        await myInfoRef.personalDetailsText();      
        await myInfoRef.EnterEmployeeId('12345');
        await myInfoRef.EnterOtherId('54321');
        await myInfoRef.EnterDriverLicenseNumber('B12345678');
        await myInfoRef.EnterLicenseExpiryDate('2025-12-31');
        await myInfoRef.ClickOnSaveButton();
        await myInfoRef.EnterFirstName('John');
        await myInfoRef.EnterMiddleName('MD');
        await myInfoRef.EnterLastName('Deo');
        await myInfoRef.SelectNationality('Indian');
        await myInfoRef.SelectMaritalStatus('Single');
        await myInfoRef.EnterDateOfBirth('2004-09-15');
        await myInfoRef.selectMaleGender();
        await loginRef.closebrowser();

    });

});
