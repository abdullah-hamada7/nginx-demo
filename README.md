# Node.js + Nginx Docker demo with SSL and multiple replicas:
```
This project demonstrates running a Node.js application behind an Nginx reverse proxy with SSL using Docker Compose. The setup supports multiple Node.js replicas and automatic load balancing.
```
---

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)
- OpenSSL (for generating self-signed certificates)

---

## Project Structure

```bash
nginx-demo/
│
├─ app/                  # Node.js app files
│  ├─ package.json
│  ├─ package-lock.json
│  └─ index.js
│
├─ nginx.conf            # Nginx configuration
├─ nginx-certs/          # SSL certificates (self-signed)
├─ Dockerfile            # Node.js Docker image definition
└─ docker-compose.yml    # Compose file to run app and Nginx
```

---

## Node.js Application

The Node.js app listens on port `3000` and responds with its name and container ID. Environment variable:

- `APP_NAME` – The name of the Node.js application.

---

## Nginx Configuration

- **Reverse Proxy:** Nginx proxies traffic to Node.js replicas using the `least_conn` strategy.
- **HTTPS Support:** Nginx serves HTTPS with a self-signed certificate.
- **HTTP to HTTPS Redirect:** HTTP traffic on port 80 is redirected to HTTPS.

`nginx.conf` points to SSL files:

```

ssl\_certificate /etc/nginx/certs/nginx-selfsigned.crt;
ssl\_certificate\_key /etc/nginx/certs/nginx-selfsigned.key;

````

---

## Setup

### 1. Generate self-signed SSL certificates

```bash
mkdir -p nginx-certs
openssl req -x509 -nodes -days 365 \
  -newkey rsa:2048 \
  -keyout nginx-certs/nginx-selfsigned.key \
  -out nginx-certs/nginx-selfsigned.crt \
  -subj "/CN=localhost"
```

### 2. Build and run containers

```bash
docker compose up --build --scale app=3
```

* `--scale app=3` runs 3 replicas of the Node.js app.
* Nginx automatically load-balances across replicas.

### 3. Access the demo

* **HTTPS:** [https://localhost:443](https://localhost:80)
* **HTTP redirect:** [http://localhost:80](http://localhost:80) → redirected to HTTPS
---

## Notes

* Ensure `nginx-certs` contains both `.crt` and `.key` files.
* For production, replace self-signed certificates with valid SSL certificates.
* Nginx will automatically reload configurations on container start.

---

## Cleanup

Remove all containers:

```bash
docker compose down
```

![workingapp](screenshot.png)
![certificate](certificate.png)