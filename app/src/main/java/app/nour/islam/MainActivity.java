package app.nour.islam;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.webkit.WebViewAssetLoader;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.net.HttpURLConnection;
import java.net.URL;

/** Affiche l'appli rangée dans l'APK. Tout marche sans connexion. */
public class MainActivity extends Activity {
    private static final String HOTE = WebViewAssetLoader.DEFAULT_DOMAIN;
    private static final int CHOIX_FICHIER = 1;
    private WebView web;
    private static final int MICRO_PAGE = 8;
    private ValueCallback<Uri[]> attente;
    private PermissionRequest demande;
    private Ecoute ecoute;

    @SuppressLint("SetJavaScriptEnabled")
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
        s.setMediaPlaybackRequiresUserGesture(false); // versets à la suite
        ecoute = new Ecoute(this, web);
        web.addJavascriptInterface(ecoute, "NourVoix"); // seule notre page est ouverte dans cette vue

        WebViewAssetLoader fichiers = new WebViewAssetLoader.Builder()
                .addPathHandler("/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                String c = u.getPath();
                if (HOTE.equals(u.getHost()) && c != null && c.matches("/recitation/[1-9][0-9]{0,3}\\.mp3")) return verset(c.substring(12));
                return fichiers.shouldInterceptRequest(u);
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
            public void onPermissionRequest(PermissionRequest r) {
                boolean micro = r.getResources().length == 1 && PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r.getResources()[0]);
                if (!micro || !HOTE.equals(r.getOrigin().getHost())) {
                    r.deny();
                } else if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                    r.grant(r.getResources());
                } else {
                    demande = r;
                    requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, MICRO_PAGE);
                }
            }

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

    /** Va chercher la récitation d'un verset ; la page la garde ensuite sur le téléphone. */
    private static WebResourceResponse verset(String fichier) {
        try {
            HttpURLConnection c = (HttpURLConnection) new URL("https://cdn.islamic.network/quran/audio/64/ar.hudhaify/" + fichier).openConnection();
            c.setConnectTimeout(12000);
            c.setReadTimeout(20000);
            if (c.getResponseCode() == 200) return new WebResourceResponse("audio/mpeg", null, c.getInputStream());
            c.disconnect();
        } catch (IOException ignored) {
            // pas de connexion
        }
        return new WebResourceResponse("text/plain", "utf-8", 502, "Indisponible", null, new ByteArrayInputStream(new byte[0]));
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
    public void onRequestPermissionsResult(int code, String[] droits, int[] resultats) {
        super.onRequestPermissionsResult(code, droits, resultats);
        boolean oui = resultats.length > 0 && resultats[0] == PackageManager.PERMISSION_GRANTED;
        if (code == Ecoute.DROIT_MICRO) {
            ecoute.droit(oui);
        } else if (code == MICRO_PAGE && demande != null) {
            if (oui) demande.grant(demande.getResources());
            else demande.deny();
            demande = null;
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
        ecoute.ferme();
        web.destroy();
        super.onDestroy();
    }
}
