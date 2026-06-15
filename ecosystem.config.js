module.exports = {
  apps: [
    {
      name: "realjobalert",
      script: "node_modules/.bin/next",
      args: "start",
      cwd: "/home/uXXXXX/domains/YOUR_DOMAIN/public_html",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        HOSTNAME: "0.0.0.0",
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "512M",
    },
  ],
};