pipeline {
    agent any

    options {
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    parameters {
        choice(
            name: 'TEST_ENV',
            choices: ['qa', 'stg', 'prod'],
            description: 'Environment configuration to load from testdata.'
        )
        booleanParam(
            name: 'GENERATE_ALLURE_REPORT',
            defaultValue: false,
            description: 'Generate and archive the Allure HTML report after the test run.'
        )
    }

    environment {
        CI = 'true'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            steps {
                sh 'node --version && npm --version && npm ci'
            }
        }

        stage('Install Playwright browser') {
            steps {
                sh 'npx playwright install chromium'
            }
        }

        stage('Run Playwright tests') {
            steps {
                withEnv(["ENV=${params.TEST_ENV}"]) {
                    script {
                        def testExitCode = sh(
                            script: 'npm run regressionTest',
                            returnStatus: true
                        )

                        if (testExitCode != 0) {
                            currentBuild.result = 'FAILURE'
                            echo "Playwright tests exited with status ${testExitCode}."
                        }
                    }
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'playwright-report/**, test-results/**, allure-results/**',
                allowEmptyArchive: true
            )

            script {
                if (params.GENERATE_ALLURE_REPORT) {
                    sh '''
                        if [ -d allure-results ] && find allure-results -type f -name '*-result.json' -print -quit | grep -q .; then
                            npx allure generate allure-results --clean --output allure-report
                        else
                            echo "Allure report requested, but no test results were produced."
                        fi
                    '''
                    archiveArtifacts(
                        artifacts: 'allure-report/**',
                        allowEmptyArchive: true
                    )
                }
            }
        }
    }
}