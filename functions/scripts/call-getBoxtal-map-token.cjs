/**
 * Test hors navigateur (pas de CORS) du protocole HTTP des callable Firebase.
 * Usage depuis le dossier functions/ :
 *   set GCLOUD_PROJECT=ton-project-id && node scripts/call-getBoxtal-map-token.cjs
 *   node scripts/call-getBoxtal-map-token.cjs ton-project-id europe-west1
 */
const axios = require("axios");

const projectId =
  process.env.GCLOUD_PROJECT ||
  process.env.GOOGLE_CLOUD_PROJECT ||
  process.argv[2];
const region = process.argv[3] || process.env.FUNCTIONS_REGION || "us-central1";

if (!projectId) {
  console.error(
    "Indiquez le projectId : GCLOUD_PROJECT=id node scripts/call-getBoxtal-map-token.cjs"
  );
  process.exit(1);
}

const url = `https://${region}-${projectId}.cloudfunctions.net/getBoxtalMapToken`;

axios
  .post(url, { data: {} }, { headers: { "Content-Type": "application/json" } })
  .then((res) => {
    console.log("HTTP", res.status);
    console.log(JSON.stringify(res.data, null, 2));
  })
  .catch((err) => {
    const st = err.response?.status;
    const body = err.response?.data;
    console.error("Erreur", st, body || err.message);
    process.exit(1);
  });
