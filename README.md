# Nour

Appli musulmane gratuite pour Android : Coran, hadiths, heures de prière, réponses aux questions.

**Télécharger :** [Nour.apk](../../releases/latest/download/Nour.apk)

À chaque changement sur `main`, GitHub fabrique un nouvel APK, l'essaie sur un téléphone virtuel et le met en téléchargement.

- `web/` : l'appli (pages, textes, réponses)
- `app/` : l'enveloppe Android
- `scripts/preparer.mjs` : ajoute le Coran et les polices pour marcher sans connexion

La clé `app/essai.keystore` est une clé d'essai publique. Pour le Play Store, il faudra une clé privée, jamais mise ici.

- `web/serveur.js` : adresse publique du chat (Supabase). Les règles d'accès sont sur le serveur, les codes d'invitation ne sont pas dans ce dépôt.

Avant d'envoyer un changement du chat : lancer « Essayer le chat » dans Actions, avec un code d'essai.

## Sources
Coran : The Noble Qur'an Encyclopedia, traduction de Muhammad Hamidullah via Tanzil (paquet [quran-json](https://github.com/risan/quran-json), CC BY-SA 4.0). Hadiths : les Quarante d'an-Nawawi, [sunnah.com](https://sunnah.com/nawawi40). Les traductions des hadiths et les réponses doivent être relues par une personne de science.
