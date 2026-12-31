

# Currency Rates ETL Pipeline

## Overview
The Currency Rates ETL Pipeline is a cloud-based project developed to practise the ETL (Extract, Transform, Load) process using AWS services.

The project demonstrates how currency-rate data can be processed through a serverless workflow and stored or handled using AWS cloud services.

## Objectives
- Understand the ETL workflow.
- Practise serverless computing using AWS Lambda.
- Work with AWS S3 for cloud storage.
- Understand event-based notifications using AWS SNS.
- Gain practical experience integrating multiple AWS services.

## Technologies and Services Used
- JavaScript / Node.js
- AWS Lambda
- Amazon S3
- Amazon SNS
- AWS IAM and access credentials

## Workflow

1. **Extract:** Retrieve currency-rate data from the configured data source.
2. **Transform:** Process and organise the retrieved data.
3. **Load:** Store the processed output in the configured AWS storage location.
4. **Notify:** Use Amazon SNS as part of the notification workflow.

## AWS Account and Credentials Note

During the training, our AWS account was experiencing an access-related issue. A support ticket was raised with the concerned team, but the issue was not resolved during the training period.

To continue the practical implementation, AWS credentials associated with the training S3 account were used.

This was a training workaround and should not be interpreted as proof that the original account issue was resolved.

**Security note:** No AWS access keys, secret keys, account IDs or other confidential credentials are stored in this repository.

## Project Structure

```text
currency-rates-etl-pipeline/
│
├── currency-rates-etl-pipeline-lambda.js
├── README.md
└── [Other project files]
```

## How to Run
1. Open the project folder in VS Code.
2. Review the Lambda function and its configuration.
3. Configure the required AWS services and permissions in an authorised AWS environment.
4. Deploy the function to AWS Lambda.
5. Configure the required S3 and SNS resources.
6. Execute the function and verify the workflow using AWS logs and the configured resources.

*Actual execution requires valid AWS permissions and the project-specific configuration.*

## Learning Outcomes
- Understanding the Extract, Transform and Load process.
- Working with AWS Lambda.
- Understanding cloud storage using Amazon S3.
- Learning about notification services through Amazon SNS.
- Understanding permissions and cloud-service integration.
- Gaining experience with serverless application workflows.

## Future Improvements
- Improve error handling and logging.
- Add data validation.
- Improve monitoring and notification handling.
- Document the data source and configuration requirements.

---

**Project Category:** Cloud Computing / ETL  
**Repository:** WebComputing_Training

