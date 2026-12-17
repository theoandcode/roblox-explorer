const AUTH_HOSTS = new Set([
  'www.roblox.com', 'auth.roblox.com', 'apis.roblox.com', 'games.roblox.com',
  'users.roblox.com', 'accountinformation.roblox.com', 'create.roblox.com'
]);

function isAllowedAuthUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return false;
    const host = url.hostname;
    return AUTH_HOSTS.has(host) || ['arkoselabs.com', 'funcaptcha.com'].some(
      (domain) => host === domain || host.endsWith(`.${domain}`)
    );
  } catch {
    return false;
  }
}

module.exports = { isAllowedAuthUrl };
