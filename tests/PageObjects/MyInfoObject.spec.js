
import { BaseClass } from "../BaseLibrary/BaseClass.spec.js";

export class MyInfoPage extends BaseClass {
    /**
     * 
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Expect} expect 
     */

    constructor(page, expect) {
        super(page, expect);

        this.MyInfoMenu = this.page.locator("//span[text()='My Info']");
        this.personalDetails = this.page.locator("//h6[text()='Personal Details']");
        this.firstName = this.page.locator("//input[@name='firstName']");
        this.middleName = this.page.locator("//input[@name='middleName']");
        this.lastName = this.page.locator("//input[@name='lastName']");
        this.EmployeeId = this.page.locator("//label[text()='Employee Id']//parent::div//following-sibling::div//input");
       this.OtherId = this.page.locator("//label[contains (text(),'Other Id')]//parent::div//following-sibling::div//input");
       this.DriverLicenseNumber = this.page.locator("//label[normalize-space()=\"Driver's License Number\"]/parent::div/following-sibling::div//input");
       this.LicenseExpiryDate = this.page.locator("//label[contains(text(),'License Expiry Date')]//parent::div//following-sibling::div//input");
       this.nationality_dropdown = page.locator("//label[normalize-space()='Nationality']/parent::div/following-sibling::div//i"); 
        this.marital_status_dropdown = page.locator("//label[normalize-space()='Marital Status']/parent::div/following-sibling::div//i"); 
        this.date_of_birth = page.locator("//label[normalize-space()='Date of Birth']/parent::div/following-sibling::div//input");
       this.male_radio = page.locator("//label[normalize-space()='Male']"); 
        this.female_radio = page.locator("//label[normalize-space()='Female']");  
       this.SaveButton = this.page.locator("//h6[normalize-space()='Personal Details']/following-sibling::form//button[normalize-space()='Save']");

    }
}
