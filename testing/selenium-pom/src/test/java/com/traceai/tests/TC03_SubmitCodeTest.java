package com.traceai.tests;

import com.traceai.base.BaseTest;
import com.traceai.pages.DashboardPage;
import com.traceai.pages.LoginPage;
import com.traceai.pages.SubmitCodePage;
import com.traceai.utils.ConfigReader;
import org.testng.Assert;
import org.testng.annotations.Test;

public class TC03_SubmitCodeTest extends BaseTest {

    @Test(description = "TC_03: Verify Creation of a New Code Submission and AI Review Rendering")
    public void TC_03_verifyCodeSubmissionAndReview() {
        logStep("Logging in as QA user");
        LoginPage loginPage = new LoginPage(driver).open();
        loginPage.login(ConfigReader.get("qaEmail"), ConfigReader.get("qaPassword"));

        DashboardPage dashboard = new DashboardPage(driver);
        Assert.assertTrue(dashboard.isLoaded(), "Dashboard should load after login");

        logStep("Navigating to Submit Code page");
        dashboard.clickNewReview();

        SubmitCodePage submitPage = new SubmitCodePage(driver);
        Assert.assertTrue(submitPage.isLoaded(), "Submit Code page with Monaco editor should load");

        String sampleCode = "function add(a,b){ return a+b; }";
        submitPage.selectLanguage("javascript");
        submitPage.enterCode(sampleCode);
        logStepWithScreenshot("Entered sample code into Monaco editor", "TC_03_before_submit");

        submitPage.clickSubmit();
        submitPage.waitForReviewResult();

        Assert.assertFalse(submitPage.getSummaryText().isBlank(), "AI review summary should render");
        Assert.assertTrue(submitPage.isIssuesCardDisplayed(), "AI issues card should render");
        Assert.assertEquals(submitPage.getComplexityValuesCount(), 2, "Time and Space complexity should render");

        submitPage.openLearningMode();
        Assert.assertFalse(submitPage.getLearningModeText().isBlank(), "Optimized code / Learning Mode should render");
        logStepWithScreenshot("AI review sections and Learning Mode rendered successfully", "TC_03_review_rendered");
    }
}
