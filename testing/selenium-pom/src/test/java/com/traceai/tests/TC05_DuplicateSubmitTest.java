package com.traceai.tests;

import com.traceai.base.BaseTest;
import com.traceai.pages.DashboardPage;
import com.traceai.pages.LoginPage;
import com.traceai.pages.SubmitCodePage;
import com.traceai.utils.ApiHelper;
import com.traceai.utils.ConfigReader;
import org.testng.Assert;
import org.testng.annotations.Test;

public class TC05_DuplicateSubmitTest extends BaseTest {

    @Test(description = "TC_05: Final Submission Confirmation & UI Duplicate Lock on Rapid Double-Click")
    public void TC_05_duplicateSubmissionLock() {
        String token = ApiHelper.ensureQaUserAndGetToken();
        int countBefore = ApiHelper.getHistoryTotalCount(token);
        logStep("History count before submission: " + countBefore);

        LoginPage loginPage = new LoginPage(driver).open();
        loginPage.login(ConfigReader.get("qaEmail"), ConfigReader.get("qaPassword"));

        DashboardPage dashboard = new DashboardPage(driver);
        Assert.assertTrue(dashboard.isLoaded(), "Dashboard should load");
        dashboard.clickNewReview();

        SubmitCodePage submitPage = new SubmitCodePage(driver);
        Assert.assertTrue(submitPage.isLoaded(), "Submit Code page should load");
        submitPage.enterCode("function dupCheck(n) { return n * 2; }");

        boolean buttonLocked = submitPage.rapidDoubleClickSubmitAndCheckDisabled();
        submitPage.waitForReviewResult();

        int countAfter = ApiHelper.getHistoryTotalCount(token);
        logStep("History count after rapid double-click: " + countAfter + " (buttonLocked=" + buttonLocked + ")");
        logStepWithScreenshot("After rapid double-click submission", "TC_05_duplicate_lock");

        Assert.assertTrue(buttonLocked, "Submit button should be disabled immediately after first click");
        Assert.assertEquals(countAfter, countBefore + 1,
                "Exactly ONE new submission should be created on rapid double-click");
    }
}
