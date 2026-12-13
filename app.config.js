// BUNDLE_ID identifies this install. APPLE_TEAM_ID is optional for unsigned builds
// that will be signed later with a personal Apple ID.
const bundle = process.env.BUNDLE_ID;
const team = process.env.APPLE_TEAM_ID;
if (!bundle) throw new Error('Set BUNDLE_ID in .env.local (see README)');

module.exports = ({ config }) => ({
  ...config,
  ios: {
    ...config.ios,
    bundleIdentifier: bundle,
    ...(team ? {
      appleTeamId: team,
      // Shared with the widget: it reads the Home Assistant address and token from here (src/ha.tsx).
      entitlements: { ...config.ios.entitlements, 'keychain-access-groups': [`$(AppIdentifierPrefix)${bundle}.shared`] },
    } : {}),
  },
});
