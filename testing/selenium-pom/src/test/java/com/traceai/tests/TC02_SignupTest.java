package com.traceai.tests;

import com.traceai.base.BaseTest;
import com.traceai.pages.DashboardPage;
import com.traceai.pages.SignupPage;
import com.traceai.utils.ConfigReader;
import org.testng.Assert;
import org.testng.annotations.Test;

public class TC02_SignupTest extends BaseTest {

    @Test(description = "TC_02: Signup Email Input Validation & Submission (invalid email, duplicate email, new unique email)")
    public void TC_02_signupEmailValidationAndSubmission() {
        SignupPage signupPage = new SignupPage(driver).open();

        // (a) Invalid email format rejected by HTML5 email validation
        logStep("Step (a): Testing invalid email format rejection");
        signupPage.fillForm("qa_invalid_test", "not-an-email", "Test@1234", "Test@1234");
        signupPage.submit();
        Assert.assertFalse(signupPage.isEmailFieldValid(), "Invalid email format should fail HTML5 validation");
        String validationMsg = signupPage.getEmailValidationMessage();
        Assert.assertFalse(validationMsg.isBlank(), "Browser validationMessage should be non-empty");
        Assert.assertTrue(driver.getCurrentUrl().contains("/signup"), "Should remain on /signup for invalid email");
        logStepWithScreenshot("Invalid email rejected with HTML5 validation: " + validationMsg, "TC_02a_invalid_email");

        // (b) Already-registered email rejected with proper backend message
        logStep("Step (b): Testing already-registered email rejection");
        signupPage.open();
        signupPage.signup("qa_dup_" + System.currentTimeMillis(), ConfigReader.get("qaEmail"), "Test@1234", "Test@1234");
        String dupError = signupPage.getErrorMessage();
        Assert.assertTrue(dupError.toLowerCase().contains("already exists"),
                "Expected duplicate user error message, got: " + dupError);
        logStepWithScreenshot("Duplicate email rejected with message: " + dupError, "TC_02b_duplicate_email");

        // (c) New unique email succeeds and logs user in
        logStep("Step (c): Testing new unique email signup");
        long ts = System.currentTimeMillis();
        String uniqueEmail = "qa.new." + ts + "@example.com";
        String uniqueUsername = "qa_new_" + ts;
        signupPage.open();
        signupPage.signup(uniqueUsername, uniqueEmail, "Test@1234", "Test@1234");

        DashboardPage dashboard = new DashboardPage(driver);
        Assert.assertTrue(dashboard.isLoaded(), "New user should land on Dashboard after signup");
        String token = dashboard.getLocalStorageItem("token");
        Assert.assertNotNull(token, "JWT token should be stored after signup");
        logStepWithScreenshot("New unique user signed up and logged in: " + uniqueEmail, "TC_02c_new_signup");
    }
}
