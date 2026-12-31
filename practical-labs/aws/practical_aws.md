# AWS S3 Practical Lab

## Note on AWS Account Accessibility

During the training period, I was unable to access my personal AWS account due to account accessibility issues. A support ticket was raised, but the issue remained unresolved during the training period.

To continue the practical work, I used credentials associated with the training S3 account wherever required. I completed the relevant S3 operations as part of the Static Website CI/CD project wherever possible.

Due to the account access limitation, I could not independently perform or verify all the remaining exercises.

### 1. Create an S3 bucket with a unique name.
**Completed.** An S3 bucket was created and configured for the Static Website CI/CD project.

### 2. Identify the AWS Region in which your bucket was created.
**Completed.** The AWS Region was configured through the `AWS_REGION` GitHub repository Secret.

### 3. Upload a file of your choice into the bucket.
**Completed.** Website files were uploaded to the S3 bucket using AWS CLI.

### 4. Create a folder inside the bucket and upload another file into it.
**Not Completed.**

### 5. Download an uploaded file to your local machine.
**Not Completed.**

### 6. Rename an uploaded object.
**Not Completed.**

### 7. Copy an object from one folder to another within the same bucket.
**Not Completed.**

### 8. Explore the different storage classes available in S3 and identify the storage class assigned to your objects.
**Not Completed.**

### 9. Change the storage class of one of your uploaded objects.
**Not Completed.**

### 10. Explore the permissions and public access settings of your bucket.
**Completed.** Public access configuration was used for static website hosting. S3 bucket permissions and public access settings were considered during deployment.

### 11. Enable bucket versioning and upload a modified version of an existing file.
**Not Completed.**

### 12. Explore the different versions of your object and restore an earlier version.
**Not Completed.**

### 13. List all your S3 buckets.
**Not Completed.**

### 14. List the contents of your bucket, including files inside folders.
**Completed.** S3 bucket contents were managed and synchronised through AWS CLI during website deployment.

### 15. Upload and download files using AWS CLI.
**Partially Completed.** File uploads were performed using AWS CLI. Downloading an object was not verified.

### 16. Create another S3 bucket and copy an object from your first bucket into the second bucket.
**Not Completed.**

### 17. Delete the objects and buckets created during this practical.
**Not Completed.** The project bucket was retained for website deployment.

### 18. Configure Static Website Hosting on S3 and make your HTML page publicly accessible through the S3 website endpoint.
**Completed.** Static Website Hosting was configured, and the website was successfully deployed and accessed through its website endpoint using the CI/CD project.