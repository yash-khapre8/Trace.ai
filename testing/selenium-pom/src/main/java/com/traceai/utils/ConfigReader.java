package com.traceai.utils;

import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

public class ConfigReader {
    private static final Properties properties = new Properties();

    static {
        try (InputStream is = ConfigReader.class.getClassLoader().getResourceAsStream("config.properties")) {
            if (is != null) {
                properties.load(is);
            } else {
                throw new RuntimeException("config.properties not found in classpath");
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to load config.properties", e);
        }
    }

    public static String get(String key) {
        String sysProp = System.getProperty(key);
        if (sysProp != null && !sysProp.isBlank()) {
            return sysProp;
        }
        return properties.getProperty(key);
    }

    public static boolean isHeadless() {
        String val = System.getProperty("headless");
        if (val != null && !val.isBlank()) {
            return Boolean.parseBoolean(val);
        }
        return Boolean.parseBoolean(properties.getProperty("headless", "true"));
    }

    public static int getTimeout() {
        return Integer.parseInt(properties.getProperty("timeoutSeconds", "15"));
    }
}
