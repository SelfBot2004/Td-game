package com.riftwatch.game;
import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebView;
import android.webkit.WebViewClient;
public class MainActivity extends Activity {
 private WebView game;
 @Override public void onCreate(Bundle state){super.onCreate(state);game=new WebView(this);game.setBackgroundColor(0xff080e19);game.getSettings().setJavaScriptEnabled(true);game.getSettings().setDomStorageEnabled(true);game.getSettings().setAllowFileAccess(false);game.getSettings().setAllowContentAccess(false);game.addJavascriptInterface(new DiagnosticsBridge(),"RiftAndroid");game.setWebViewClient(new WebViewClient());setContentView(game);immersive();game.loadUrl("file:///android_asset/index.html");}
 public class DiagnosticsBridge {
 private long lastImpact;
 @android.webkit.JavascriptInterface public void impact(boolean strong){
  runOnUiThread(()->{long now=android.os.SystemClock.uptimeMillis();if(!game.hasWindowFocus()||now-lastImpact<180)return;lastImpact=now;game.performHapticFeedback(strong?android.view.HapticFeedbackConstants.LONG_PRESS:android.view.HapticFeedbackConstants.CLOCK_TICK);});
 }
 @android.webkit.JavascriptInterface public void copy(String report){runOnUiThread(()->{android.content.ClipboardManager c=(android.content.ClipboardManager)getSystemService(CLIPBOARD_SERVICE);c.setPrimaryClip(android.content.ClipData.newPlainText("Riftwatch diagnostics",report));android.widget.Toast.makeText(MainActivity.this,"Diagnostics copied",android.widget.Toast.LENGTH_SHORT).show();});}
 @android.webkit.JavascriptInterface public String device(){try{org.json.JSONObject o=new org.json.JSONObject();o.put("model",android.os.Build.MODEL);o.put("manufacturer",android.os.Build.MANUFACTURER);o.put("android",android.os.Build.VERSION.RELEASE);o.put("sdk",android.os.Build.VERSION.SDK_INT);o.put("cores",Runtime.getRuntime().availableProcessors());android.app.ActivityManager.MemoryInfo m=new android.app.ActivityManager.MemoryInfo();((android.app.ActivityManager)getSystemService(ACTIVITY_SERVICE)).getMemoryInfo(m);o.put("ramBytes",m.totalMem);o.put("availableRamBytes",m.availMem);return o.toString();}catch(Exception e){return "{}";}}
 }
 private void immersive(){getWindow().getDecorView().setSystemUiVisibility(5894);}
 @Override public void onWindowFocusChanged(boolean focus){super.onWindowFocusChanged(focus);if(focus)immersive();}
 @Override protected void onPause(){game.evaluateJavascript("if(typeof checkpoint==='function')checkpoint()",null);game.onPause();super.onPause();}
 @Override protected void onResume(){super.onResume();if(game!=null)game.onResume();}
 @Override public void onBackPressed(){game.evaluateJavascript("if(typeof G!=='undefined'&&G&&!G.over&&!G.paused)pauseGame();else home()",null);}
}
