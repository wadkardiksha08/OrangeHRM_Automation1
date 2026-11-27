import { MyInfoPage } from "../PageObjects/MyInfoObject.spec.js";

export class MyInfoAction extends MyInfoPage {

    /**
     * 
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Expect} expect 
     */

    constructor(page, expect) {
        super(page, expect);

    }
    async ClickOnMyInfoMenu() {
        await this.MyInfoMenu.click();
    }
    async personalDetailsText() {
        var personalDetailsText = await this.personalDetails.textContent();
        await this.expect(personalDetailsText).toContain("Personal Details");
    }
    async EnterFirstName(firstName) {
        await this.firstName.fill(firstName);
    }
    async EnterMiddleName(middleName) {
        await this.middleName.fill(middleName);
    }
    async EnterLastName(lastName) {
        await this.lastName.fill(lastName);
    }
    async SelectNationality(nationality) {
        await this.nationality_dropdown.click();
    }
    async SelectMaritalStatus(maritalStatus) {
        await this.marital_status_dropdown.click();
    }
    async EnterDateOfBirth(dateOfBirth) {
        await this.date_of_birth.fill(dateOfBirth);
    }
    async selectMaleGender() {
        await this.male_radio.click();
    }
    async selectFemaleGender() {
        await this.female_radio.click();
    }
    async EnterEmployeeId(employeeId) {
        await this.EmployeeId.fill(employeeId);
    }
    async EnterOtherId(otherId) {
        await this.OtherId.fill(otherId);
    }   
    async EnterDriverLicenseNumber(driverLicenseNumber) {
        await this.DriverLicenseNumber.fill(driverLicenseNumber);
    }
    async EnterLicenseExpiryDate(licenseExpiryDate) {
        await this.LicenseExpiryDate.fill(licenseExpiryDate);
    }   
    async ClickOnSaveButton() {
        await this.SaveButton.click();
    }
}