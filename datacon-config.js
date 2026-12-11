/* DATACON — configuração usada pelo Minhas Metas para entrar com o login do DATACON
   (CPF, matrícula ou e-mail e a mesma senha do DATACON).
   A configuração web do Firebase é pública por natureza: a proteção está nas regras e no servidor. */
window.DATACON_FIREBASE = {
  apiKey: "AIzaSyC7vhoHQukE6rI9A3Id3_ECTXLdK239nYA",
  authDomain: "datacon-dc547.firebaseapp.com",
  projectId: "datacon-dc547",
  storageBucket: "datacon-dc547.firebasestorage.app",
  messagingSenderId: "718696840002",
  appId: "1:718696840002:web:62e1add6707ed4a05966db"
};
/* Servidor do DATACON (Cloudflare Workers): entrada pela matrícula e código do autenticador. */
window.DATACON_SERVIDOR = "https://datacon.nexumrh1.workers.dev";
