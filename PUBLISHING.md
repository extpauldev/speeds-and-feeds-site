# Publish the welcome page at speedfeedcalc.pro

The intended address is **https://speedfeedcalc.pro/welcome/**. The host is `speedfeedcalc.pro`. The directory `docs/welcome/` supplies the path. GitHub Pages serves static files from `main` → `/docs`. No build commands, server application, analytics tags or Chrome Web Store account are needed.

## 1. Check where DNS is managed

Sign in to the registrar where you bought `speedfeedcalc.pro`. Open **Domains**, select the domain and look for **DNS records**, **Manage DNS**, **Advanced DNS** or **Zone editor**. If the nameservers belong to a different DNS provider, make the record changes there. Keep a copy of the current records. You do not need to transfer the domain or replace its nameservers.

Leave mail records and unrelated subdomains alone. A later step will direct the root domain to Pages. That replaces any existing website at the root.

## 2. Verify ownership in GitHub

1. Sign in as the GitHub account that will own this repository. Open your profile menu → **Settings → Pages → Add a domain**. For an organization repository use the organization's Pages settings.
2. Enter `speedfeedcalc.pro`. GitHub supplies a unique TXT record. In the DNS editor add a **TXT** record with the exact host and value shown. The full host resembles `_github-pages-challenge-USERNAME.speedfeedcalc.pro`. If the registrar appends the domain automatically, enter only the part before `.speedfeedcalc.pro`. Use the default TTL.
3. Save, wait for the record to propagate, then choose **Verify** in GitHub. Keep the TXT record. This proves ownership and does not direct traffic yet.

Follow [GitHub's verification guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) for account-specific details.

## 3. Create and push the website repository

In GitHub, choose **New repository**. Use `speeds-and-feeds-site` as its name. GitHub Free supports Pages from a public repository. Private repository support depends on the plan. A public website is visible even if its source is private. Leave README, license and .gitignore creation unchecked. This folder already has Git history.

Open a terminal in the website repository. Check that the top-level directory ends in `speeds-and-feeds-site`. Never upload the calculator repository, a complete backup ZIP or an extension build to the website repository.

```sh
git rev-parse --show-toplevel
git status
git remote -v
```

Replace `YOUR-USERNAME` with the account or organization that owns the site. Use the URL from GitHub's **Code** menu if you chose a different repository name. If an origin already exists, confirm that it points to this website repository before pushing.

```sh
git remote add origin https://github.com/YOUR-USERNAME/speeds-and-feeds-site.git
git push -u origin main
```

If GitHub requests authentication, use your configured Git credential manager or the SSH URL from GitHub. See [GitHub's guide to publishing local code](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github).

## 4. Enable Pages before pointing the domain

1. In the new **repository**, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
2. Select `main`, then `/docs`, and click **Save**. Check **Actions** for the Pages deployment. The site includes `docs/.nojekyll`, a root redirect and the welcome folder.
3. Under **Custom domain**, confirm `speedfeedcalc.pro` or enter it and click **Save**. The field takes the hostname alone. The tracked file `docs/CNAME` contains that same hostname. GitHub may add a commit. If so, run `git pull --ff-only` before your next edit.
4. A pending DNS check is expected until the following step. Keep the custom domain configured in GitHub while changing DNS.

See [publishing from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## 5. Point the domain at GitHub Pages

In the authoritative DNS editor replace conflicting root parking, web forwarding and old website A or AAAA records. Add the following records for the root. Each value gets its own row. Some registrars use a blank host or the full domain instead of `@`. Leave TTL at its default.

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | YOUR-USERNAME.github.io |

The AAAA set provides IPv6. If the provider only supports IPv4, configure all four A records. The `www` record is optional and recommended. Use the actual Pages owner in place of `YOUR-USERNAME` and omit the repository name. If `www` already serves something else, leave it alone. Never enter `/welcome`, a protocol or a wildcard in the DNS names. The file called `CNAME` in Git is separate from the DNS record for `www`.

Confirm the values against [GitHub's current DNS table](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#dns-records-for-your-custom-domain) before saving. Keep the verification TXT record, MX, SPF, DKIM and DMARC entries.

## 6. Enable HTTPS and check the result

DNS can take up to 24 hours to propagate. When the repository's **Settings → Pages** reports success and the certificate is ready, enable **Enforce HTTPS**. Check [GitHub's HTTPS guide](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) if the option stays unavailable.

Open `https://speedfeedcalc.pro/welcome/` and confirm that the two pictures and toolbar icons load. The shorter path `/welcome` should redirect to the directory URL. The root redirects there for now. If the page returns 404, check the last Actions deployment, branch, `/docs` selection, filename case and custom domain. If DNS fails, check whether a registrar repeated the hostname or retained old parking records.

Optional command-line checks when `dig` is installed follow.

```sh
dig +short speedfeedcalc.pro A
dig +short speedfeedcalc.pro AAAA
dig +short www.speedfeedcalc.pro CNAME
curl -IL https://speedfeedcalc.pro/welcome/
```

## 7. Check Chrome with an unpacked development build

In a fresh Chrome profile, open `chrome://extensions`, enable **Developer mode**, click **Load unpacked** and select the developer build prepared for the HTTPS origin. It opens the website and supplies its own ID for the first visit. Pin the extension and confirm the first picture disappears. Unpin it and confirm the two steps return. Reload to check the pairing. An unpaired browser receives conditional instructions.

Do not upload an extension to GitHub Pages. A future store build can use this same website with its own extension ID and the same narrow messaging contract. Chrome and extension updates must never reopen the page. Store submission, Google Analytics and consent configuration are separate future work.
