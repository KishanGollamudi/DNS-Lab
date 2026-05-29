# Static Portfolio Docker Deployment

This setup runs a static portfolio behind an Nginx reverse proxy with DuckDNS and Let's Encrypt.

This setup is configured for `rakeshdevops.duckdns.org`.

## Files

- `Dockerfile` builds the private static portfolio container with `nginx:alpine` and exposes port `8080` internally.
- `docker-compose.yml` starts the portfolio, reverse proxy, DuckDNS updater, and optional DNS-01 Certbot job.
- `nginx/conf.d/default.conf` redirects HTTP to HTTPS and proxies HTTPS traffic to `portfolio:8080`.
- `duckdns-update.sh` updates the DuckDNS public IP manually.
- The `duckdns` Compose service keeps the DuckDNS record updated automatically.
- `init-letsencrypt.sh` obtains the first certificate with DNS-01 validation using DuckDNS.

## 1. Set Up DuckDNS

1. Create or log in to your DuckDNS account.
2. Use the existing subdomain `rakeshdevops`.
3. Copy your DuckDNS token.
4. Update your public IP:

```sh
DUCKDNS_DOMAIN=rakeshdevops DUCKDNS_TOKEN=your-duckdns-token ./duckdns-update.sh
```

Your full hostname will be:

```text
rakeshdevops.duckdns.org
```

## 2. Run DuckDNS Automatically

Make the script executable:

```sh
chmod +x duckdns-update.sh
```

Add a cron entry to update every 5 minutes:

```sh
crontab -e
```

Add this line, replacing the token and project path:

```cron
*/5 * * * * cd /path/to/portfolio && DUCKDNS_DOMAIN=rakeshdevops DUCKDNS_TOKEN=your-duckdns-token ./duckdns-update.sh >> duckdns.log 2>&1
```

## 3. Configure Nginx Domain

The Nginx config already uses:

```text
rakeshdevops.duckdns.org
```

Set these environment variables before using Compose:

```text
DUCKDNS_DOMAIN=rakeshdevops
DUCKDNS_TOKEN=your-duckdns-token
CERTBOT_DOMAIN=rakeshdevops.duckdns.org
CERTBOT_EMAIL=you@example.com
```

## 4. Open Firewall and Router Ports

Forward these ports from your router to the machine running Docker:

- `80/tcp`
- `443/tcp`

Also allow those ports in your server firewall if one is enabled.

DNS-01 validation does not need port `80` to issue the certificate, but the running site still uses ports `80` and `443`.

## 5. Get the First SSL Certificate

Make the init script executable:

```sh
chmod +x init-letsencrypt.sh
```

Run it with your DuckDNS token and email:

```sh
DUCKDNS_TOKEN=your-duckdns-token CERTBOT_EMAIL=you@example.com ./init-letsencrypt.sh
```

The script:

- Runs `infinityofspace/certbot_dns_duckdns:latest` using DNS-01 validation.
- Creates and deletes the required DuckDNS TXT record automatically.
- Stores Let's Encrypt files under `./nginx/ssl/`.
- Creates these links for Nginx:
  - `./nginx/ssl/fullchain.pem`
  - `./nginx/ssl/privkey.pem`
- Reloads Nginx if the reverse proxy is already running.

You can also run the one-time Compose Certbot job directly:

```sh
DUCKDNS_TOKEN=your-duckdns-token \
CERTBOT_EMAIL=you@example.com \
CERTBOT_DOMAIN=rakeshdevops.duckdns.org \
docker compose --profile certbot run --rm certbot-dns-duckdns

ln -sfn live/rakeshdevops.duckdns.org/fullchain.pem nginx/ssl/fullchain.pem
ln -sfn live/rakeshdevops.duckdns.org/privkey.pem nginx/ssl/privkey.pem
```

## 6. Start Everything

```sh
docker compose up -d
```

Only the reverse proxy exposes host ports:

- `80:80`
- `443:443`

The `portfolio` container is private and reachable only inside the `proxy-net` Docker network at `http://portfolio:8080`.

## 7. Renew Certificates

The DNS-01 Certbot plugin is intended to run as a job, not as a long-running service. Renew every 60 days with cron:

```cron
0 3 */60 * * cd /path/to/portfolio && docker run --rm -v "$PWD/nginx/ssl:/etc/letsencrypt" -e DUCKDNS_TOKEN=your-duckdns-token infinityofspace/certbot_dns_duckdns:latest renew --dns-duckdns && ln -sfn live/rakeshdevops.duckdns.org/fullchain.pem nginx/ssl/fullchain.pem && ln -sfn live/rakeshdevops.duckdns.org/privkey.pem nginx/ssl/privkey.pem && docker compose exec nginx-reverse-proxy nginx -s reload >> certbot-renew.log 2>&1
```

You can also run renewal manually:

```sh
docker run --rm \
  -v "$PWD/nginx/ssl:/etc/letsencrypt" \
  -e DUCKDNS_TOKEN=your-duckdns-token \
  infinityofspace/certbot_dns_duckdns:latest renew --dns-duckdns

ln -sfn live/rakeshdevops.duckdns.org/fullchain.pem nginx/ssl/fullchain.pem
ln -sfn live/rakeshdevops.duckdns.org/privkey.pem nginx/ssl/privkey.pem
docker compose exec nginx-reverse-proxy nginx -s reload
```

## Useful Commands

```sh
docker compose ps
docker compose logs -f nginx-reverse-proxy
docker compose logs -f portfolio
docker compose down
```
