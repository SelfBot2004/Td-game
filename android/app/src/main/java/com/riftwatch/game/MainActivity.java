package com.riftwatch.game;
import android.app.Activity;
import android.os.Bundle;
import android.content.Intent;
import android.net.Uri;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import android.view.View;
import android.webkit.WebView;
import android.webkit.WebViewClient;
public class MainActivity extends Activity {
 private WebView game;
 private static final int OPEN_SAVE=4801, CREATE_SAVE=4802, MAX_SAVE=8*1024*1024;
 private static final String GAME_PAGE="file:///android_asset/index.html";
 private int pickerRequest;
 private boolean fileBusy;
 private String outgoingSave;
 @Override public void onCreate(Bundle state){super.onCreate(state);game=new WebView(this);game.setBackgroundColor(0xff080e19);game.getSettings().setJavaScriptEnabled(true);game.getSettings().setDomStorageEnabled(true);game.getSettings().setAllowFileAccess(false);game.getSettings().setAllowContentAccess(false);game.addJavascriptInterface(new DiagnosticsBridge(),"RiftAndroid");game.setWebChromeClient(new WebChromeClient());
  game.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView view,String url){return !GAME_PAGE.equals(url);}
   @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest request){return !GAME_PAGE.equals(request.getUrl().toString());}
  });setContentView(game);immersive();game.loadUrl(GAME_PAGE);}
 private void toast(String message){
  if(!isFinishing()&&!isDestroyed())android.widget.Toast.makeText(this,message,android.widget.Toast.LENGTH_SHORT).show();
 }
 private void chooseSaveFile(int request,String outgoing){
  if(pickerRequest!=0||fileBusy||isFinishing()||isDestroyed()||!GAME_PAGE.equals(game.getUrl()))return;
  if(request==CREATE_SAVE&&(outgoing==null||outgoing.length()>MAX_SAVE)){toast("Save is too large to export");return;}
  Intent pick=new Intent(request==OPEN_SAVE?Intent.ACTION_OPEN_DOCUMENT:Intent.ACTION_CREATE_DOCUMENT);
  pick.addCategory(Intent.CATEGORY_OPENABLE);
  pick.setType(request==OPEN_SAVE?"*/*":"application/json");
  if(request==CREATE_SAVE)pick.putExtra(Intent.EXTRA_TITLE,"riftwatch-save.json");
  try{pickerRequest=request;outgoingSave=outgoing;startActivityForResult(pick,request);}
  catch(android.content.ActivityNotFoundException e){pickerRequest=0;outgoingSave=null;toast("Android file picker unavailable");}
 }
 @Override protected void onActivityResult(int request,int result,Intent selection){
  super.onActivityResult(request,result,selection);
  if(request!=OPEN_SAVE&&request!=CREATE_SAVE)return;
  final String raw=outgoingSave;
  outgoingSave=null;pickerRequest=0;
  if(result!=RESULT_OK||selection==null)return;
  final Uri uri=selection.getData();
  if(uri==null||!"content".equals(uri.getScheme())){toast("No save file selected");return;}
  if(request==CREATE_SAVE&&raw==null){toast("Export interrupted. Try again.");return;}
  fileBusy=true;
  new Thread(()->{
   String imported=null;
   String failure=null;
   try{
    if(request==OPEN_SAVE){
     try(InputStream in=getContentResolver().openInputStream(uri); ByteArrayOutputStream out=new ByteArrayOutputStream()){
      if(in==null)throw new IOException("File unavailable");
      byte[] buffer=new byte[8192];int n;
      while((n=in.read(buffer))!=-1){
       if(out.size()+n>MAX_SAVE)throw new IOException("File too large");
       out.write(buffer,0,n);
      }
      imported=new String(out.toByteArray(),StandardCharsets.UTF_8);
     }
    }else{
     byte[] bytes=raw.getBytes(StandardCharsets.UTF_8);
     if(bytes.length>MAX_SAVE)throw new IOException("File too large");
     try(OutputStream out=getContentResolver().openOutputStream(uri,"wt")){
      if(out==null)throw new IOException("File unavailable");
      out.write(bytes);
     }
    }
   }catch(IOException|RuntimeException e){failure=request==OPEN_SAVE?"Could not read save file":"Could not export save";}
   final String data=imported,error=failure;
   runOnUiThread(()->{
    fileBusy=false;
    if(isFinishing()||isDestroyed()||!GAME_PAGE.equals(game.getUrl()))return;
    if(error!=null){toast(error);return;}
    if(request==OPEN_SAVE)game.evaluateJavascript("acceptSave("+org.json.JSONObject.quote(data)+")",null);
    else toast("Riftwatch save exported");
   });
  },"riftwatch-save-file").start();
 }
 public class DiagnosticsBridge {
 @android.webkit.JavascriptInterface public void keepQAScreenOn(boolean enabled){
  runOnUiThread(()->{
   if(isFinishing()||isDestroyed()||!GAME_PAGE.equals(game.getUrl()))return;
   int flag=android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON;
   if(enabled)getWindow().addFlags(flag);else getWindow().clearFlags(flag);
  });
 }
 @android.webkit.JavascriptInterface public void importProgress(){runOnUiThread(()->chooseSaveFile(OPEN_SAVE,null));}
 @android.webkit.JavascriptInterface public void exportProgress(String raw){runOnUiThread(()->chooseSaveFile(CREATE_SAVE,raw));}

 private long lastImpact;
 @android.webkit.JavascriptInterface public void impact(boolean strong){
  runOnUiThread(()->{long now=android.os.SystemClock.uptimeMillis();if(!game.hasWindowFocus()||now-lastImpact<180)return;lastImpact=now;game.performHapticFeedback(strong?android.view.HapticFeedbackConstants.LONG_PRESS:android.view.HapticFeedbackConstants.CLOCK_TICK);});
 }
 @android.webkit.JavascriptInterface public void copy(String report){runOnUiThread(()->{android.content.ClipboardManager c=(android.content.ClipboardManager)getSystemService(CLIPBOARD_SERVICE);c.setPrimaryClip(android.content.ClipData.newPlainText("Riftwatch diagnostics",report));android.widget.Toast.makeText(MainActivity.this,"Diagnostics copied",android.widget.Toast.LENGTH_SHORT).show();});}
 @android.webkit.JavascriptInterface public String device(){try{org.json.JSONObject o=new org.json.JSONObject();o.put("model",android.os.Build.MODEL);o.put("manufacturer",android.os.Build.MANUFACTURER);o.put("android",android.os.Build.VERSION.RELEASE);o.put("sdk",android.os.Build.VERSION.SDK_INT);o.put("cores",Runtime.getRuntime().availableProcessors());android.app.ActivityManager.MemoryInfo m=new android.app.ActivityManager.MemoryInfo();((android.app.ActivityManager)getSystemService(ACTIVITY_SERVICE)).getMemoryInfo(m);o.put("ramBytes",m.totalMem);o.put("availableRamBytes",m.availMem);return o.toString();}catch(Exception e){return "{}";}}
 }
 private void immersive(){getWindow().getDecorView().setSystemUiVisibility(5894);}
 @Override public void onWindowFocusChanged(boolean focus){super.onWindowFocusChanged(focus);if(focus)immersive();}
 @Override protected void onPause(){game.evaluateJavascript("if(typeof checkpoint==='function')checkpoint()",null);game.onPause();getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);super.onPause();}
 @Override protected void onResume(){super.onResume();if(game!=null)game.onResume();}
 @Override public void onBackPressed(){game.evaluateJavascript("if(typeof navigateBack==='function')navigateBack()",null);}
}
