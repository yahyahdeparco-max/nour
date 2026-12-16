package app.nour.islam;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import org.json.JSONObject;

import java.util.ArrayList;

/** Donne à la page la dictée du téléphone : elle écrit ce qui est entendu, rien d'autre. */
final class Ecoute implements RecognitionListener {
    static final int DROIT_MICRO = 7;
    private final Activity activite;
    private final WebView web;
    private SpeechRecognizer oreille;
    private boolean attendDroit;

    Ecoute(Activity activite, WebView web) {
        this.activite = activite;
        this.web = web;
    }

    @JavascriptInterface
    public boolean dispo() {
        return SpeechRecognizer.isRecognitionAvailable(activite);
    }

    @JavascriptInterface
    public void commence() {
        activite.runOnUiThread(() -> {
            if (activite.checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                attendDroit = true;
                activite.requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, DROIT_MICRO);
            } else {
                ecoute();
            }
        });
    }

    @JavascriptInterface
    public void finit() {
        activite.runOnUiThread(() -> {
            if (oreille != null) oreille.stopListening();
        });
    }

    void droit(boolean accorde) {
        if (!attendDroit) return;
        attendDroit = false;
        if (accorde) ecoute();
        else envoie("erreur", "micro");
    }

    private void ecoute() {
        ferme();
        if (!SpeechRecognizer.isRecognitionAvailable(activite)) {
            envoie("erreur", "absent");
            return;
        }
        oreille = SpeechRecognizer.createSpeechRecognizer(activite);
        oreille.setRecognitionListener(this);
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE, "ar-SA")
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, "ar-SA")
                .putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
                .putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, activite.getPackageName())
                .putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 3500L)
                .putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 3500L);
        oreille.startListening(i);
    }

    void ferme() {
        if (oreille != null) {
            oreille.destroy();
            oreille = null;
        }
    }

    private void envoie(String quoi, String texte) {
        String js = "window.nourVoix&&nourVoix(" + JSONObject.quote(quoi) + "," + JSONObject.quote(texte == null ? "" : texte) + ")";
        activite.runOnUiThread(() -> web.evaluateJavascript(js, null));
    }

    private static String premier(Bundle b) {
        ArrayList<String> l = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        return l == null || l.isEmpty() ? "" : l.get(0);
    }

    @Override public void onReadyForSpeech(Bundle b) { envoie("pret", ""); }
    @Override public void onPartialResults(Bundle b) { envoie("partiel", premier(b)); }
    @Override public void onResults(Bundle b) { envoie("fin", premier(b)); ferme(); }

    @Override
    public void onError(int e) {
        String m;
        switch (e) {
            case SpeechRecognizer.ERROR_NO_MATCH:
            case SpeechRecognizer.ERROR_SPEECH_TIMEOUT: m = "rien"; break;
            case SpeechRecognizer.ERROR_NETWORK:
            case SpeechRecognizer.ERROR_NETWORK_TIMEOUT:
            case SpeechRecognizer.ERROR_SERVER: m = "reseau"; break;
            case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS: m = "micro"; break;
            case 12: // langue non prise en charge
            case 13: m = "langue"; break; // langue à télécharger
            default: m = "autre";
        }
        envoie("erreur", m);
        ferme();
    }

    @Override public void onBeginningOfSpeech() { }
    @Override public void onRmsChanged(float v) { }
    @Override public void onBufferReceived(byte[] b) { }
    @Override public void onEndOfSpeech() { }
    @Override public void onEvent(int t, Bundle b) { }
}
