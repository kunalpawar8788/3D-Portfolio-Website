// Returns certifications earned on Credly, so new badges show up on the site
// without code changes. Set CREDLY_USERNAME in Vercel (the part after
// credly.com/users/ in your public Credly profile link). Without it this returns
// an empty list and the site shows only the certifications in portfolio.js.
//
// LinkedIn has no public API for reading a profile's certifications, so Credly
// (used by IBM, AWS, Microsoft, Google and many others) is the automatic source.

const pickSkillNames = (skills) =>
  (Array.isArray(skills) ? skills : [])
    .map((skill) => (typeof skill === "string" ? skill : skill?.name))
    .filter(Boolean)
    .slice(0, 4);

const pickIssuer = (badge) => {
  const entities = badge?.issuer?.entities || badge?.badge_template?.issuer?.entities || [];
  const primary = entities.find((item) => item?.primary) || entities[0];
  return primary?.entity?.name || badge?.issuer?.summary?.replace(/^issued by /i, "") || "Credly";
};

const mapBadge = (badge) => {
  const template = badge?.badge_template || {};
  if (!template.name) return null;
  return {
    title: template.name,
    issuer: pickIssuer(badge),
    date: badge.issued_at_date || badge.issued_at || "",
    skills: pickSkillNames(template.skills),
    image: badge.image_url || template.image_url || "",
    url: badge.id ? `https://www.credly.com/badges/${badge.id}` : "",
    source: "credly",
  };
};

module.exports = async (req, res) => {
  const username = (process.env.CREDLY_USERNAME || "").trim();

  if (!username || !/^[a-z0-9._-]+$/i.test(username)) {
    res.setHeader("Cache-Control", "public, s-maxage=3600");
    return res.status(200).json({ source: "none", items: [] });
  }

  try {
    const response = await fetch(
      `https://www.credly.com/users/${encodeURIComponent(username)}/badges.json?sort=-state_updated_at&page=1`,
      { headers: { Accept: "application/json" } }
    );
    if (!response.ok) throw new Error(`Credly responded ${response.status}`);

    const payload = await response.json();
    const items = (payload?.data || [])
      .filter((badge) => !badge?.state || badge.state === "accepted")
      .map(mapBadge)
      .filter(Boolean);

    // Cache at Vercel's edge for 6 hours; refresh in the background after that.
    res.setHeader("Cache-Control", "public, s-maxage=21600, stale-while-revalidate=86400");
    return res.status(200).json({ source: "credly", items });
  } catch (error) {
    res.setHeader("Cache-Control", "public, s-maxage=600");
    return res.status(200).json({ source: "error", items: [], message: error.message });
  }
};

module.exports.mapBadge = mapBadge;
