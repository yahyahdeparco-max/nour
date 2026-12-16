package app.nour.islam;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.webkit.WebViewAssetLoader;

/** Affiche l'appli rangée dans l'APK. Tout marche sans connexion. */
public class MainActivity extends Activity {
    private static final String HOTE = WebViewAssetLoader.DEFAULT_DOMAIN;
    private static final int CHOIX_FICHIER = 1;
    private WebView web;
    private ValueCallback<Uri[]> attente;

    @Override
    protected void onCreate(Bundle etat) {
        super.onCreate(etat);
        web = new WebView(this);
        web.setBackgroundColor(Color.TRANSPARENT);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setTextZoom(100);

        WebViewAssetLoader fichiers = new WebViewAssetLoader.Builder()
                .addPathHandler("/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return fichiers.shouldInterceptRequest(r.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOTE.equals(u.getHost())) return false;
                if ("https".equals(u.getScheme())) ouvrir(new Intent(Intent.ACTION_VIEW, u));
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> retour, FileChooserParams p) {
                if (attente != null) attente.onReceiveValue(null);
                attente = retour;
                try {
                    startActivityForResult(p.createIntent(), CHOIX_FICHIER);
                } catch (ActivityNotFoundException e) {
                    attente = null;
                    return false;
                }
                return true;
            }
        });

        FrameLayout cadre = new FrameLayout(this);
        cadre.setBackgroundColor(0xFF06402B);
        cadre.setFitsSystemWindows(true);
        cadre.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(cadre);

        if (etat == null || web.restoreState(etat) == null) {
            web.loadUrl("https://" + HOTE + "/index.html");
        }
    }

    private void ouvrir(Intent i) {
        try {
            startActivity(i);
        } catch (ActivityNotFoundException ignored) {
            // aucun navigateur sur ce téléphone
        }
    }

    @Override
    protected void onActivityResult(int code, int resultat, Intent donnees) {
        super.onActivityResult(code, resultat, donnees);
        if (code == CHOIX_FICHIER && attente != null) {
            attente.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultat, donnees));
            attente = null;
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle etat) {
        super.onSaveInstanceState(etat);
        web.saveState(etat);
    }

    @Override
    protected void onPause() {
        super.onPause();
        web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }
}
