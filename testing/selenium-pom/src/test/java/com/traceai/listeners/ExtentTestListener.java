package com.traceai.listeners;

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.MediaEntityBuilder;
import com.aventstack.extentreports.Status;
import com.traceai.base.BaseTest;
import com.traceai.utils.ExtentManager;
import com.traceai.utils.ScreenshotUtil;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.WebDriver;
import org.testng.ITestContext;
import org.testng.ITestListener;
import org.testng.ITestResult;

public class ExtentTestListener implements ITestListener {
    private static final Logger logger = LogManager.getLogger(ExtentTestListener.class);
    private static final ExtentReports extent = ExtentManager.getInstance();

    @Override
    public void onTestStart(ITestResult result) {
        String testName = result.getMethod().getMethodName();
        String description = result.getMethod().getDescription();
        ExtentTest test = extent.createTest(testName, description != null ? description : "");
        BaseTest.setExtentTest(test);
        logger.info("=== START TEST: {} ===", testName);
    }

    @Override
    public void onTestSuccess(ITestResult result) {
        ExtentTest test = BaseTest.getExtentTest();
        if (test != null) {
            test.log(Status.PASS, "Test passed: " + result.getMethod().getMethodName());
        }
        logger.info("=== PASS TEST: {} ===", result.getMethod().getMethodName());
    }

    @Override
    public void onTestFailure(ITestResult result) {
        ExtentTest test = BaseTest.getExtentTest();
        Object instance = result.getInstance();
        if (instance instanceof BaseTest baseTest && baseTest.getDriver() != null) {
            WebDriver driver = baseTest.getDriver();
            ScreenshotUtil.captureScreenshot(driver, "FAIL_" + result.getMethod().getMethodName());
            if (test != null) {
                String base64 = ScreenshotUtil.captureBase64(driver);
                test.fail(result.getThrowable(),
                        MediaEntityBuilder.createScreenCaptureFromBase64String(base64).build());
            }
        } else if (test != null) {
            test.fail(result.getThrowable());
        }
        logger.error("=== FAIL TEST: {} ===", result.getMethod().getMethodName(), result.getThrowable());
    }

    @Override
    public void onTestSkipped(ITestResult result) {
        ExtentTest test = BaseTest.getExtentTest();
        if (test != null) {
            test.log(Status.SKIP, "Test skipped: " + result.getThrowable());
        }
        logger.warn("=== SKIP TEST: {} ===", result.getMethod().getMethodName());
    }

    @Override
    public void onFinish(ITestContext context) {
        extent.flush();
        logger.info("ExtentReport flushed to testing/reports/extent/ExtentReport.html");
    }
}
