package com.traceai.pages;

import com.traceai.base.BasePage;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

public class SubmitCodePage extends BasePage {
    private final By monacoContainer = By.cssSelector(".editor-wrapper .monaco-editor");
    private final By languageSelect = By.cssSelector("select.language-select");
    private final By submitButton = By.cssSelector("button.btn-trace");
    private final By resultSection = By.cssSelector(".result-section .review-result");
    private final By summaryText = By.cssSelector(".summary-card p");
    private final By issuesCard = By.cssSelector(".issues-card");
    private final By complexityValues = By.cssSelector(".complexity-card .complexity-item .value");
    private final By learningModeButton = By.cssSelector("button.btn-learning-mode");
    private final By learningModeWrapper = By.cssSelector(".learning-mode-wrapper");

    public SubmitCodePage(WebDriver driver) {
        super(driver);
    }

    public boolean isLoaded() {
        wait.waitForUrlContains("/submit");
        return isDisplayed(monacoContainer);
    }

    public void selectLanguage(String langValue) {
        WebElement selectEl = wait.waitForVisible(languageSelect);
        new Select(selectEl).selectByValue(langValue);
    }

    public void enterCode(String code) {
        wait.waitForVisible(monacoContainer);
        WebDriverWait monacoWait = new WebDriverWait(driver, Duration.ofSeconds(15));
        monacoWait.until(d -> Boolean.TRUE.equals(((JavascriptExecutor) d)
                .executeScript("return !!(window.monaco && window.monaco.editor && window.monaco.editor.getEditors().length > 0);")));
        ((JavascriptExecutor) driver).executeScript(
                "var ed = window.monaco.editor.getEditors()[0];" +
                "var model = ed.getModel();" +
                "ed.focus();" +
                "ed.executeEdits('qa-automation', [{ range: model.getFullModelRange(), text: arguments[0], forceMoveMarkers: true }]);",
                code
        );
        logger.info("Entered code into Monaco editor ({} chars)", code.length());
    }

    public void clickSubmit() {
        logger.info("Clicking Review Code button");
        click(submitButton);
    }

    public boolean rapidDoubleClickSubmitAndCheckDisabled() {
        WebElement btn = wait.waitForClickable(submitButton);
        ((JavascriptExecutor) driver).executeScript(
                "var b = arguments[0];" +
                "b.scrollIntoView({block: 'center'});" +
                "window.__btnWasDisabled = false;" +
                "var obs = new MutationObserver(function() { if (b.disabled) window.__btnWasDisabled = true; });" +
                "obs.observe(b, { attributes: true, attributeFilter: ['disabled'] });" +
                "b.click();" +
                "setTimeout(function() { b.click(); }, 5);",
                btn
        );
        waitForReviewResult();
        Boolean wasDisabled = (Boolean) ((JavascriptExecutor) driver).executeScript("return !!window.__btnWasDisabled;");
        logger.info("Rapid double-click executed; button entered disabled state during processing: {}", wasDisabled);
        return Boolean.TRUE.equals(wasDisabled);
    }

    public boolean isSubmitButtonDisabled() {
        WebElement btn = wait.waitForPresence(submitButton);
        return !btn.isEnabled();
    }

    public void waitForReviewResult() {
        new WebDriverWait(driver, Duration.ofSeconds(20))
                .until(ExpectedConditions.visibilityOfElementLocated(resultSection));
        logger.info("AI ReviewResult section rendered");
    }

    public String getSummaryText() {
        return getText(summaryText);
    }

    public boolean isIssuesCardDisplayed() {
        return isDisplayed(issuesCard);
    }

    public int getComplexityValuesCount() {
        wait.waitForVisible(complexityValues);
        return driver.findElements(complexityValues).size();
    }

    public void openLearningMode() {
        click(learningModeButton);
        WebElement wrapper = wait.waitForVisible(learningModeWrapper);
        ((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({block: 'center'});", wrapper);
        wait.waitForVisible(By.cssSelector(".learning-mode .code-comparison pre.code-block code"));
        logger.info("Opened Learning Mode comparison");
    }

    public String getLearningModeText() {
        WebElement el = wait.waitForVisible(By.cssSelector(".learning-mode .code-comparison"));
        String text = el.getText();
        if (text == null || text.isBlank()) {
            text = (String) ((JavascriptExecutor) driver).executeScript("return arguments[0].textContent;", el);
        }
        return text;
    }
}
