/* RED ARK GAMES — cloud settings.
 *
 * Paste the two values from your Supabase project here:
 *   Dashboard -> Project Settings -> API
 *
 *   url     = "Project URL"          e.g. https://abcdefghijkl.supabase.co
 *   anonKey = "anon public" key      e.g. eyJhbGciOiJIUzI1NiIsInR5cCI6...
 *
 * Both values are meant to be public: they ship inside this file and in every
 * visitor's browser. They are safe only because Row Level Security in the
 * database decides what an anonymous key may do (read games and ads, nothing
 * else). NEVER put the "service_role" key here or anywhere in this folder.
 *
 * Leave both empty to run in local mode: the admin panel then keeps saving to
 * this browser only, exactly as before.
 */
window.REDARK_CLOUD = {
  url: "",
  anonKey: "",
  gamesTable: "games",
  adsTable: "ads"
};
