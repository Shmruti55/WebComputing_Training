

# Static Website Deployment Using AWS S3 and GitHub Actions

## Overview
This project demonstrates the deployment of a static website to Amazon S3 using GitHub Actions.

A CI/CD workflow is configured to automatically validate and deploy website changes whenever relevant files are pushed to the `main` branch.

The project demonstrates how source-code management, automated workflows and cloud hosting can be integrated.

## Objectives
- Understand Continuous Integration and Continuous Deployment.
- Create and manage GitHub Actions workflows.
- Host a static website using Amazon S3.
- Automate website deployment.
- Understand how GitHub and AWS can work together.

## Technologies and Services Used
- HTML5
- Git and GitHub
- GitHub Actions
- AWS S3
- AWS CLI
- AWS IAM

## CI/CD Workflow

1. **Code Development:** Create or update the website files.
2. **GitHub Push:** Push changes to the `main` branch.
3. **Build Job:** Validate the project directory and website file.
4. **Unit Tests:** Check that the website file exists and is not empty.
5. **Deployment:** Configure AWS credentials and synchronise website files with the S3 bucket.
6. **Deployment Summary:** Report the deployment status.
7. **Team Notification Job:** Execute the workflow's notification step.

## AWS Account and Credentials Note

During training, our AWS account was facing an issue. A support ticket was raised, but the issue remained unresolved during the training period.

To continue the practical, AWS credentials associated with the training S3 account were used for deployment.

The credentials are referenced through GitHub repository secrets and are not hardcoded in the workflow.

The following secret names are used:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `S3_BUCKET_NAME`

No actual credential values are included in this repository.

## GitHub Actions Workflow

Workflow file:

```text
.github/workflows/deploy-s3.yml
```

The workflow uses the following deployment command:

```bash
aws s3 sync Projects/project-static-website-cicd/ \
  s3://${S3_BUCKET_NAME} \
  --delete
```

The actual workflow uses the GitHub Actions secret reference for the bucket name.

## How to Run
1. Clone the repository.
2. Open the project in VS Code.
3. Open `index.html` to review the website.
4. Configure the required AWS credentials as GitHub repository secrets.
5. Verify the workflow configuration.
6. Push a change to the relevant project directory on the `main` branch.
7. Open the repository's Actions tab.
8. Check the workflow execution.
9. Visit the configured S3 static website endpoint to verify the deployment.

## Deployment Verification
The deployment was tested by updating the website heading and pushing the change to GitHub.

The GitHub Actions workflow was triggered, and the updated website content was verified through the S3 static website endpoint.

## Learning Outcomes
- Understanding CI/CD concepts.
- Creating automated GitHub Actions workflows.
- Deploying static websites to Amazon S3.
- Managing AWS credentials securely through GitHub Secrets.
- Understanding automated validation and deployment.
- Verifying a cloud deployment.

## Future Improvements
- Add stronger automated HTML validation.
- Introduce additional tests.
- Configure custom-domain hosting and HTTPS.
- Integrate a real external team-notification service if required.

---

**Project Category:** Web Development / DevOps / Cloud Deployment  
**Repository:** WebComputing_Training

