package com.vagabondbible.app;

import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.fail;

import android.os.SystemClock;
import android.webkit.WebView;
import androidx.test.core.app.ActivityScenario;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.TimeUnit;
import org.junit.Test;
import org.junit.runner.RunWith;

@RunWith(AndroidJUnit4.class)
public class LaunchTest {
    @Test
    public void showsNativeLandingScreen() throws InterruptedException {
        try (ActivityScenario<MainActivity> app = ActivityScenario.launch(MainActivity.class)) {
            long deadline = SystemClock.elapsedRealtime() + 15000;
            String state = null;
            while (SystemClock.elapsedRealtime() < deadline) {
                ArrayBlockingQueue<String> result = new ArrayBlockingQueue<>(1);
                app.onActivity(activity -> {
                    assertNotNull("Capacitor bridge did not start", activity.getBridge());
                    WebView view = activity.getBridge().getWebView();
                    if (!view.isShown()) return;
                    view.evaluateJavascript(
                        "(() => {" +
                        "const button = document.querySelector('[data-testid=button-start-studying-native]');" +
                        "const logo = document.querySelector('[data-testid=native-header-logo] img');" +
                        "if (button && button.offsetHeight && logo && logo.naturalWidth) return 'ready';" +
                        "return location.origin + ' ' + document.readyState + ' root=' + !!document.getElementById('root');" +
                        "})()", result::offer);
                });
                state = result.poll(500, TimeUnit.MILLISECONDS);
                if ("\"ready\"".equals(state)) return;
                SystemClock.sleep(150);
            }
            fail("Sea Scroll landing controls did not appear. Last WebView state: " + state);
        }
    }
}
