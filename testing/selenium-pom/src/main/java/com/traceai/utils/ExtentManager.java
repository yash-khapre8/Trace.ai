package com.traceai.utils;

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;
import com.aventstack.extentreports.reporter.configuration.Theme;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

public class ExtentManager {
    private static ExtentReports extent;

    public static synchronized ExtentReports getInstance() {
        if (extent == null) {
            Path reportDir = Paths.get("..", "reports", "extent").toAbsolutePath().normalize();
            try {
                Files.createDirectories(reportDir);
            } catch (Exception e) {
                throw new RuntimeException("Cannot create extent report directory", e);
            }
            String reportPath = reportDir.resolve("ExtentReport.html").toString();

            ExtentSparkReporter spark = new ExtentSparkReporter(reportPath);
            spark.config().setTheme(Theme.DARK);
            spark.config().setDocumentTitle("Trace.ai QA Automation Report");
            spark.config().setReportName("Trace.ai Selenium TestNG Execution");

            extent = new ExtentReports();
            extent.attachReporter(spark);
            extent.setSystemInfo("Application", "Trace.ai (MERN + AI)");
            extent.setSystemInfo("Environment", ConfigReader.get("baseUrl"));
            extent.setSystemInfo("Browser", "Chrome (Headless=" + ConfigReader.isHeadless() + ")");
        }
        return extent;
    }
}
