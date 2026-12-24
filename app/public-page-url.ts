export function publicPageUrl(address: string) {
  const url = new URL(/^https?:\/\//i.test(address) ? address : "https://" + address);
  if (url.username || url.password || url.port || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(url.hostname)) throw new Error();
  url.hash = "";
  url.protocol = "https:";
  return url;
}
