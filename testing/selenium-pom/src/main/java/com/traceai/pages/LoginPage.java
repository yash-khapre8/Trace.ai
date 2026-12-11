package com.traceai.pages;

import com.traceai.base.BasePage;
import com.traceai.utils.ConfigReader;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LoginPage extends BasePage {
    private final By emailInput = By.id("email");
    private final By passwordInput = By.id("password");
    private final By loginButton = By.cssSelector("button.btn-primary[type='submit']");
    private final By errorMessage = By.cssSelector(".error-message");
    private final By signupLink = By.cssSelector("a[href='/signup']");

    public LoginPage(WebDriver driver) {
        super(driver);
    }

    public LoginPage open() {
        driver.get(ConfigReader.get("baseUrl") + "/login");
        wait.waitForVisible(emailInput);
        logger.info("Opened Login page");
        return this;
    }

    public void login(String email, String password) {
        logger.info("Attempting login for email: {}", email);
        type(emailInput, email);
        type(passwordInput, password);
        click(loginButton);
    }

    public String getErrorMessage() {
        return getText(errorMessage);
    }

    public boolean isErrorDisplayed() {
        return isDisplayed(errorMessage);
    }

    public boolean isOnLoginPage() {
        return driver.getCurrentUrl().contains("/login") && isDisplayed(loginButton);
    }

    public void goToSignup() {
        click(signupLink);
    }
}
