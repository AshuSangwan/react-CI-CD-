pipeline{
    agent any 

    environment{
        VERCEL_TOKEN = credentials('vercel-token')
        VERCEL_ORG_ID = credentials('vercel-org-id')
        VERCEL_PROJECT_ID = credentials('vercel-project-id')
    }

 stages{
        stage("Install"){
            steps{
                bat 'npm install'
            }
        }
    }
 stages{
        stage("Test"){
            steps{
                echo 'Skipping test not found'
            }
        }
    }
 stages{
        stage("Build"){
            steps{
                bat 'npm build'
            }
        }
    }



    stages{
        stage("Checkout"){
            steps{
                checkout scm
            }
        }
    }

     stages{
        stage("Deploy"){
            steps{
                bat 'npm run vercel --prod --yes 
                --token=%VERCEL_TOKEN%'
            }
        }
    }
}