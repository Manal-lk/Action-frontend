pipeline {
    agent { label 'master' }
    stages {
        stage('Build project') {
            tools { nodejs "node_20" }
            steps {
                script {
                    dir('frontend') {
                        sh 'node -v'
                        sh 'npm -v'
                        sh 'npm install'
                        sh 'npm run build'
                    }
                }
            }
        }
        stage('Deploy On-Promise') {
            steps {
                script {
                    dir('frontend') {
                        if (env.BRANCH_NAME == 'dev') {
                            sshagent(['action']) {
                                sh """rsync -a -v --delete -e "ssh -o StrictHostKeyChecking=no" $WORKSPACE/dist/* ubuntu@192.168.1.22:~/www/"""
                                sh """ssh -o StrictHostKeyChecking=no ubuntu@192.168.1.22 "sudo systemctl restart nginx" """
                            }
                        } else if (env.BRANCH_NAME == 'rct') {
                            sshagent(['action']) {
                                sh """rsync -a -v --delete -e "ssh -o StrictHostKeyChecking=no" $WORKSPACE/dist/* ubuntu@192.168.1.22:~/www-rct/"""
                                sh """ssh -o StrictHostKeyChecking=no ubuntu@192.168.1.22 "sudo systemctl restart nginx" """
                            }
                        }
                    }
                }
            }
        }
    }
    post {
        always {
            cleanWs()
        }
    }
}
