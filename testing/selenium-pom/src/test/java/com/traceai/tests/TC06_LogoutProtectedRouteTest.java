package com.traceai.tests;

import com.traceai.base.BaseTest;
import com.traceai.pages.DashboardPage;
import com.traceai.pages.LoginPage;
import com.traceai.utils.ConfigReader;
import org.testng.Assert;
import org.testng.annotations.Test;

public class TC06_LogoutProtectedRouteTest extends BaseTest {

    @Test(description = "TC_06: Verify Logout Clears Token and Protected Routes Redirect to Login")
    public void TC_06_verifyLogoutAndProtectedRoutes() {
        LoginPage loginPage = new LoginPage(driver).open();
        loginPage.login(ConfigReader.get("qaEmail"), ConfigReader.get("qaPassword"));

        DashboardPage dashboard = new DashboardPage(driver);
        Assert.assertTrue(dashboard.isLoaded(), "Dashboard should load after login");

        dashboard.logout();
        Assert.assertTrue(loginPage.isOnLoginPage(), "Should redirect to /login after clicking Sign Out");
        Assert.assertNull(loginPage.getLocalStorageItem("token"), "JWT token should be cleared from localStorage");
        logStepWithScreenshot("Logged out and token cleared", "TC_06_logged_out");

        logStep("Navigating directly to protected route /dashboard");
        driver.get(ConfigReader.get("baseUrl") + "/dashboard");
        Assert.assertTrue(loginPage.isOnLoginPage(), "Unauthenticated /dashboard access must redirect to /login");

        logStep("Navigating directly to protected route /submit");
        driver.get(ConfigReader.get("baseUrl") + "/submit");
        Assert.assertTrue(loginPage.isOnLoginPage(), "Unauthenticated /submit access must redirect to /login");
        logStepWithScreenshot("Protected routes /dashboard and /submit redirected to /login", "TC_06_protected_redirect");
    }
}
