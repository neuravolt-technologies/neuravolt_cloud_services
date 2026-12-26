<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>XML Sitemap | NeuraVolt Cloud</title>
        <link rel="icon" type="image/png" href="/assets/favicon.png?v=3"/>
        <link rel="stylesheet" href="/style.css"/>
        <style>
          .sitemap-main {
            max-width: 1060px;
            margin: 0 auto;
            padding: 48px 20px 80px;
          }
          .sitemap-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 16px;
            margin-bottom: 28px;
          }
          .sitemap-header h1 {
            font-size: clamp(1.65rem, 3vw, 2.25rem);
            font-weight: 800;
            color: #0F172A;
            margin-bottom: 6px;
          }
          .sitemap-header p {
            color: #475569;
            font-size: 0.95rem;
          }
          .sitemap-meta-pill {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: rgba(255, 85, 0, 0.08);
            color: #EA580C;
            border: 1px solid rgba(255, 85, 0, 0.25);
            border-radius: 9999px;
            padding: 6px 16px;
            font-size: 0.85rem;
            font-weight: 700;
          }
          .sitemap-card {
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 18px;
            box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.06);
            overflow-x: auto;
          }
          .sitemap-table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
            font-size: 0.92rem;
          }
          .sitemap-table th {
            background: #F8FAFC;
            color: #0F172A;
            font-weight: 700;
            padding: 15px 20px;
            border-bottom: 1px solid #E2E8F0;
            font-size: 0.84rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }
          .sitemap-table td {
            padding: 14px 20px;
            border-bottom: 1px solid #F1F5F9;
            color: #475569;
          }
          .sitemap-table tr:last-child td {
            border-bottom: none;
          }
          .sitemap-table tr:hover td {
            background: #FFF7ED;
          }
          .sitemap-url-link {
            color: #EA580C;
            font-weight: 600;
            text-decoration: none;
            word-break: break-all;
          }
          .sitemap-url-link:hover {
            text-decoration: underline;
            color: #C2410C;
          }
          .sitemap-priority {
            display: inline-block;
            background: #F1F5F9;
            color: #0F172A;
            font-weight: 700;
            font-size: 0.8rem;
            padding: 3px 10px;
            border-radius: 9999px;
          }
          .sitemap-topbar {
            background: #FFFFFF;
            border-bottom: 1px solid #E2E8F0;
            padding: 14px 24px;
          }
          .sitemap-topbar-inner {
            max-width: 1060px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
          }
        </style>
      </head>
      <body>
        <div class="sitemap-topbar">
          <div class="sitemap-topbar-inner">
            <a href="/" class="logo-brand">
              <img src="/assets/logos/neuravolt_cloud_logo.svg" alt="NeuraVolt Cloud Services"/>
            </a>
            <a href="/" class="btn btn-secondary btn-sm">← Back to Home</a>
          </div>
        </div>

        <main class="sitemap-main">
          <div class="sitemap-header">
            <div>
              <h1>XML Sitemap</h1>
              <p>Complete index of public pages on NeuraVolt Cloud Infrastructure.</p>
            </div>
            <span class="sitemap-meta-pill">
              <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> Indexed URLs
            </span>
          </div>

          <div class="sitemap-card">
            <table class="sitemap-table">
              <thead>
                <tr>
                  <th>URL</th>
                  <th>Priority</th>
                  <th>Change Frequency</th>
                  <th>Last Modified</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <xsl:variable name="relPath" select="substring-after(sitemap:loc, 'https://neuravolt.cloud')"/>
                  <tr>
                    <td>
                      <a class="sitemap-url-link">
                        <xsl:attribute name="href">
                          <xsl:choose>
                            <xsl:when test="$relPath != ''">
                              <xsl:value-of select="$relPath"/>
                            </xsl:when>
                            <xsl:otherwise>/</xsl:otherwise>
                          </xsl:choose>
                        </xsl:attribute>
                        <xsl:value-of select="sitemap:loc"/>
                      </a>
                    </td>
                    <td>
                      <span class="sitemap-priority">
                        <xsl:value-of select="sitemap:priority"/>
                      </span>
                    </td>
                    <td>
                      <xsl:value-of select="sitemap:changefreq"/>
                    </td>
                    <td>
                      <xsl:value-of select="sitemap:lastmod"/>
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </div>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>

