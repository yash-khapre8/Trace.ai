package com.traceai.utils;

import com.google.gson.JsonObject;
import com.google.gson.JsonParser;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

public class ApiHelper {
    private static final HttpClient client = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .build();

    public static String ensureQaUserAndGetToken() {
        String apiUrl = ConfigReader.get("apiUrl");
        String email = ConfigReader.get("qaEmail");
        String password = ConfigReader.get("qaPassword");
        String username = ConfigReader.get("qaUsername");

        String token = login(apiUrl, email, password);
        if (token != null) {
            return token;
        }

        // Try signup if login failed
        JsonObject body = new JsonObject();
        body.addProperty("username", username);
        body.addProperty("email", email);
        body.addProperty("password", password);

        HttpRequest req = HttpRequest.newBuilder()
                .uri(URI.create(apiUrl + "/auth/signup"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(body.toString()))
                .build();
        try {
            HttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() == 201 || res.statusCode() == 200) {
                JsonObject json = JsonParser.parseString(res.body()).getAsJsonObject();
                return json.getAsJsonObject("data").get("token").getAsString();
            }
            // Retry login in case username collided
            token = login(apiUrl, email, password);
            if (token != null) return token;
            throw new RuntimeException("Failed to create or login QA user: " + res.statusCode() + " " + res.body());
        } catch (Exception e) {
            throw new RuntimeException("API error during ensureQaUserAndGetToken", e);
        }
    }

    private static String login(String apiUrl, String email, String password) {
        JsonObject body = new JsonObject();
        body.addProperty("email", email);
        body.addProperty("password", password);

        HttpRequest req = HttpRequest.newBuilder()
                .uri(URI.create(apiUrl + "/auth/login"))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(body.toString()))
                .build();
        try {
            HttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() == 200) {
                JsonObject json = JsonParser.parseString(res.body()).getAsJsonObject();
                return json.getAsJsonObject("data").get("token").getAsString();
            }
            return null;
        } catch (Exception e) {
            return null;
        }
    }

    public static int getHistoryTotalCount(String token) {
        String apiUrl = ConfigReader.get("apiUrl");
        HttpRequest req = HttpRequest.newBuilder()
                .uri(URI.create(apiUrl + "/review/history?page=1&limit=10"))
                .header("Authorization", "Bearer " + token)
                .GET()
                .build();
        try {
            HttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() != 200) {
                throw new RuntimeException("History API failed: " + res.statusCode() + " " + res.body());
            }
            JsonObject json = JsonParser.parseString(res.body()).getAsJsonObject();
            return json.getAsJsonObject("data").getAsJsonObject("pagination").get("total").getAsInt();
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch history count", e);
        }
    }

    public static void createSubmission(String token, String code, String language) {
        String apiUrl = ConfigReader.get("apiUrl");
        JsonObject body = new JsonObject();
        body.addProperty("code", code);
        body.addProperty("language", language);

        HttpRequest req = HttpRequest.newBuilder()
                .uri(URI.create(apiUrl + "/review/submit"))
                .header("Content-Type", "application/json")
                .header("Authorization", "Bearer " + token)
                .POST(HttpRequest.BodyPublishers.ofString(body.toString()))
                .build();
        try {
            HttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());
            if (res.statusCode() != 200) {
                throw new RuntimeException("Submit API failed: " + res.statusCode() + " " + res.body());
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to create submission via API", e);
        }
    }
}
