/* Local stand-in for the Yandex Games SDK (YaGames v2). The real SDK loads
   scripts from yandex.ru / yandex.com (gate BLOCK) and phones home to Yandex
   for ads, leaderboards, payments and player auth. This stub implements the
   same API surface as resolved no-ops so the game boots and plays ad-free
   and self-hosted. Methods the games call: adv, auth, deviceInfo,
   environment, features, feedback, getLeaderboards, getPayments, getPlayer,
   shortcut, getFlags, getStorage. */
(function () {
  function resolved(v) { return Promise.resolve(v); }
  function playerStub() {
    return {
      getName: function () { return "Player"; },
      getPhoto: function () { return ""; },
      getUniqueID: function () { return "local-player"; },
      getMode: function () { return "lite"; },
      getData: function () { return resolved({}); },
      setData: function () { return resolved(); },
      getStats: function () { return resolved({}); },
      setStats: function () { return resolved(); },
      incrementStats: function () { return resolved({}); }
    };
  }
  function advStub() {
    return {
      showFullscreenAdv: function (o) {
        o = o || {};
        var cb = o.callbacks || {};
        if (cb.onOpen) { try { cb.onOpen(); } catch (e) {} }
        if (cb.onClose) { try { cb.onClose(false); } catch (e) {} }
      },
      showRewardedVideo: function (o) {
        o = o || {};
        var cb = o.callbacks || {};
        if (cb.onOpen) { try { cb.onOpen(); } catch (e) {} }
        if (cb.onRewarded) { try { cb.onRewarded(); } catch (e) {} }
        if (cb.onClose) { try { cb.onClose(); } catch (e) {} }
      },
      getBannerAdvStatus: function () { return resolved({ stickyAdvIsShowing: false, reason: "" }); },
      showBannerAdv: function () {},
      hideBannerAdv: function () {}
    };
  }
  function ysdk() {
    return {
      adv: advStub(),
      auth: { openAuthDialog: function () { return resolved(); } },
      deviceInfo: { type: "desktop", isMobile: false, isDesktop: true, isTablet: false, isTV: false },
      environment: { app: { id: "0" }, browser: { lang: "en" }, i18n: { lang: "en", tld: "com" }, payload: "" },
      features: {
        LoadingAPI: { ready: function () {} },
        GameplayAPI: { start: function () {}, stop: function () {} }
      },
      feedback: { canReview: function () { return resolved({ value: false, reason: "no_auth" }); }, requestReview: function () { return resolved({ feedbackSent: false }); } },
      getLeaderboards: function () { return resolved({ getLeaderboardDescription: function () { return resolved({}); }, setLeaderboardScore: function () { return resolved(); }, getLeaderboardEntries: function () { return resolved({ entries: [] }); } }); },
      getPayments: function () { return resolved({ getCatalog: function () { return resolved([]); }, getPurchases: function () { return resolved([]); }, purchase: function () { return Promise.reject(new Error("payments unavailable")); }, consumePurchase: function () { return resolved(); } }); },
      getPlayer: function () { return resolved(playerStub()); },
      shortcut: { canShowPrompt: function () { return resolved({ canShow: false }); }, showPrompt: function () { return resolved({ outcome: "dismissed" }); } },
      getFlags: function () { return resolved({}); },
      getStorage: function () { return resolved({ getItem: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, setItem: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }, removeItem: function (k) { try { localStorage.removeItem(k); } catch (e) {} } }); }
    };
  }
  window.YaGames = { init: function () { return resolved(ysdk()); } };
})();
