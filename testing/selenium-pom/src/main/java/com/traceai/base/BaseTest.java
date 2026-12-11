package com.traceai.base;

import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.MediaEntityBuilder;
import com.traceai.utils.ApiHelper;
import com.traceai.utils.ConfigReader;
import com.traceai.utils.ScreenshotUtil;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.BeforeSuite;

import java.time.Duration;

public abstract class BaseTest {
    protected WebDriver driver;
    protected final Logger logger = LogManager.getLogger(this.getClass());
    private static final ThreadLocal<ExtentTest> extentTestThreadLocal = new ThreadLocal<>();

    public static void setExtentTest(ExtentTest test) {
        extentTestThreadLocal.set(test);
    }

    public static ExtentTest getExtentTest() {
        return extentTestThreadLocal.get();
    }

    @BeforeSuite(alwaysRun = true)
    public void ensureTestUser() {
        ApiHelper.ensureQaUserAndGetToken();
        logger.info("Verified QA test user exists via API: {}", ConfigReader.get("qaEmail"));
    }

    @BeforeMethod(alwaysRun = true)
    public void setUp() {
        ChromeOptions options = new ChromeOptions();
        if (ConfigReader.isHeadless()) {
            options.addArguments("--headless=new");
        }
        options.addArguments("--window-size=1440,900");
        options.addArguments("--no-sandbox");
        options.addArguments("--disable-dev-shm-usage");

        driver = new ChromeDriver(options);
        driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(3));
        logger.info("Initialized ChromeDriver (headless={})", ConfigReader.isHeadless());
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        if (driver != null) {
            driver.quit();
            logger.info("Closed ChromeDriver");
        }
        extentTestThreadLocal.remove();
    }

    public WebDriver getDriver() {
        return driver;
    }

    protected void logStep(String message) {
        logger.info(message);
        ExtentTest test = getExtentTest();
        if (test != null) {
            test.info(message);
        }
    }

    protected void logStepWithScreenshot(String message, String screenshotName) {
        logger.info(message);
        ScreenshotUtil.captureScreenshot(driver, screenshotName);
        ExtentTest test = getExtentTest();
        if (test != null) {
            String base64 = ScreenshotUtil.captureBase64(driver);
            test.info(message, MediaEntityBuilder.createScreenCaptureFromBase64String(base64).build());
        }
    }
}
