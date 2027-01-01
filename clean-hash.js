// Runs before the app. Google sends the person back with its answer, access token included, in the address (#state=…&access_token=…).
// Move it out of the address bar and this history entry at once, to session storage where the sign-in code reads it once
// (src/google/returnHash.web.ts). Left in the address, a screenshot, a copied link or the history would carry the token, and
// the app's router writes the address back if it has seen it first, so this has to happen before the app starts.
(function () {
  try {
    var h = location.hash;
    if (!/(^#|&)(access_token|error)=/.test(h)) return;
    sessionStorage.setItem('google.web.returnHash', h);
    history.replaceState(null, '', location.pathname + location.search);
  } catch (e) { /* storage blocked: returnHash.web.ts then takes it from the address itself */ }
})();
