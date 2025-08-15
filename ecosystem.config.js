module.exports = {
  apps: [{
    name: "express-frontend",
    script: "app.js",
    watch: true,
    env: {
      NODE_ENV: "production",
      PORT: 3000
    }
  }]
}