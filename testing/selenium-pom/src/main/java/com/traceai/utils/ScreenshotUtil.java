package com.traceai.utils;

import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.text.SimpleDateFormat;
import java.util.Date;

public class ScreenshotUtil {

    public static String captureScreenshot(WebDriver driver, String namePrefix) {
        String timestamp = new SimpleDateFormat("yyyyMMdd_HHmmss_SSS").format(new Date());
        String safeName = namePrefix.replaceAll("[^a-zA-Z0-9_-]", "_");
        String fileName = safeName + "_" + timestamp + ".png";

        Path screenshotsDir = Paths.get("..", "screenshots").toAbsolutePath().normalize();
        try {
            Files.createDirectories(screenshotsDir);
            File srcFile = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
            Path destPath = screenshotsDir.resolve(fileName);
            Files.copy(srcFile.toPath(), destPath);
            return destPath.toString();
        } catch (IOException e) {
            throw new RuntimeException("Failed to capture screenshot: " + fileName, e);
        }
    }

    public static String captureBase64(WebDriver driver) {
        return ((TakesScreenshot) driver).getScreenshotAs(OutputType.BASE64);
    }
}
