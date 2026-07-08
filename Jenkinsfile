pipeline{
    agent any 

    environment{
        VERCEL_TOKEN = credentials('vercel-token')
        VERCEL_ORG_ID = credentials('vercel-org-id')
        VERCEL_PROJECT_ID = credentials('vercel-project-id')
    }

    stages{
        stage("Checkout"){
            steps{
                checkout scm
            }
        }
        stage("Install"){
            steps{
                bat 'npm install'
            }
        }
        stage("Test"){
            steps{
                echo 'Skipping test not found'
            }
        }
        stage("Build"){
            steps{
                bat 'npm run build'
            }
        }
        stage("Deploy"){
            steps{
                bat 'npx vercel --prod --yes --token=%VERCEL_TOKEN%'
            }
        }
    }
}