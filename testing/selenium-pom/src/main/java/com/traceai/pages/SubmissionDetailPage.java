package com.traceai.pages;

import com.traceai.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class SubmissionDetailPage extends BasePage {
    private final By originalCodeBlock = By.cssSelector(".original-code-section pre.code-block code");
    private final By reviewResult = By.cssSelector(".submission-main .review-result");
    private final By summaryText = By.cssSelector(".summary-card p");
    private final By backButton = By.cssSelector("button.back-button");

    public SubmissionDetailPage(WebDriver driver) {
        super(driver);
    }

    public boolean isLoaded() {
        wait.waitForUrlContains("/submission/");
        return isDisplayed(originalCodeBlock);
    }

    public String getOriginalCode() {
        return getText(originalCodeBlock);
    }

    public boolean isReviewResultDisplayed() {
        return isDisplayed(reviewResult);
    }

    public String getSummaryText() {
        return getText(summaryText);
    }

    public void goBackToDashboard() {
        click(backButton);
    }
}
