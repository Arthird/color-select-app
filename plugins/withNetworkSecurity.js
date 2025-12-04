const { withAndroidManifest } = require('@expo/config-plugins');

module.exports = function withNetworkSecurity(
  config,
  customPath = '@xml/network_security_config'
) {
  return withAndroidManifest(config, config => {
    const manifest = config.modResults;

    if (!manifest.manifest.application?.[0]) {
      throw new Error('AndroidManifest.xml has no <application> element');
    }

    manifest.manifest.application[0].$ =
      manifest.manifest.application[0].$ || {};
    manifest.manifest.application[0].$['android:networkSecurityConfig'] =
      customPath;

    return config;
  });
};
