package com.riftwatch.game;
import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebView;
import android.webkit.WebViewClient;
public class MainActivity extends Activity {
 private WebView game;
 @Override public void onCreate(Bundle state){super.onCreate(state);game=new WebView(this);game.setBackgroundColor(0xff080e19);game.getSettings().setJavaScriptEnabled(true);game.getSettings().setDomStorageEnabled(true);game.getSettings().setAllowFileAccess(false);game.getSettings().setAllowContentAccess(false);game.setWebViewClient(new WebViewClient());setContentView(game);immersive();game.loadUrl("file:///android_asset/index.html");}
 private void immersive(){getWindow().getDecorView().setSystemUiVisibility(5894);}
 @Override public void onWindowFocusChanged(boolean focus){super.onWindowFocusChanged(focus);if(focus)immersive();}
 @Override protected void onPause(){game.evaluateJavascript("if(typeof checkpoint==='function')checkpoint()",null);game.onPause();super.onPause();}
 @Override protected void onResume(){super.onResume();if(game!=null)game.onResume();}
 @Override public void onBackPressed(){game.evaluateJavascript("if(typeof G!=='undefined'&&G&&!G.over&&!G.paused)pauseGame();else home()",null);}
}
