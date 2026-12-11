package com.traceai.tests;

import com.traceai.base.BaseTest;
import com.traceai.pages.DashboardPage;
import com.traceai.pages.LoginPage;
import com.traceai.utils.ConfigReader;
import org.testng.Assert;
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;

public class TC01_LoginTest extends BaseTest {

    @DataProvider(name = "loginData")
    public Object[][] loginData() {
        return new Object[][]{
                {ConfigReader.get("qaEmail"), ConfigReader.get("qaPassword"), true, "Valid credentials"},
                {ConfigReader.get("qaEmail"), "WrongPass@999", false, "Invalid password"}
        };
    }

    @Test(dataProvider = "loginData", description = "TC_01: Verify User Login with valid and invalid credentials")
    public void TC_01_verifyUserLogin(String email, String password, boolean expectSuccess, String scenario) {
        logStep("Scenario: " + scenario + " (" + email + ")");
        LoginPage loginPage = new LoginPage(driver).open();
        loginPage.login(email, password);

        if (expectSuccess) {
            DashboardPage dashboard = new DashboardPage(driver);
            Assert.assertTrue(dashboard.isLoaded(), "Expected to land on Dashboard after valid login");
            String token = dashboard.getLocalStorageItem("token");
            Assert.assertNotNull(token, "JWT token should be stored in localStorage");
            Assert.assertFalse(token.isBlank(), "JWT token should not be blank");
            logStepWithScreenshot("Logged in successfully; token stored and Dashboard loaded", "TC_01_valid_login");
        } else {
            // Known failure if DEF-001 is present: api.js 401 interceptor triggers window.location.href='/login' and wipes error state
            logStep("Asserting error message is displayed (Known Defect: DEF-001 if page reloads on 401)");
            Assert.assertTrue(loginPage.isErrorDisplayed(), "Error message should be displayed for invalid password [DEF-001]");
            String errText = loginPage.getErrorMessage();
            Assert.assertTrue(errText.toLowerCase().contains("invalid"), "Expected 'Invalid credentials', got: " + errText);
            Assert.assertTrue(loginPage.isOnLoginPage(), "User should remain on /login page");
            logStepWithScreenshot("Invalid login rejected with error: " + errText, "TC_01_invalid_login");
        }
    }
}
