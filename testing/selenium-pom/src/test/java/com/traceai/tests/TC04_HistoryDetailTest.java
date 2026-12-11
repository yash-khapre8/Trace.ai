package com.traceai.tests;

import com.traceai.base.BaseTest;
import com.traceai.pages.DashboardPage;
import com.traceai.pages.LoginPage;
import com.traceai.pages.SubmissionDetailPage;
import com.traceai.utils.ApiHelper;
import com.traceai.utils.ConfigReader;
import org.testng.Assert;
import org.testng.annotations.Test;

public class TC04_HistoryDetailTest extends BaseTest {

    @Test(description = "TC_04: Locate and Open a Submission from Dashboard History")
    public void TC_04_locateAndOpenSubmissionFromHistory() {
        String token = ApiHelper.ensureQaUserAndGetToken();
        String expectedCode = "function multiply(x, y) { return x * y; } // TC_04_" + System.currentTimeMillis();

        int count = ApiHelper.getHistoryTotalCount(token);
        if (count < 2) {
            ApiHelper.createSubmission(token, "function seedOne() { return 1; }", "javascript");
        }
        ApiHelper.createSubmission(token, expectedCode, "javascript");
        logStep("Ensured >= 2 submissions exist via API; newest contains unique marker");

        LoginPage loginPage = new LoginPage(driver).open();
        loginPage.login(ConfigReader.get("qaEmail"), ConfigReader.get("qaPassword"));

        DashboardPage dashboard = new DashboardPage(driver);
        Assert.assertTrue(dashboard.isLoaded(), "Dashboard should load");
        Assert.assertTrue(dashboard.getSubmissionCards().size() >= 2, "At least 2 submission cards should be visible");
        logStepWithScreenshot("Dashboard history loaded with submissions", "TC_04_dashboard_history");

        dashboard.openSubmissionByIndex(0);

        SubmissionDetailPage detailPage = new SubmissionDetailPage(driver);
        Assert.assertTrue(detailPage.isLoaded(), "Submission Detail page should load");
        String actualCode = detailPage.getOriginalCode();
        Assert.assertTrue(actualCode.contains("multiply(x, y)"),
                "Expected submission code to contain 'multiply(x, y)', got: " + actualCode);
        Assert.assertTrue(detailPage.isReviewResultDisplayed(), "AI ReviewResult should be displayed on detail page");
        Assert.assertFalse(detailPage.getSummaryText().isBlank(), "Review summary should be non-empty");
        logStepWithScreenshot("Submission Detail verified with code and AI review", "TC_04_submission_detail");
    }
}
