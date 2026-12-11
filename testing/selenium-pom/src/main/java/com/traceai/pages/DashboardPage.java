package com.traceai.pages;

import com.traceai.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

import java.util.List;

public class DashboardPage extends BasePage {
    private final By headerTitle = By.cssSelector("header.dashboard-header h2");
    private final By newReviewButton = By.cssSelector("header.dashboard-header button.btn-new-submission");
    private final By signOutButton = By.xpath("//nav//button[normalize-space()='Sign Out']");
    private final By submissionCards = By.cssSelector(".submissions-list .submission-card");
    private final By loadingBanner = By.cssSelector(".submissions-section .loading");

    public DashboardPage(WebDriver driver) {
        super(driver);
    }

    public boolean isLoaded() {
        wait.waitForUrlContains("/dashboard");
        return isDisplayed(headerTitle);
    }

    public void clickNewReview() {
        logger.info("Navigating to Submit Code page");
        click(newReviewButton);
    }

    public void logout() {
        logger.info("Clicking Sign Out button");
        click(signOutButton);
        wait.waitForUrlContains("/login");
    }

    public List<WebElement> getSubmissionCards() {
        try {
            wait.waitForInvisibility(loadingBanner);
        } catch (Exception ignored) {
        }
        wait.waitForVisible(submissionCards);
        return driver.findElements(submissionCards);
    }

    public void openSubmissionByIndex(int index) {
        List<WebElement> cards = getSubmissionCards();
        if (index < 0 || index >= cards.size()) {
            throw new IndexOutOfBoundsException("No submission card at index " + index + " (found " + cards.size() + ")");
        }
        logger.info("Opening submission card at index {}", index);
        WebElement card = cards.get(index);
        ((org.openqa.selenium.JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({block: 'center'});", card);
        ((org.openqa.selenium.JavascriptExecutor) driver).executeScript("arguments[0].click();", card);
    }
}
