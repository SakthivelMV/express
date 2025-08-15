pipeline {
  agent any

  environment {
    PORT = '3000'
  }

  stages {
    stage('Checkout') {
      steps {
        git url: 'https://github.com/SakthivelMV/express-app', branch: 'main'
      }
    }

    stage('Install Dependencies') {
      steps {
        sh 'npm install'
        sh 'npm install -g pm2'
      }
    }

    stage('Clean Port') {
      steps {
        script {
          def pid = sh(script: "lsof -ti tcp:${PORT}", returnStdout: true).trim()
          if (pid) {
            sh "kill -9 ${pid}"
            echo "Killed process ${pid} on port ${PORT}"
          } else {
            echo "No process found on port ${PORT}, continuing..."
          }
        }
      }
    }

    stage('Start Application') {
      steps {
        sh 'pm2 start ecosystem.config.js'
      }
    }

    stage('Health Check') {
      steps {
        sh 'curl -f http://localhost:3000/health'
      }
    }
  }

  post {
    success {
      echo '✅ Express app deployed successfully via PM2.'
    }
    failure {
      echo '❌ Deployment failed. Check logs above.'
    }
  }
}