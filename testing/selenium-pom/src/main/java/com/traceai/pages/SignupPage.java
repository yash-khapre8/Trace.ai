package com.traceai.pages;

import com.traceai.base.BasePage;
import com.traceai.utils.ConfigReader;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

public class SignupPage extends BasePage {
    private final By usernameInput = By.id("username");
    private final By emailInput = By.id("email");
    private final By passwordInput = By.id("password");
    private final By confirmPasswordInput = By.id("confirmPassword");
    private final By signupButton = By.cssSelector("button.btn-primary[type='submit']");
    private final By errorMessage = By.cssSelector(".error-message");

    public SignupPage(WebDriver driver) {
        super(driver);
    }

    public SignupPage open() {
        driver.get(ConfigReader.get("baseUrl") + "/signup");
        wait.waitForVisible(usernameInput);
        logger.info("Opened Signup page");
        return this;
    }

    public void fillForm(String username, String email, String password, String confirmPassword) {
        type(usernameInput, username);
        type(emailInput, email);
        type(passwordInput, password);
        type(confirmPasswordInput, confirmPassword);
    }

    public void submit() {
        click(signupButton);
    }

    public void signup(String username, String email, String password, String confirmPassword) {
        logger.info("Submitting signup for email: {}", email);
        fillForm(username, email, password, confirmPassword);
        submit();
    }

    public boolean isEmailFieldValid() {
        WebElement el = wait.waitForVisible(emailInput);
        return (Boolean) ((JavascriptExecutor) driver).executeScript("return arguments[0].checkValidity();", el);
    }

    public String getEmailValidationMessage() {
        WebElement el = wait.waitForVisible(emailInput);
        return (String) ((JavascriptExecutor) driver).executeScript("return arguments[0].validationMessage;", el);
    }

    public String getErrorMessage() {
        return getText(errorMessage);
    }
}
